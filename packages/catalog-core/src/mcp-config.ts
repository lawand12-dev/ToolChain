/**
 * Shadow-MCP config audit: pure, static inventory and findings for project
 * `.mcp.json`, Cursor/VS Code, Claude Desktop, and OpenCode configs.
 *
 * No filesystem, network, process execution, or catalog imports live here.
 * Callers pass `{ path, content }` entries and optionally a synchronous
 * `vetServer(name)` catalog lookup. Without that callback every server is
 * reported as `unknown-server`: this audit cannot vouch for a name it cannot
 * resolve.
 *
 * Static limits: secret matches are heuristics over literal values, not proof
 * a credential is live; disabled servers may be re-enabled; remote behavior,
 * tool descriptions, and runtime permissions are not exercised. Findings are
 * evidence for review, not a security verdict.
 */

export type McpConfigEntry = {
  path: string;
  content: string;
};

export type McpConfigTransport = "stdio" | "http" | "unknown";

export type McpConfigSeverity = "high" | "medium" | "low" | "info";

export const MCP_CONFIG_FINDING_CODES = [
  "remote-unpinned",
  "remote-no-auth",
  "plaintext-secret",
  "secret-env-name",
  "shell-command",
  "npx-unpinned",
  "uvx-unpinned",
  "unknown-server",
  "duplicate-server",
  "disabled-server",
  "config-outside-project",
  "manifest-unreadable",
] as const;

export type McpConfigFindingCode = (typeof MCP_CONFIG_FINDING_CODES)[number];

export type McpConfigServerSummary = {
  name: string;
  transport: McpConfigTransport;
  command_preview: string;
  env_names: string[];
  url_host: string | null;
};

export type McpConfigInventory = {
  path: string;
  server_count: number;
  servers: McpConfigServerSummary[];
};

export type McpConfigFinding = {
  severity: McpConfigSeverity;
  code: McpConfigFindingCode;
  path: string;
  server: string | null;
  detail: string;
};

export type McpConfigSeverityCounts = Record<McpConfigSeverity, number>;

export type McpConfigAuditSummary = {
  config_count: number;
  server_count: number;
  unique_server_count: number;
  finding_count: number;
  severity_counts: McpConfigSeverityCounts;
  code_counts: Record<McpConfigFindingCode, number>;
  /** True when no high or medium finding was emitted. Unknown is not safe. */
  ok: boolean;
  note: string;
};

export type McpConfigAuditResult = {
  configs: McpConfigInventory[];
  findings: McpConfigFinding[];
  summary: McpConfigAuditSummary;
};

/**
 * Synchronous catalog lookup result. A boolean is the direct answer; an object
 * counts as known when `known === true` or a non-empty `record_id` is present.
 */
export type McpConfigVetResult =
  | boolean
  | { known?: boolean | null; record_id?: string | null }
  | null
  | undefined;

export type McpConfigVetServer = (name: string) => McpConfigVetResult;

export type AuditMcpConfigsOptions = {
  /** Project root. Absolute or relative entry paths are compared against it. */
  cwd?: string;
  /** Injected catalog lookup; omit and every server reports `unknown-server`. */
  vetServer?: McpConfigVetServer;
};

type NormalizedServer = {
  name: string;
  path: string;
  transport: McpConfigTransport;
  tokens: string[];
  env: Record<string, unknown>;
  headers: Record<string, unknown>;
  url: string | null;
  enabled: boolean;
  signature: string;
};

type ParsedEntry = {
  path: string;
  inventory: McpConfigInventory;
  servers: NormalizedServer[];
  findings: McpConfigFinding[];
};

const SEVERITY_BY_CODE: Record<McpConfigFindingCode, McpConfigSeverity> = {
  "remote-unpinned": "medium",
  "remote-no-auth": "high",
  "plaintext-secret": "high",
  "secret-env-name": "low",
  "shell-command": "medium",
  "npx-unpinned": "medium",
  "uvx-unpinned": "medium",
  "unknown-server": "low",
  "duplicate-server": "medium",
  "disabled-server": "info",
  "config-outside-project": "low",
  "manifest-unreadable": "medium",
};

