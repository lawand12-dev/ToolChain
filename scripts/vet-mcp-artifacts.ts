#!/usr/bin/env node
/**
 * Static artifact vetting for npm-published MCP servers (`mcp:*` catalog
 * records with an npm package name).
 *
 * This complements the catalog-facts-only `vet_mcp` core
 * (`packages/catalog-core/src/vet-mcp.ts`) by inspecting the actual npm
 * artifact: registry metadata plus a traversal-checked tarball listing and a
 * capped, read-only text scan. Listing services (Smithery, Glama) describe
 * servers from publisher copy; here the artifact itself is the evidence.
 *
 * Safety: the artifact is untrusted data. Nothing from it is ever executed:
 * no `npm install`, no lifecycle scripts (`preinstall`/`install`/
 * `postinstall`), no `bin` entry points. Tarballs are listed and selectively
 * extracted with the system `tar` binary via `execFile` argument arrays (no
 * shell), only after every entry passes the traversal check, and only regular
 * text files are read. Verdicts are STATIC ONLY drafts, not a safety
 * certification: absence of indicators in scanned text proves nothing.
 *
 * Usage:
 *   npx tsx scripts/vet-mcp-artifacts.ts [--limit N] [--out staging/mcp-vet]
 *     [--catalog generated/catalog.json] [--observed-at YYYY-MM-DD]
 *     [--metadata-only] [--keep-temp] [--temp-root /tmp/opencode/toolchain-vet]
 */
import { execFile } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { lstat, mkdir, open, realpath, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

export const DEFAULT_OBSERVED_AT = "2026-12-13";
export const MAX_SCAN_BYTES = 2 * 1024 * 1024;
export const MAX_TARBALL_BYTES = 25 * 1024 * 1024;
export const STATIC_ONLY_NOTICE =
  "STATIC ONLY: static text scan of the published artifact; not a safety certification and not proof of runtime behavior.";

export type CatalogLike = {
  id?: unknown;
  external_ids?: Record<string, unknown> | null;
  spec?: Record<string, unknown> | null;
};

export type VetTarget = {
  record_id: string;
  package: string;
  read_only: boolean | null;
  catalog_env_vars: string[];
};

export type InstallScripts = {
  preinstall: string | null;
  install: string | null;
  postinstall: string | null;
};

export type ScanResult = {
  domains: string[];
  env_vars: string[];
  exec_indicators: string[];
  has_fetch_call: boolean;
};

export type FetchResponseLike = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
  arrayBuffer(): Promise<ArrayBuffer>;
  headers?: { get(name: string): string | null };
  body?: ReadableStream<Uint8Array> | null;
};

export type FetchLike = (
  url: string,
  init?: {
    headers?: Record<string, string>;
    redirect?: "manual";
    signal?: AbortSignal;
  },
) => Promise<FetchResponseLike>;

export type TarRunner = (args: readonly string[]) => Promise<string>;

export type VerdictDraft = "review" | "low-static-risk" | "unknown";

export type ServerReport = {
  record_id: string;
  package: string;
  version: string | null;
  tarball_url: string | null;
  files_count: number | null;
  scripts: InstallScripts;
  network_indicators: string[];
  env_vars_read: string[];
  exec_indicators: string[];
  has_fetch_call: boolean;
  claim_vs_artifact: string[];
  verdict_draft: VerdictDraft;
  verdict_label: string;
  evidence_sources: string[];
  scanned_files: string[];
  scanned_bytes: number;
  errors: string[];
};

export type VetReport = {
  observed_at: string;
  mode: string;
  static_only_notice: string;
  source_catalog: string;
  servers: ServerReport[];
  summary: {
    selected: number;
    review: number;
    low_static_risk: number;
    unknown: number;
  };
};