const SHELL_EXECUTABLES = new Set([
  "sh",
  "bash",
  "zsh",
  "dash",
  "ksh",
  "cmd",
  "cmd.exe",
  "powershell",
  "powershell.exe",
  "pwsh",
  "pwsh.exe",
]);

const SECRET_KEY_WORDS = new Set([
  "token",
  "tokens",
  "secret",
  "secrets",
  "password",
  "passwd",
  "passphrase",
  "credential",
  "credentials",
  "auth",
  "authorization",
  "bearer",
  "apikey",
  "key",
]);

const AUTH_HEADER_NAMES = new Set([
  "authorization",
  "proxy-authorization",
  "x-api-key",
  "api-key",
  "x-auth-token",
]);

const SECRET_FLAG_NAMES = new Set([
  "--token",
  "--secret",
  "--password",
  "--passwd",
  "--api-key",
  "--apikey",
  "--access-key",
  "--private-key",
  "--client-secret",
  "--auth",
  "--bearer",
]);

const MUTABLE_VERSIONS = new Set(["", "latest", "next", "beta", "alpha", "canary", "rc", "*", "x"]);

const SUMMARY_NOTE =
  "Static config inspection only: secret matches are heuristics, disabled servers may be re-enabled, and remote behavior, tool descriptions, and runtime permissions were not executed or verified. Unknown is not safe.";

function compareStrings(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function basename(token: string): string {
  const parts = token.replace(/\\/g, "/").split("/");
  return (parts[parts.length - 1] ?? "").toLowerCase();
}

function splitCommandString(value: string): string[] {
  return value
    .trim()
    .split(/\s+/)
    .filter((part) => part !== "");
}

function stripJsonComments(input: string): string {
  let output = "";
  let inString = false;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input.charAt(i);
    const next = input.charAt(i + 1);

    if (lineComment) {
      if (char === "\n" || char === "\r") {
        lineComment = false;
        output += char;
      } else {
        output += " ";
      }
      continue;
    }

    if (blockComment) {
      if (char === "*" && next === "/") {
        blockComment = false;
        output += "  ";
        i += 1;
      } else {
        output += char === "\n" || char === "\r" ? char : " ";
      }
      continue;
    }

    if (inString) {
      output += char;
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }

    if (char === '"') {
      inString = true;
      output += char;
      continue;
    }

    if (char === "/" && next === "/") {
      lineComment = true;
      output += "  ";
      i += 1;
      continue;
    }

    if (char === "/" && next === "*") {
      blockComment = true;
      output += "  ";
      i += 1;
      continue;
    }

    output += char;
  }

  return output;
}

/** Remove trailing commas outside strings so VS Code-style JSONC parses. */
function stripTrailingCommas(input: string): string {
  let output = "";
  let inString = false;
  let escaped = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input.charAt(i);

    if (inString) {
      output += char;
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }

    if (char === '"') {
      inString = true;
      output += char;
      continue;
    }

    if (char === ",") {
      let lookahead = i + 1;
      while (lookahead < input.length && /\s/.test(input.charAt(lookahead))) lookahead += 1;
      const next = input.charAt(lookahead);
      if (next === "}" || next === "]") {
        output += " ";
        continue;
      }
    }

    output += char;
  }

  return output;
}

function parseConfigContent(
  content: string,
): { root: Record<string, unknown>; problems: string[] } | { root: null; problems: string[] } {
  const trimmed = content.replace(/^\uFEFF/, "").trim();
  if (!trimmed) return { root: null, problems: ["content is empty"] };

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripTrailingCommas(stripJsonComments(trimmed)));
  } catch {
    return { root: null, problems: ["not valid JSON or JSONC"] };
  }

  const root = asRecord(parsed);
  if (!root) return { root: null, problems: ["top-level value is not an object"] };
  return { root, problems: [] };
}

type RawServer = { name: string; raw: unknown };

function collectServerEntries(root: Record<string, unknown>): {
  servers: RawServer[];
  problems: string[];
} {
  const servers: RawServer[] = [];
  const problems: string[] = [];
  const seen = new Set<string>();
  let recognized = false;

  for (const key of ["mcpServers", "servers", "mcp"] as const) {
    if (!Object.hasOwn(root, key)) continue;
    recognized = true;
    const map = asRecord(root[key]);
    if (!map) {
      problems.push(`${key} is not an object`);
      continue;
    }
    for (const name of Object.keys(map).sort(compareStrings)) {
      if (seen.has(name)) continue;
      seen.add(name);
      servers.push({ name, raw: map[name] });
    }
  }

  if (!recognized) problems.push("no mcpServers, servers, or mcp map found");
  return { servers, problems };
}

function commandTokensFrom(command: unknown, args: unknown): string[] {
  const tokens: string[] = [];

  if (Array.isArray(command)) {
    for (const part of command) {
      if (typeof part === "string") tokens.push(part);
    }
  } else if (typeof command === "string") {
    tokens.push(...splitCommandString(command));
  }

  if (Array.isArray(args)) {
    for (const arg of args) {
      if (typeof arg === "string") tokens.push(arg);
    }
  } else if (typeof args === "string") {
    tokens.push(...splitCommandString(args));
  }

  return tokens;
}

function transportFor(typeRaw: string, url: string | null, tokens: string[]): McpConfigTransport {
  const type = typeRaw.trim().toLowerCase();
  if (type === "local" || type === "stdio") return "stdio";
  if (
    type === "remote" ||
    type === "http" ||
    type === "sse" ||
    type === "streamable-http" ||
    type === "streamablehttp" ||
    type === "http-sse"
  ) {
    return "http";
  }
  if (url) return "http";
  if (tokens.length > 0) return "stdio";
  return "unknown";
}

function normalizeServer(path: string, name: string, raw: unknown): NormalizedServer {
  const config = asRecord(raw) ?? {};
  const tokens = commandTokensFrom(config["command"], config["args"]);
  const rawUrl = config["url"];
  const url = typeof rawUrl === "string" && rawUrl.trim() !== "" ? rawUrl.trim() : null;
  const rawType = config["type"];
  const typeRaw = typeof rawType === "string" ? rawType : "";
  const transport = transportFor(typeRaw, url, tokens);
  const env = {
    ...(asRecord(config["env"]) ?? {}),
    ...(asRecord(config["environment"]) ?? {}),
  };
  const headers = asRecord(config["headers"]) ?? {};
  const enabled = config["enabled"] !== false && config["disabled"] !== true;
  const signature = JSON.stringify([transport, url, tokens]);

  return { name, path, transport, tokens, env, headers, url, enabled, signature };
}

function isSecretKeyName(key: string): boolean {
  const lower = key.toLowerCase();
  const compact = lower.replace(/[^a-z0-9]/g, "");
  if (
    /(apikey|accesskey|secretkey|privatekey|clientsecret|accesstoken|refreshtoken|authtoken|bearertoken|password|passwd|credential)/.test(
      compact,
    )
  ) {
    return true;
  }
  const words = lower.split(/[^a-z0-9]+/).filter((word) => word !== "");
  return words.some((word) => SECRET_KEY_WORDS.has(word));
}

function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.includes("${")) return true;
  if (/^\$[A-Za-z_][A-Za-z0-9_]*$/.test(trimmed)) return true;
  if (/^<[^>]*>$/.test(trimmed)) return true;
  return /^(changeme|change-me|replace[-_ ]?me|your[-_ ].*|example|placeholder|redacted|todo|xxx+|\*{3,})$/i.test(
    trimmed,
  );
}

function isSecretValue(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 8) return false;

  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(trimmed)) return true;
  if (/^(bearer|basic|token)\s+\S{8,}$/i.test(trimmed)) return true;
  if (
    /^(gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|glpat-[A-Za-z0-9_-]{16,}|xox[abposr]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9_-]{16,}|sk_(live|test)_[A-Za-z0-9]{10,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,}|npm_[A-Za-z0-9]{30,}|pypi-[A-Za-z0-9_-]{20,}|hf_[A-Za-z0-9]{20,})$/i.test(
      trimmed,
    )
  ) {
    return true;
  }
  if (/^eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}$/.test(trimmed)) return true;
  if (/^[a-f0-9]{32,}$/i.test(trimmed)) return true;

  if (!/^[A-Za-z0-9+/=_-]{32,}$/.test(trimmed)) return false;
  return /[A-Z]/.test(trimmed) && /[a-z]/.test(trimmed) && /[0-9]/.test(trimmed);
}