const NPM_PACKAGE_RE = /^(@[a-z0-9][a-z0-9-._~]*\/)?[a-z0-9][a-z0-9-._~]*$/;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function sortedUnique(values: Iterable<string>): string[] {
  return [...new Set(values)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

export function isValidNpmPackageName(name: string): boolean {
  return name.length <= 214 && NPM_PACKAGE_RE.test(name);
}

export function registryUrl(packageName: string): string {
  return `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
}

const FETCH_TIMEOUT_MS = 30_000;
const MAX_TARBALL_REDIRECTS = 3;

/** Only direct https tarballs on the npm registry host are ever fetched. */
export function isAllowedTarballUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === "registry.npmjs.org" &&
      url.username === "" &&
      url.password === "" &&
      url.port === ""
    );
  } catch {
    return false;
  }
}

/**
 * Read a response body under a byte cap. An oversize `Content-Length` is
 * rejected up front as a hint; otherwise the stream is consumed chunk by
 * chunk and the reader is cancelled as soon as the cap would be exceeded,
 * so an oversize body is never buffered in full first.
 */
export async function readBodyCapped(
  response: FetchResponseLike,
  cap: number,
  label: string,
): Promise<Buffer> {
  const declared = response.headers?.get("content-length");
  if (declared !== null && declared !== undefined) {
    const declaredBytes = Number(declared);
    if (Number.isFinite(declaredBytes) && declaredBytes > cap) {
      throw new Error(`${label} content-length ${declared} exceeds cap ${cap}`);
    }
  }
  if (response.body !== null && response.body !== undefined) {
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value === undefined || value.byteLength === 0) continue;
        total += value.byteLength;
        if (total > cap) {
          await reader.cancel().catch(() => undefined);
          throw new Error(`${label} exceeds cap ${cap} bytes (${total} received)`);
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    return Buffer.concat(chunks);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > cap) {
    throw new Error(`${label} exceeds cap ${cap} bytes (${bytes.length} received)`);
  }
  return bytes;
}

/**
 * Download a tarball with manual redirect handling: at most 3 redirects,
 * each hop re-checked against the https registry.npmjs.org allowlist.
 */
export async function downloadTarballCapped(
  url: string,
  fetchFn: FetchLike,
  cap: number,
): Promise<Buffer> {
  let current = url;
  for (let redirects = 0; ; redirects += 1) {
    if (!isAllowedTarballUrl(current)) {
      throw new Error(
        `tarball URL not allowed: only https://registry.npmjs.org tarballs are fetched (got ${current})`,
      );
    }
    const response = await fetchFn(current, {
      redirect: "manual",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers?.get("location");
      if (location === null || location === undefined || location === "") {
        throw new Error(`tarball redirect HTTP ${response.status} without location for ${current}`);
      }
      if (redirects >= MAX_TARBALL_REDIRECTS) {
        throw new Error(`too many redirects (max ${MAX_TARBALL_REDIRECTS}) for tarball ${url}`);
      }
      let next: string;
      try {
        next = new URL(location, current).toString();
      } catch {
        throw new Error(`tarball redirect location is not a valid URL: ${location}`);
      }
      if (!isAllowedTarballUrl(next)) {
        throw new Error(
          `tarball redirect to non-allowlisted host rejected: only https://registry.npmjs.org is allowed (got ${next})`,
        );
      }
      current = next;
      continue;
    }
    if (!response.ok) {
      throw new Error(`tarball HTTP ${response.status} for ${current}`);
    }
    return readBodyCapped(response, cap, "tarball");
  }
}