function isPlaintextSecret(kind: "env" | "header", key: string, value: string): boolean {
  if (isPlaceholderValue(value)) return false;
  if (isSecretValue(value)) return true;
  if (kind === "header" && AUTH_HEADER_NAMES.has(key.trim().toLowerCase())) {
    return value.trim().length >= 8;
  }
  return isSecretKeyName(key) && value.trim().length >= 12;
}

function maskSecret(value: string): string {
  const trimmed = value.trim();
  if (trimmed.length < 4) return "****";
  return `****${trimmed.slice(-4)}`;
}

function redactUrlToken(token: string): string {
  try {
    const url = new URL(token);
    const query = url.search !== "" ? "?[redacted]" : "";
    return `${url.protocol}//${url.host}${url.pathname}${query}`;
  } catch {
    return token.replace(/\?.*$/, "?[redacted]");
  }
}

function maskPreviewToken(token: string): string {
  if (isSecretValue(token)) return maskSecret(token);
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(token)) return redactUrlToken(token);
  return token;
}

function buildCommandPreview(tokens: string[]): string {
  const masked: string[] = [];
  let maskNext = false;

  for (const token of tokens) {
    const lower = token.toLowerCase();
    if (maskNext) {
      masked.push(maskSecret(token));
      maskNext = false;
      continue;
    }
    if (
      SECRET_FLAG_NAMES.has(lower) ||
      /^--[a-z0-9-]*(token|secret|password|passwd|auth|credential|api-key|apikey|access-key|private-key)/.test(
        lower,
      )
    ) {
      masked.push(token);
      maskNext = true;
      continue;
    }
    if (
      /^--[a-z0-9-]*(token|secret|password|passwd|api-key|apikey|access-key|private-key)=/i.test(
        token,
      )
    ) {
      const eq = token.indexOf("=");
      masked.push(`${token.slice(0, eq + 1)}${maskSecret(token.slice(eq + 1))}`);
      continue;
    }
    masked.push(maskPreviewToken(token));
  }

  const preview = masked.join(" ");
  return preview.length > 240 ? `${preview.slice(0, 237)}...` : preview;
}

function urlHost(url: string): string | null {
  try {
    return new URL(url).host.toLowerCase() || null;
  } catch {
    const withoutScheme = url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
    const authority = withoutScheme.split(/[/?#]/)[0] ?? "";
    const host = authority.includes("@")
      ? authority.slice(authority.lastIndexOf("@") + 1)
      : authority;
    return host !== "" ? host.toLowerCase() : null;
  }
}

function urlHasVersionPin(url: string): boolean {
  try {
    const parsed = new URL(url);
    for (const key of ["version", "api-version", "api_version"]) {
      if (parsed.searchParams.get(key)?.trim()) return true;
    }
    return parsed.pathname
      .split("/")
      .some(
        (segment) => /^v\d+(?:\.\d+)*$/i.test(segment) || /^@?\d+\.\d+(?:\.\d+)*$/.test(segment),
      );
  } catch {
    return /\/v\d+(?:\.\d+)*\//i.test(url) || /\/@?\d+\.\d+(?:\.\d+)*\//.test(url);
  }
}

function urlHasAuth(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.username !== "" || parsed.password !== "") return true;
    for (const key of parsed.searchParams.keys()) {
      if (/token|key|secret|auth|sig/i.test(key)) return true;
    }
    return false;
  } catch {
    return /[?&](token|access_token|api_key|apikey|key|secret|sig|signature)=/i.test(url);
  }
}

function hasHeaderAuth(headers: Record<string, unknown>): boolean {
  return Object.entries(headers).some(([key, value]) => {
    const name = key.trim().toLowerCase();
    if (!AUTH_HEADER_NAMES.has(name) && !/auth|api-key|apikey|token|secret/.test(name)) {
      return false;
    }
    if (typeof value === "string") return value.trim() !== "";
    return value !== null && value !== undefined;
  });
}

function isShellCommand(tokens: string[]): { executable: string; flag: string } | null {
  const executable = tokens[0] ? basename(tokens[0]) : "";
  const flag = tokens[1] ?? "";
  if (!SHELL_EXECUTABLES.has(executable)) return null;

  if (executable === "cmd" || executable === "cmd.exe") {
    if (/^\/[ck]$/i.test(flag)) return { executable, flag };
    return null;
  }
  if (executable.startsWith("powershell") || executable.startsWith("pwsh")) {
    if (/^-(c|command)$/i.test(flag)) return { executable, flag };
    return null;
  }
  if (/^-[a-z]*c$/i.test(flag)) return { executable, flag };
  return null;
}

type PackageRun = { runner: "npx" | "uvx"; packageToken: string };

function findPackageRun(tokens: string[]): PackageRun | null {
  for (let i = 0; i < tokens.length; i += 1) {
    const executable = basename(tokens[i] ?? "");
    const runner =
      executable === "npx" || executable === "npx.cmd"
        ? "npx"
        : executable === "uvx" || executable === "uvx.exe"
          ? "uvx"
          : null;
    if (!runner) continue;

    for (let j = i + 1; j < tokens.length; j += 1) {
      const token = tokens[j] ?? "";
      const equalsForm = /^--package=(.+)$/.exec(token);
      if (equalsForm?.[1]) return { runner, packageToken: equalsForm[1] };
      if (token === "--package" || token === "-p") {
        const next = tokens[j + 1] ?? "";
        if (next !== "" && !next.startsWith("-")) return { runner, packageToken: next };
        continue;
      }
      if (token.startsWith("-")) continue;
      return { runner, packageToken: token };
    }
  }
  return null;
}

function isMutableVersion(version: string): boolean {
  return MUTABLE_VERSIONS.has(version.trim().toLowerCase());
}

function hasVersionPin(runner: "npx" | "uvx", packageToken: string): boolean {
  const cleaned = packageToken.replace(/^["']|["']$/g, "").trim();
  if (runner === "uvx") {
    const equals = cleaned.indexOf("==");
    if (equals > 0) return !isMutableVersion(cleaned.slice(equals + 2));
    const at = cleaned.lastIndexOf("@");
    return at > 0 && !isMutableVersion(cleaned.slice(at + 1));
  }
  const at = cleaned.lastIndexOf("@");
  return at > 0 && !isMutableVersion(cleaned.slice(at + 1));
}

function pushFinding(
  findings: McpConfigFinding[],
  path: string,
  code: McpConfigFindingCode,
  server: string | null,
  detail: string,
): void {
  findings.push({ severity: SEVERITY_BY_CODE[code], code, path, server, detail });
}

function serverFindings(server: NormalizedServer): McpConfigFinding[] {
  const findings: McpConfigFinding[] = [];
  const { path, name } = server;

  const shell = isShellCommand(server.tokens);
  if (shell) {
    pushFinding(
      findings,
      path,
      "shell-command",
      name,
      `command invokes ${shell.executable} ${shell.flag}; a second command can be hidden in the argument`,
    );
  }

  const packageRun = findPackageRun(server.tokens);
  if (packageRun && !hasVersionPin(packageRun.runner, packageRun.packageToken)) {
    const code = packageRun.runner === "npx" ? "npx-unpinned" : "uvx-unpinned";
    const pkg = isSecretValue(packageRun.packageToken)
      ? maskSecret(packageRun.packageToken)
      : packageRun.packageToken;
    pushFinding(
      findings,
      path,
      code,
      name,
      `${packageRun.runner} runs ${pkg} without a version pin`,
    );
  }

  if (server.transport === "http" && server.url) {
    const host = urlHost(server.url) ?? "unknown-host";
    const plainHttp = server.url.toLowerCase().startsWith("http://");
    if (!hasHeaderAuth(server.headers) && !urlHasAuth(server.url)) {
      pushFinding(
        findings,
        path,
        "remote-no-auth",
        name,
        `remote URL ${host} has no headers or URL credentials${plainHttp ? " and uses plain http" : ""}`,
      );
    }
    if (!urlHasVersionPin(server.url)) {
      pushFinding(
        findings,
        path,
        "remote-unpinned",
        name,
        `remote URL ${host} has no version segment; the endpoint can change without a config change`,
      );
    }
  }

  const envKeys = Object.keys(server.env).sort(compareStrings);
  const secretEnvNames = envKeys.filter(isSecretKeyName);
  if (secretEnvNames.length > 0) {
    pushFinding(
      findings,
      path,
      "secret-env-name",
      name,
      `env names that look secret-bearing: ${secretEnvNames.join(", ")}`,
    );
  }

  for (const key of envKeys) {
    const value = server.env[key];
    if (typeof value === "string" && isPlaintextSecret("env", key, value)) {
      pushFinding(
        findings,
        path,
        "plaintext-secret",
        name,
        `env ${key} = ${maskSecret(value)} looks like a plaintext secret`,
      );
    }
  }

  for (const key of Object.keys(server.headers).sort(compareStrings)) {
    const value = server.headers[key];
    if (typeof value === "string" && isPlaintextSecret("header", key, value)) {
      pushFinding(
        findings,
        path,
        "plaintext-secret",
        name,
        `header ${key} = ${maskSecret(value)} looks like a plaintext secret`,
      );
    }
  }

  if (!server.enabled) {
    pushFinding(findings, path, "disabled-server", name, "server is disabled (enabled: false)");
  }

  return findings;
}

function normalizePath(input: string): string {
  const raw = input.replace(/\\/g, "/").trim();
  if (raw === "") return "";
  const driveMatch = /^([A-Za-z]):\//.exec(raw);
  const drive = driveMatch?.[1]?.toLowerCase() ?? "";
  const absolute = raw.startsWith("/") || driveMatch !== null;
  const body = driveMatch ? raw.slice(2) : raw;
  const parts: string[] = [];

  for (const segment of body.split("/")) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") {
      if (parts.length > 0 && parts[parts.length - 1] !== "..") parts.pop();
      else if (!absolute) parts.push("..");
      continue;
    }
    parts.push(segment);
  }

  const joined = parts.join("/");
  if (drive) return `${drive}:/${joined}`;
  return absolute ? `/${joined}` : joined;
}