export function sanitizePkgDir(packageName: string): string {
  const cleaned = packageName
    .replace(/^@/, "")
    .replace(/\//g, "__")
    .replace(/[^A-Za-z0-9._-]/g, "_");
  return cleaned === "" || cleaned === "." || cleaned === ".." ? "_" : cleaned;
}

/** Declared env-var names from a catalog record's `spec.env_vars`, if any. */
export function catalogEnvNames(record: CatalogLike): string[] {
  const spec = asRecord(record.spec);
  const envVars = spec?.["env_vars"];
  if (!Array.isArray(envVars)) return [];
  const names: string[] = [];
  for (const item of envVars) {
    const named = asRecord(item);
    const name = typeof item === "string" ? item : asString(named?.["name"]);
    if (name !== null) names.push(name);
  }
  return sortedUnique(names);
}

function packageFromPurl(purl: string): string | null {
  if (!purl.startsWith("pkg:npm/")) return null;
  let decoded: string;
  try {
    decoded = decodeURIComponent(purl.slice("pkg:npm/".length));
  } catch {
    return null;
  }
  const versionAt = decoded.lastIndexOf("@");
  const name = versionAt > 0 ? decoded.slice(0, versionAt) : decoded;
  return isValidNpmPackageName(name) ? name : null;
}

/** npm package name for a record: `external_ids.npm_package`, else spec/purl. */
export function npmPackageForRecord(record: CatalogLike): string | null {
  const external = asRecord(record.external_ids);
  const spec = asRecord(record.spec);
  const candidates: unknown[] = [
    external?.["npm_package"],
    external?.["npm"],
    spec?.["package_name"],
    spec?.["npm_package"],
  ];
  for (const candidate of candidates) {
    const name = asString(candidate);
    if (name !== null && isValidNpmPackageName(name)) return name;
  }
  const purl = asString(external?.["purl"]);
  return purl === null ? null : packageFromPurl(purl);
}

/** `mcp:*` records with an npm package, sorted by id, capped at `limit`. */
export function selectTargets(records: readonly CatalogLike[], limit = 5): VetTarget[] {
  const targets: VetTarget[] = [];
  for (const record of records) {
    if (typeof record.id !== "string" || !record.id.startsWith("mcp:")) continue;
    const packageName = npmPackageForRecord(record);
    if (packageName === null) continue;
    const spec = asRecord(record.spec);
    targets.push({
      record_id: record.id,
      package: packageName,
      read_only: typeof spec?.["read_only"] === "boolean" ? spec["read_only"] : null,
      catalog_env_vars: catalogEnvNames(record),
    });
  }
  targets.sort((a, b) => (a.record_id < b.record_id ? -1 : a.record_id > b.record_id ? 1 : 0));
  return targets.slice(0, Math.max(0, limit));
}

/**
 * A tar entry is safe to consider only when it is a relative path with no
 * `..`/`.`/empty segments, no backslashes, and does not look like an option.
 */
export function isSafeTarEntry(entry: string): boolean {
  if (entry.length === 0 || entry.startsWith("-") || entry.startsWith("/")) return false;
  if (entry.includes("\\") || entry.includes("\0")) return false;
  if (/^[A-Za-z]:/.test(entry)) return false;
  const body = entry.endsWith("/") ? entry.slice(0, -1) : entry;
  if (body.length === 0) return false;
  return body.split("/").every((part) => part !== "" && part !== "." && part !== "..");
}

export function parseTarListing(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export type TarVerboseEntry = { type: string; name: string };

/**
 * Parse `tar -tvzf` output. Line shape:
 * `<perms> <owner/group> <size> <date> <time> <name>`; the first permission
 * character is the entry type (`-` file, `d` dir, `l` symlink, `h` hardlink).
 * Symlink lines append ` -> <target>`, which is stripped from the name;
 * hardlink lines keep their trailing target as part of the parsed name.
 */
export function parseTarVerboseListing(text: string): TarVerboseEntry[] {
  const entries: TarVerboseEntry[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (line.trim().length === 0) continue;
    const type = line[0] ?? "-";
    const parts = line.trim().split(/\s+/);
    if (parts.length < 6) continue;
    let name = parts.slice(5).join(" ");
    if (type === "l") name = name.split(" -> ")[0] ?? name;
    entries.push({ type, name });
  }
  return entries;
}

/**
 * Text files worth reading, in deterministic priority order:
 * `package/package.json`, then READMEs, then JS/MJS/CJS under `package/`.
 */
export function selectScannableFiles(entries: readonly string[]): string[] {
  const selected: string[] = [];
  if (entries.includes("package/package.json")) selected.push("package/package.json");
  const readmes = entries
    .filter((e) => /^package\/README[^/]*$/i.test(e))
    .sort((a, b) => (a < b ? -1 : 1));
  const code = entries
    .filter((e) => /^package\//.test(e) && /\.(js|mjs|cjs)$/i.test(e))
    .sort((a, b) => (a < b ? -1 : 1));
  return [...selected, ...readmes, ...code];
}

function scanDomains(text: string): Set<string> {
  const domains = new Set<string>();
  for (const match of text.matchAll(/https?:\/\/([A-Za-z0-9.-]+)/gi)) {
    const host = (match[1] ?? "").toLowerCase().replace(/\.$/, "");
    if (host.length > 0) domains.add(host);
  }
  return domains;
}

function scanEnvVars(text: string): Set<string> {
  const envVars = new Set<string>();
  for (const match of text.matchAll(/process\.env\.([A-Za-z_][A-Za-z0-9_]*)/g)) {
    if (match[1]) envVars.add(match[1]);
  }
  for (const match of text.matchAll(/process\.env\[\s*["']([A-Za-z_][A-Za-z0-9_]*)["']\s*\]/g)) {
    if (match[1]) envVars.add(match[1]);
  }
  if (/process\.env\[\s*(?!["'`])/.test(text)) {
    envVars.add("<dynamic:process.env>");
  }
  for (const match of text.matchAll(/\{([^}]+)\}\s*=\s*process\.env\b/g)) {
    for (const part of (match[1] ?? "").split(",")) {
      const name = part.trim().split(/[:=]/)[0]?.trim();
      if (name && /^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) envVars.add(name);
    }
  }
  if (/process\.env(?![\w.[])/.test(text) && !/\{[^}]+\}\s*=\s*process\.env\b/.test(text)) {
    envVars.add("<dynamic:process.env>");
  }
  return envVars;
}

function scanExecIndicators(text: string): Set<string> {
  const indicators = new Set<string>();
  if (/child_process/.test(text)) indicators.add("child_process");
  if (/\bexecFileSync\s*\(/.test(text)) indicators.add("child_process.execFileSync");
  else if (/\bexecFile\s*\(/.test(text)) indicators.add("child_process.execFile");
  if (/\bexecSync\s*\(/.test(text)) indicators.add("child_process.execSync");
  else if (/(?<![\w.])exec\s*\(/.test(text)) indicators.add("child_process.exec");
  if (/\bspawnSync\s*\(/.test(text)) indicators.add("child_process.spawnSync");
  else if (/(?<![\w.])spawn\s*\(/.test(text)) indicators.add("child_process.spawn");
  if (/(?<![\w.])eval\s*\(/.test(text)) indicators.add("eval");
  if (/\bnew\s+Function\s*\(/.test(text) || /(?<![\w.])Function\s*\(/.test(text)) {
    indicators.add("Function");
  }
  return indicators;
}

/** Pure static scan of one text blob. No execution, no I/O. */
export function scanArtifactText(text: string): ScanResult {
  return {
    domains: sortedUnique(scanDomains(text)),
    env_vars: sortedUnique(scanEnvVars(text)),
    exec_indicators: sortedUnique(scanExecIndicators(text)),
    has_fetch_call: /\bfetch\s*\(/.test(text),
  };
}

/** Install-lifecycle scripts from a parsed `package.json`-shaped object. */
export function extractScripts(input: unknown): InstallScripts {
  const scripts = asRecord(asRecord(input)?.["scripts"] ?? input);
  const pick = (key: string): string | null => {
    const value = scripts?.[key];
    return typeof value === "string" && value.length > 0 ? value : null;
  };
  return {
    preinstall: pick("preinstall"),
    install: pick("install"),
    postinstall: pick("postinstall"),
  };
}

export function draftVerdict(input: {
  scripts: InstallScripts;
  exec_indicators: readonly string[];
  degraded: boolean;
}): VerdictDraft {
  if (
    input.scripts.preinstall !== null ||
    input.scripts.install !== null ||
    input.scripts.postinstall !== null ||
    input.exec_indicators.length > 0
  )
    return "review";
  if (input.degraded) return "unknown";
  return "low-static-risk";
}

export function claimVsArtifactNotes(input: {
  read_only: boolean | null;
  catalog_env_vars: readonly string[];
  readme_text: string | null;
  scripts: InstallScripts;
  exec_indicators: readonly string[];
  domains: readonly string[];
  env_vars_read: readonly string[];
  degraded?: boolean;
}): string[] {
  const notes: string[] = [];
  if (input.degraded === true) {
    notes.push(
      "claim vs artifact not assessed: scan was degraded/incomplete, so absence of indicators is not evidence",
    );
  }
  const exec = input.exec_indicators;
  const postinstall = input.scripts.postinstall !== null;
  if (input.read_only === true && (exec.length > 0 || postinstall)) {
    const found = [...exec, ...(postinstall ? ["postinstall script"] : [])].join(", ");
    notes.push(`catalog claims read_only=true but artifact contains: ${found}`);
  }
  const readme = input.readme_text ?? "";
  if (/\bread[- ]only\b/i.test(readme) && exec.length > 0) {
    notes.push(
      `README claims read-only but artifact contains exec/eval indicators: ${exec.join(", ")}`,
    );
  }
  if (
    /\b(no network|does not (?:make|perform|use) network|never (?:makes|performs) network)\b/i.test(
      readme,
    ) &&
    input.domains.length > 0
  ) {
    notes.push(`README claims no network use but artifact references: ${input.domains.join(", ")}`);
  }
  const declared = new Set(input.catalog_env_vars);
  const undeclared = input.env_vars_read.filter(
    (name) => !name.startsWith("<") && !declared.has(name),
  );
  if (undeclared.length > 0) {
    notes.push(
      `artifact reads env vars not declared in catalog spec.env_vars: ${undeclared.join(", ")}`,
    );
  }
  if (input.env_vars_read.some((name) => name.startsWith("<"))) {
    notes.push("artifact accesses process.env dynamically (names not statically resolvable)");
  }
  const lifecycle = (["preinstall", "install"] as const).filter(
    (key) => input.scripts[key] !== null,
  );
  if (lifecycle.length > 0) {
    notes.push(
      `package.json declares install-lifecycle script(s): ${lifecycle.join(", ")} (not executed during vetting)`,
    );
  }
  if (notes.length === 0) notes.push("no claim/artifact mismatch detected by static rules");
  return notes;
}

async function readCappedText(
  path: string,
  maxBytes: number,
): Promise<{ text: string; bytes: number }> {
  const handle = await open(path, "r");
  try {
    const chunks: Buffer[] = [];
    let remaining = Math.max(0, maxBytes);
    let position = 0;
    while (remaining > 0) {
      const size = Math.min(64 * 1024, remaining);
      const buffer = Buffer.alloc(size);
      const { bytesRead } = await handle.read(buffer, 0, size, position);
      if (bytesRead === 0) break;
      chunks.push(buffer.subarray(0, bytesRead));
      remaining -= bytesRead;
      position += bytesRead;
    }
    const buf = Buffer.concat(chunks);
    return { text: buf.toString("utf8"), bytes: buf.length };
  } finally {
    await handle.close();
  }
}

const defaultTarRunner: TarRunner = (args) =>
  new Promise<string>((resolvePromise, rejectPromise) => {
    execFile(
      "tar",
      [...args],
      { maxBuffer: 10 * 1024 * 1024, encoding: "utf8" },
      (error, stdout, stderr) => {
        if (error) {
          const detail = (stderr || error.message).trim().split("\n")[0] ?? "tar failed";
          rejectPromise(new Error(`tar ${args[0] ?? ""} failed: ${detail}`));
          return;
        }
        resolvePromise(stdout);
      },
    );
  });

const defaultFetch: FetchLike = (url, init) => fetch(url, init) as Promise<FetchResponseLike>;

type RegistryMetadata = {
  latest: string | null;
  tarball: string | null;
  scripts: InstallScripts;
};

async function fetchMetadata(packageName: string, fetchFn: FetchLike): Promise<RegistryMetadata> {
  const response = await fetchFn(registryUrl(packageName), {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`registry metadata HTTP ${response.status} for ${packageName}`);
  }
  const json = asRecord(await response.json());
  const distTags = asRecord(json?.["dist-tags"]);
  const latest = asString(distTags?.["latest"]);
  const versionMeta = latest === null ? null : asRecord(asRecord(json?.["versions"])?.[latest]);
  const dist = asRecord(versionMeta?.["dist"]);
  return {
    latest,
    tarball: asString(dist?.["tarball"]),
    scripts: extractScripts(versionMeta?.["scripts"] ?? null),
  };
}

export type VetArtifactsOptions = {
  records: readonly CatalogLike[];
  limit?: number;
  observedAt?: string;
  metadataOnly?: boolean;
  keepTemp?: boolean;
  tempRoot?: string;
  fetchFn?: FetchLike;
  tarRunner?: TarRunner;
  maxTarballBytes?: number;
  maxScanBytes?: number;
};

const emptyScripts: InstallScripts = { preinstall: null, install: null, postinstall: null };

async function vetTarget(
  target: VetTarget,
  options: Required<Omit<VetArtifactsOptions, "records">>,
): Promise<ServerReport> {
  const errors: string[] = [];
  const domains = new Set<string>();
  const envVars = new Set<string>();
  const execIndicators = new Set<string>();
  const scannedFiles: string[] = [];
  let hasFetchCall = false;
  let scannedBytes = 0;
  let readmeText: string | null = null;
  let filesCount: number | null = null;
  let tarballUrl: string | null = null;
  let version: string | null = null;
  let scripts: InstallScripts = { ...emptyScripts };
  let degraded = false;

  const pkgTempDir = join(options.tempRoot, sanitizePkgDir(target.package));
  try {
    const metadata = await fetchMetadata(target.package, options.fetchFn);
    version = metadata.latest;
    tarballUrl = metadata.tarball;
    scripts = metadata.scripts;
    if (options.metadataOnly) {
      errors.push("metadata-only mode: tarball not downloaded or scanned");
      degraded = true;
    } else if (tarballUrl === null) {
      errors.push("registry metadata has no dist.tarball for latest version");
      degraded = true;
    } else {
      const scanned = await downloadAndScan({
        target,
        tarballUrl,
        pkgTempDir,
        options,
        errors,
        domains,
        envVars,
        execIndicators,
        scannedFiles,
      });
      filesCount = scanned.filesCount;
      scannedBytes = scanned.scannedBytes;
      readmeText = scanned.readmeText;
      hasFetchCall = scanned.hasFetchCall;
      if (scanned.tarScripts !== null) scripts = scanned.tarScripts;
      if (scanned.degraded) degraded = true;
    }
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    degraded = true;
  } finally {
    if (!options.keepTemp && !options.metadataOnly) {
      await rm(pkgTempDir, { recursive: true, force: true }).catch(() => undefined);
    }
  }

  const execSorted = sortedUnique(execIndicators);
  const domainsSorted = sortedUnique(domains);
  const envSorted = sortedUnique(envVars);
  const verdict = draftVerdict({ scripts, exec_indicators: execSorted, degraded });
  return {
    record_id: target.record_id,
    package: target.package,
    version,
    tarball_url: tarballUrl,
    files_count: filesCount,
    scripts,
    network_indicators: domainsSorted,
    env_vars_read: envSorted,
    exec_indicators: execSorted,
    has_fetch_call: hasFetchCall,
    claim_vs_artifact: claimVsArtifactNotes({
      read_only: target.read_only,
      catalog_env_vars: target.catalog_env_vars,
      readme_text: readmeText,
      scripts,
      exec_indicators: execSorted,
      domains: domainsSorted,
      env_vars_read: envSorted,
      degraded,
    }),
    verdict_draft: verdict,
    verdict_label: STATIC_ONLY_NOTICE,
    evidence_sources: [
      `registry.npmjs.org/${target.package}`,
      ...(tarballUrl === null ? [] : [`tarball:${tarballUrl}`]),
      ...scannedFiles,
    ],
    scanned_files: scannedFiles,
    scanned_bytes: scannedBytes,
    errors,
  };
}

async function downloadAndScan(input: {
  target: VetTarget;
  tarballUrl: string;
  pkgTempDir: string;
  options: Required<Omit<VetArtifactsOptions, "records">>;
  errors: string[];
  domains: Set<string>;
  envVars: Set<string>;
  execIndicators: Set<string>;
  scannedFiles: string[];
}): Promise<{
  filesCount: number | null;
  scannedBytes: number;
  readmeText: string | null;
  hasFetchCall: boolean;
  tarScripts: InstallScripts | null;
  degraded: boolean;
}> {
  const { options, errors } = input;
  try {
    const bytes = await downloadTarballCapped(
      input.tarballUrl,
      options.fetchFn,
      options.maxTarballBytes,
    );
    await mkdir(input.pkgTempDir, { recursive: true });
    const tarballPath = join(input.pkgTempDir, "package.tgz");
    await writeFile(tarballPath, bytes);
    const entries = parseTarListing(await options.tarRunner(["-tzf", tarballPath]));
    const unsafe = entries.filter((entry) => !isSafeTarEntry(entry));
    if (unsafe.length > 0) {
      errors.push(
        `unsafe tar entries rejected (${unsafe.length}): ${unsafe.slice(0, 5).join(", ")}`,
      );
      return {
        filesCount: entries.length,
        scannedBytes: 0,
        readmeText: null,
        hasFetchCall: false,
        tarScripts: null,
        degraded: true,
      };
    }
    const verbose = parseTarVerboseListing(await options.tarRunner(["-tvzf", tarballPath]));
    const linked = verbose.filter((entry) => entry.type === "l" || entry.type === "h");
    if (linked.length > 0) {
      errors.push(
        `linked tar entries rejected (${linked.length}): ${linked
          .slice(0, 5)
          .map((entry) => entry.name)
          .join(", ")}`,
      );
      return {
        filesCount: entries.length,
        scannedBytes: 0,
        readmeText: null,
        hasFetchCall: false,
        tarScripts: null,
        degraded: true,
      };
    }
    const extractDir = join(input.pkgTempDir, "extracted");
    await mkdir(extractDir, { recursive: true });
    const scannable = selectScannableFiles(entries);
    if (scannable.length > 0) {
      await options.tarRunner([
        "-xzf",
        tarballPath,
        "-C",
        extractDir,
        "--no-same-owner",
        "--no-same-permissions",
        "--",
        ...scannable,
      ]);
    }
    const scanned = await scanExtracted({
      extractDir,
      scannable,
      maxScanBytes: options.maxScanBytes,
      errors,
      domains: input.domains,
      envVars: input.envVars,
      execIndicators: input.execIndicators,
      scannedFiles: input.scannedFiles,
    });
    const { degraded, ...rest } = scanned;
    return { filesCount: entries.length, degraded, ...rest };
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    return {
      filesCount: null,
      scannedBytes: 0,
      readmeText: null,
      hasFetchCall: false,
      tarScripts: null,
      degraded: true,
    };
  }
}

async function scanExtracted(input: {
  extractDir: string;
  scannable: readonly string[];
  maxScanBytes: number;
  errors: string[];
  domains: Set<string>;
  envVars: Set<string>;
  execIndicators: Set<string>;
  scannedFiles: string[];
}): Promise<{
  scannedBytes: number;
  readmeText: string | null;
  hasFetchCall: boolean;
  tarScripts: InstallScripts | null;
  degraded: boolean;
}> {
  let scannedBytes = 0;
  let readmeText: string | null = null;
  let hasFetchCall = false;
  let tarScripts: InstallScripts | null = null;
  let capReached = false;
  let degraded = false;
  const extractRoot = resolve(input.extractDir);
  const extractReal = await realpath(input.extractDir).catch(() => extractRoot);
  for (const file of input.scannable) {
    const budget = input.maxScanBytes - scannedBytes;
    if (budget <= 0) {
      capReached = true;
      break;
    }
    const absolute = join(input.extractDir, file);
    if (!resolve(absolute).startsWith(`${extractRoot}${sep}`)) {
      input.errors.push(`skipped escaping path: ${file}`);
      degraded = true;
      continue;
    }
    const stat = await lstat(absolute).catch(() => null);
    if (stat === null) {
      input.errors.push(`missing after extract: ${file}`);
      degraded = true;
      continue;
    }
    if (stat.isSymbolicLink() || !stat.isFile()) {
      input.errors.push(`skipped non-regular file: ${file}`);
      degraded = true;
      continue;
    }
    const real = await realpath(absolute).catch(() => "");
    if (!real.startsWith(`${extractReal}${sep}`)) {
      input.errors.push(`skipped path escaping extract dir: ${file}`);
      degraded = true;
      continue;
    }
    if (stat.size > budget) capReached = true;
    let readResult: { text: string; bytes: number } | null = null;
    let readError: unknown = null;
    try {
      readResult = await readCappedText(absolute, budget);
    } catch (error) {
      readError = error;
    }
    if (readResult === null) {
      input.errors.push(
        `failed to read: ${file}: ${readError instanceof Error ? readError.message : String(readError)}`,
      );
      degraded = true;
      continue;
    }
    const { text, bytes } = readResult;
    scannedBytes += bytes;
    input.scannedFiles.push(file);
    if (file === "package/package.json") {
      try {
        tarScripts = extractScripts(JSON.parse(text) as unknown);
      } catch {
        input.errors.push("package/package.json is not valid JSON");
        degraded = true;
      }
      continue;
    }
    if (/^package\/README[^/]*$/i.test(file)) {
      readmeText = readmeText ?? text;
      continue;
    }
    const scan = scanArtifactText(text);
    for (const domain of scan.domains) input.domains.add(domain);
    for (const name of scan.env_vars) input.envVars.add(name);
    for (const indicator of scan.exec_indicators) {
      input.execIndicators.add(`${file}:${indicator}`);
    }
    hasFetchCall = hasFetchCall || scan.has_fetch_call;
  }
  if (capReached) {
    degraded = true;
    input.errors.push(
      `scan cap ${input.maxScanBytes} bytes reached; remaining scannable files not fully scanned`,
    );
  }
  return { scannedBytes, readmeText, hasFetchCall, tarScripts, degraded };
}

/** Vet every selected target sequentially. Artifacts are never executed. */
export async function vetArtifacts(options: VetArtifactsOptions): Promise<VetReport> {
  const resolved: Required<Omit<VetArtifactsOptions, "records">> = {
    limit: options.limit ?? 5,
    observedAt: options.observedAt ?? DEFAULT_OBSERVED_AT,
    metadataOnly: options.metadataOnly ?? false,
    keepTemp: options.keepTemp ?? false,
    tempRoot: options.tempRoot ?? "/tmp/opencode/toolchain-vet",
    fetchFn: options.fetchFn ?? defaultFetch,
    tarRunner: options.tarRunner ?? defaultTarRunner,
    maxTarballBytes: options.maxTarballBytes ?? MAX_TARBALL_BYTES,
    maxScanBytes: options.maxScanBytes ?? MAX_SCAN_BYTES,
  };
  const servers: ServerReport[] = [];
  for (const target of selectTargets(options.records, resolved.limit)) {
    servers.push(await vetTarget(target, resolved));
  }
  return {
    observed_at: resolved.observedAt,
    mode: "static-only; artifact treated as untrusted data, never executed",
    static_only_notice: STATIC_ONLY_NOTICE,
    source_catalog: "generated/catalog.json",
    servers,
    summary: {
      selected: servers.length,
      review: servers.filter((s) => s.verdict_draft === "review").length,
      low_static_risk: servers.filter((s) => s.verdict_draft === "low-static-risk").length,
      unknown: servers.filter((s) => s.verdict_draft === "unknown").length,
    },
  };
}

export type CliOptions = {
  limit: number;
  out: string;
  catalog: string;
  observedAt: string;
  metadataOnly: boolean;
  keepTemp: boolean;
  tempRoot: string;
};

export const USAGE =
  "usage: vet-mcp-artifacts.ts [--limit N] [--out staging/mcp-vet] [--catalog generated/catalog.json] [--observed-at YYYY-MM-DD] [--metadata-only] [--keep-temp] [--temp-root DIR]";

export function parseArgs(argv: readonly string[]): CliOptions {
  const options: CliOptions = {
    limit: 5,
    out: "staging/mcp-vet",
    catalog: "generated/catalog.json",
    observedAt: DEFAULT_OBSERVED_AT,
    metadataOnly: false,
    keepTemp: false,
    tempRoot: "/tmp/opencode/toolchain-vet",
  };
  const valueAfter = (flag: string, index: number): string => {
    const value = argv[index + 1];
    if (value === undefined || value.startsWith("--")) {
      throw new Error(`${flag} needs a value\n${USAGE}`);
    }
    return value;
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] ?? "";
    if (arg === "--limit") {
      const raw = valueAfter(arg, i);
      const limit = Number(raw);
      if (!Number.isInteger(limit) || limit < 1) {
        throw new Error(`--limit needs a positive integer, got ${raw}\n${USAGE}`);
      }
      options.limit = Math.min(limit, 500);
      i += 1;
    } else if (arg === "--out") {
      options.out = valueAfter(arg, i);
      i += 1;
    } else if (arg === "--catalog") {
      options.catalog = valueAfter(arg, i);
      i += 1;
    } else if (arg === "--observed-at") {
      options.observedAt = valueAfter(arg, i);
      i += 1;
    } else if (arg === "--temp-root") {
      options.tempRoot = valueAfter(arg, i);
      i += 1;
    } else if (arg === "--metadata-only") {
      options.metadataOnly = true;
    } else if (arg === "--keep-temp") {
      options.keepTemp = true;
    } else {
      throw new Error(`unknown flag ${arg}\n${USAGE}`);
    }
  }
  return options;
}

/** `--out` ending in `.json` is the file; otherwise it is the output dir. */
export function resolveOutFile(out: string, observedAt: string): string {
  return out.endsWith(".json") ? out : join(out, `${observedAt}.json`);
}

async function main(argv: readonly string[]): Promise<void> {
  if (argv.includes("--help") || argv.includes("-h")) {
    process.stdout.write(`${USAGE}\n`);
    return;
  }
  const options = parseArgs(argv);
  const parsed: unknown = JSON.parse(readFileSync(options.catalog, "utf8"));
  if (!Array.isArray(parsed)) throw new Error(`${options.catalog} is not a JSON array`);
  const report = await vetArtifacts({
    records: parsed as CatalogLike[],
    limit: options.limit,
    observedAt: options.observedAt,
    metadataOnly: options.metadataOnly,
    keepTemp: options.keepTemp,
    tempRoot: options.tempRoot,
  });
  const outFile = resolveOutFile(options.out, options.observedAt);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  for (const server of report.servers) {
    process.stdout.write(
      `${server.record_id} ${server.package}@${server.version ?? "?"} ` +
        `verdict=${server.verdict_draft} postinstall=${server.scripts.postinstall !== null} ` +
        `domains=${server.network_indicators.length} env=${server.env_vars_read.length} ` +
        `exec=${server.exec_indicators.length} files=${server.files_count ?? "?"}\n`,
    );
  }
  process.stdout.write(
    `wrote ${outFile} selected=${report.summary.selected} review=${report.summary.review} ` +
      `low-static-risk=${report.summary.low_static_risk} unknown=${report.summary.unknown}\n`,
  );
}

const isMain =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main(process.argv.slice(2)).catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