function isOutsideProject(path: string, cwd: string): boolean {
  const base = normalizePath(cwd);
  if (base === "") return false;
  const target = normalizePath(path);
  if (target === "") return false;

  if (target.startsWith("~")) return true;
  const absolute = target.startsWith("/") || /^[a-z]:\//.test(target);
  const resolved = absolute ? target : normalizePath(`${base}/${target}`);
  const prefix = base === "/" ? "/" : `${base}/`;
  return resolved !== base && !resolved.startsWith(prefix);
}

function compareFindings(a: McpConfigFinding, b: McpConfigFinding): number {
  return (
    compareStrings(a.path, b.path) ||
    compareStrings(a.code, b.code) ||
    compareStrings(a.server ?? "", b.server ?? "") ||
    compareStrings(a.detail, b.detail)
  );
}

function auditEntry(entry: McpConfigEntry, options: AuditMcpConfigsOptions): ParsedEntry {
  const path = typeof entry.path === "string" ? entry.path : String(entry.path ?? "");
  const content = typeof entry.content === "string" ? entry.content : "";
  const findings: McpConfigFinding[] = [];

  if (options.cwd && isOutsideProject(path, options.cwd)) {
    pushFinding(
      findings,
      path,
      "config-outside-project",
      null,
      `config path is outside the project directory ${options.cwd}`,
    );
  }

  const parsed = parseConfigContent(content);
  if (!parsed.root) {
    for (const problem of parsed.problems) {
      pushFinding(
        findings,
        path,
        "manifest-unreadable",
        null,
        `could not parse MCP config: ${problem}`,
      );
    }
    return {
      path,
      inventory: { path, server_count: 0, servers: [] },
      servers: [],
      findings,
    };
  }

  const { servers: rawServers, problems } = collectServerEntries(parsed.root);
  for (const problem of problems) {
    pushFinding(
      findings,
      path,
      "manifest-unreadable",
      null,
      `could not read MCP config: ${problem}`,
    );
  }

  const servers = rawServers.map(({ name, raw }) => normalizeServer(path, name, raw));
  for (const server of servers) findings.push(...serverFindings(server));

  const summaries: McpConfigServerSummary[] = servers
    .map((server) => ({
      name: server.name,
      transport: server.transport,
      command_preview: buildCommandPreview(server.tokens),
      env_names: Object.keys(server.env).sort(compareStrings),
      url_host: server.url ? urlHost(server.url) : null,
    }))
    .sort((a, b) => compareStrings(a.name, b.name));

  return {
    path,
    inventory: { path, server_count: summaries.length, servers: summaries },
    servers,
    findings,
  };
}

function vetKnowsServer(vetServer: McpConfigVetServer, name: string): boolean {
  try {
    const result = vetServer(name);
    if (typeof result === "boolean") return result;
    if (result && typeof result === "object") {
      if (typeof result.known === "boolean") return result.known;
      if (typeof result.record_id === "string") return result.record_id.trim() !== "";
    }
    return false;
  } catch {
    return false;
  }
}

function emptyCodeCounts(): Record<McpConfigFindingCode, number> {
  const counts = {} as Record<McpConfigFindingCode, number>;
  for (const code of MCP_CONFIG_FINDING_CODES) counts[code] = 0;
  return counts;
}

/**
 * Audit caller-supplied MCP config files. Pure: no filesystem, network,
 * process execution, or catalog import. Configs and findings are sorted so the
 * same entries produce the same result regardless of input order.
 */
export function auditMcpConfigs(
  entries: McpConfigEntry[],
  options: AuditMcpConfigsOptions = {},
): McpConfigAuditResult {
  const parsedEntries: ParsedEntry[] = [];
  const allServers: NormalizedServer[] = [];

  const ordered = entries
    .map((entry, index) => ({ entry, index }))
    .sort(
      (a, b) =>
        compareStrings(
          typeof a.entry.path === "string" ? a.entry.path : "",
          typeof b.entry.path === "string" ? b.entry.path : "",
        ) || a.index - b.index,
    );

  for (const { entry } of ordered) {
    const parsed = auditEntry(entry, options);
    parsedEntries.push(parsed);
    allServers.push(...parsed.servers);
  }

  const findings: McpConfigFinding[] = [];
  for (const parsed of parsedEntries) findings.push(...parsed.findings);

  const byName = new Map<string, NormalizedServer[]>();
  for (const server of allServers) {
    const group = byName.get(server.name) ?? [];
    group.push(server);
    byName.set(server.name, group);
  }

  const duplicateFindings: McpConfigFinding[] = [];
  for (const [name, group] of byName) {
    if (group.length < 2) continue;
    const baseline = group[0];
    if (!baseline) continue;
    let baselinePath = baseline.path;
    let baselineSignature = baseline.signature;
    for (const other of group.slice(1)) {
      if (other.path === baselinePath) continue;
      if (other.signature === baselineSignature) continue;
      duplicateFindings.push({
        severity: SEVERITY_BY_CODE["duplicate-server"],
        code: "duplicate-server",
        path: other.path,
        server: name,
        detail: `server is also configured at ${baselinePath} with a different command or URL`,
      });
      baselinePath = other.path;
      baselineSignature = other.signature;
    }
  }
  findings.push(...duplicateFindings);

  for (const server of allServers) {
    const known = options.vetServer ? vetKnowsServer(options.vetServer, server.name) : false;
    if (known) continue;
    pushFinding(
      findings,
      server.path,
      "unknown-server",
      server.name,
      options.vetServer
        ? `server is not verified by the injected catalog lookup`
        : `server is not verified against a catalog record (no vet callback provided)`,
    );
  }

  findings.sort(compareFindings);
  const configs = parsedEntries
    .map((parsed) => parsed.inventory)
    .sort((a, b) => compareStrings(a.path, b.path));

  const severityCounts: McpConfigSeverityCounts = { high: 0, medium: 0, low: 0, info: 0 };
  const codeCounts = emptyCodeCounts();
  for (const finding of findings) {
    severityCounts[finding.severity] += 1;
    codeCounts[finding.code] += 1;
  }

  return {
    configs,
    findings,
    summary: {
      config_count: configs.length,
      server_count: allServers.length,
      unique_server_count: byName.size,
      finding_count: findings.length,
      severity_counts: severityCounts,
      code_counts: codeCounts,
      ok: severityCounts.high === 0 && severityCounts.medium === 0,
      note: SUMMARY_NOTE,
    },
  };
}
