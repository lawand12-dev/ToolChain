/**
 * Deterministic, zero-LLM repository manifest auditing engine.
 *
 * Parses package.json, pyproject.toml, requirements.txt, Pipfile,
 * Pipfile.lock, Cargo.toml, go.mod, Gemfile, Gemfile.lock, pom.xml,
 * pnpm-workspace.yaml, lockfiles (package-lock.json, yarn.lock v1 and
 * Berry, Cargo.lock, go.sum, poetry.lock), or structured dependency
 * maps, resolves packages against canonical
 * ToolChain records,
 * runs EOL/version checks, license/copyleft checks, stack conflict analysis,
 * playbook matching, and CycloneDX 1.6 SBOM component projection.
 */
import type { CatalogRecord, PlaybookRecord } from "@toolchain/catalog-schema/types";
import type { StackConflict } from "./impact.js";
import { detectStackConflicts } from "./impact.js";
import type { VersionStatusReport } from "./version.js";
import { checkVersionStatus } from "./version.js";

export type ManifestKind =
  | "package.json"
  | "pyproject.toml"
  | "requirements.txt"
  | "Pipfile"
  | "Pipfile.lock"
  | "Cargo.toml"
  | "go.mod"
  | "Gemfile"
  | "Gemfile.lock"
  | "pnpm-workspace.yaml"
  | "pom.xml"
  | "package-lock.json"
  | "yarn.lock"
  | "Cargo.lock"
  | "go.sum"
  | "poetry.lock"
  | "manual";

export type ParsedDependency = {
  package_name: string;
  ecosystem: "npm" | "pypi" | "cargo" | "golang" | "ruby" | "maven" | "unknown";
  spec: string;
  normalized_version: string | null;
  section: string;
  source_manifest: ManifestKind;
};

export type ManifestInput = {
  kind?: ManifestKind;
  filename?: string;
  content?: string;
  dependencies?: Record<string, string>;
  ecosystem?: ParsedDependency["ecosystem"];
};

export type ResolvedDependencyAudit = {
  package_name: string;
  ecosystem: ParsedDependency["ecosystem"];
  installed_spec: string;
  normalized_version: string | null;
  source_manifest: ManifestKind;
  resource_id: string;
  resource_name: string;
  kind: string;
  license_spdx: string | null;
  /** Canonical catalog PURL. Unchanged for compat; per-package native PURL is `package_purl`. */
  purl: string | null;
  /** Package-native PURL built from the declared name (e.g. `pkg:npm/react-dom@19.0.0`). */
  package_purl: string | null;
  osv_ecosystem: string | null;
  version_check: VersionStatusReport;
};

export type LicenseAlert = {
  resource_id: string;
  resource_name: string;
  license_spdx: string;
  severity: "warning" | "info";
  detail: string;
  evidence_ids: string[];
};

export type CycloneDxComponent = {
  type: "library" | "framework" | "application";
  name: string;
  version: string;
  purl?: string;
  licenses?: { license: { id: string } }[];
};

export type ProjectAuditReport = {
  schema_version: "1.0.0";
  audited_at: string;
  manifests_parsed: { kind: ManifestKind; dependency_count: number }[];
  resolved_dependencies: ResolvedDependencyAudit[];
  unresolved_packages: { package_name: string; spec: string; ecosystem: string }[];
  eol_or_outdated: ResolvedDependencyAudit[];
  license_alerts: LicenseAlert[];
  stack_conflicts: StackConflict[];
  recommended_playbooks: {
    slug: string;
    title: string;
    domain: string;
    matched_resource_ids: string[];
  }[];
  cyclonedx_bom: {
    bomFormat: "CycloneDX";
    specVersion: "1.6";
    version: 1;
    components: CycloneDxComponent[];
  };
  summary: {
    total_dependencies: number;
    resolved_count: number;
    unresolved_count: number;
    eol_count: number;
    maintenance_count: number;
    conflict_count: number;
    license_alert_count: number;
    playbook_count: number;
  };
};

const COPYLEFT_OR_SOURCE_AVAILABLE = ["AGPL", "GPL", "SSPL", "BSL", "FSL", "EUPL", "LGPL"];

/** Lockfiles carry exact resolved versions, which beat range specs with no extracted version. */
const LOCKFILE_KINDS = new Set<ManifestKind>([
  "package-lock.json",
  "yarn.lock",
  "Cargo.lock",
  "go.sum",
  "poetry.lock",
  "Pipfile.lock",
  "Gemfile.lock",
]);

/** Package-to-canonical-ID aliases for common ecosystem packages whose name differs from slug. */
const WELL_KNOWN_PACKAGE_ALIASES: Record<string, string> = {
  next: "tech:nextjs",
  react: "tech:react",
  "react-dom": "tech:react",
  "react-router": "tech:react-router",
  "react-router-dom": "tech:react-router",
  "@tanstack/react-query": "tech:tanstack-query",
  "@tanstack/react-router": "tech:tanstack-router",
  "@tanstack/react-start": "tech:tanstack-router",
  tailwindcss: "tech:tailwindcss",
  "drizzle-orm": "tech:drizzle-orm",
  prisma: "tech:prisma",
  "@prisma/client": "tech:prisma",
  pg: "tech:postgresql",
  postgres: "tech:postgresql",
  psycopg: "tech:postgresql",
  psycopg2: "tech:postgresql",
  asyncpg: "tech:postgresql",
  "better-sqlite3": "tech:sqlite",
  "better-auth": "tech:better-auth",
  "@clerk/nextjs": "tech:clerk",
  "@clerk/react": "tech:clerk",
  "@clerk/backend": "tech:clerk",
  stripe: "tech:stripe-node",
  resend: "tech:resend",
  hono: "tech:hono",
  "@trpc/server": "tech:trpc",
  "@trpc/client": "tech:trpc",
  vitest: "tech:vitest",
  jest: "tech:jest",
  "@playwright/test": "tech:playwright",
  playwright: "tech:playwright",
  "@biomejs/biome": "tech:biome",
  vite: "tech:vite",
  turbo: "tech:turborepo",
  nx: "tech:nx",
  typesense: "tech:typesense",
  pgvector: "tech:pgvector",
  traefik: "tech:traefik",
  typescript: "tech:typescript",
  zustand: "tech:zustand",
  vue: "tech:vue",
  astro: "tech:astro",
  "@astrojs/starlight": "tech:astro-starlight",
  electron: "tech:electron",
  expo: "tech:expo",
  "@tauri-apps/api": "tech:tauri",
  "@tauri-apps/cli": "tech:tauri",
  ai: "tech:vercel-ai-sdk",
  openai: "tech:openai-api",
  "@anthropic-ai/sdk": "tech:anthropic-api",
  anthropic: "tech:anthropic-api",
  "@google/genai": "tech:gemini-api",
  "google-genai": "tech:gemini-api",
  "@supabase/supabase-js": "tech:supabase",
  ioredis: "tech:redis",
  redis: "tech:redis",
  "posthog-js": "tech:posthog",
  "posthog-node": "tech:posthog",
  "@sentry/node": "tech:sentry",
  "@sentry/react": "tech:sentry",
  "@sentry/nextjs": "tech:sentry",
  "sentry-sdk": "tech:sentry",
  "@opentelemetry/api": "tech:opentelemetry",
  "@opentelemetry/sdk-node": "tech:opentelemetry",
  "opentelemetry-api": "tech:opentelemetry",
  meilisearch: "tech:meilisearch",
  "@qdrant/js-client-rest": "tech:qdrant",
  "qdrant-client": "tech:qdrant",
  duckdb: "tech:duckdb",
  "@duckdb/node-api": "tech:duckdb",
  "neo4j-driver": "tech:neo4j",
  neo4j: "tech:neo4j",
  "@temporalio/client": "tech:temporal",
  "@temporalio/worker": "tech:temporal",
  temporalio: "tech:temporal",
  fastapi: "tech:fastapi",
  "pydantic-ai": "tech:pydantic-ai",
  langgraph: "tech:langgraph",
  langfuse: "tech:langfuse",
  ruff: "tech:ruff",
  mypy: "tech:mypy",
  vllm: "tech:vllm",
  unsloth: "tech:unsloth",
  axolotl: "tech:axolotl",
  e2b: "tech:e2b",
  "@e2b/code-interpreter": "tech:e2b",
  "@mendable/firecrawl-js": "tech:firecrawl",
  "firecrawl-py": "tech:firecrawl",
  esbuild: "tech:esbuild",
  oxlint: "tech:oxc",
  node: "tech:nodejs",
  python: "tech:python",
  go: "tech:go",
  "github.com/caddyserver/caddy/v2": "tech:caddy",
};

/** Extract the first numeric version token from a dependency range spec (e.g. "^18.2.0" -> "18.2.0"). */
export function extractVersionFromSpec(spec: string | null | undefined): string | null {
  if (!spec?.trim()) return null;
  const trimmed = spec.trim();
  if (
    trimmed === "*" ||
    trimmed === "latest" ||
    trimmed === "workspace:*" ||
    trimmed.startsWith("git+") ||
    trimmed.startsWith("http")
  ) {
    return null;
  }
  const m = trimmed.match(/(\d+(?:\.\d+){0,2})/);
  return m?.[1] ?? null;
}

/** Parse npm package.json into normalized dependencies. */
export function parsePackageJsonManifest(content: string): ParsedDependency[] {
  let pkg: Record<string, unknown>;
  try {
    pkg = JSON.parse(content) as Record<string, unknown>;
  } catch {
    return [];
  }
  const out: ParsedDependency[] = [];
  const sections = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];
  for (const sec of sections) {
    const obj = pkg[sec];
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) continue;
    for (const [name, specVal] of Object.entries(obj as Record<string, unknown>)) {
      if (typeof specVal !== "string") continue;
      out.push({
        package_name: name,
        ecosystem: "npm",
        spec: specVal,
        normalized_version: extractVersionFromSpec(specVal),
        section: sec,
        source_manifest: "package.json",
      });
    }
  }
  const engines = pkg["engines"];
  if (engines && typeof engines === "object" && !Array.isArray(engines)) {
    const nodeSpec = (engines as Record<string, unknown>)["node"];
    if (typeof nodeSpec === "string") {
      out.push({
        package_name: "node",
        ecosystem: "npm",
        spec: nodeSpec,
        normalized_version: extractVersionFromSpec(nodeSpec),
        section: "engines",
        source_manifest: "package.json",
      });
    }
  }
  return out;
}

/**
 * Parse npm package-lock.json (lockfileVersion 2/3 "packages" map) into exact
 * resolved versions. Root "" entry skipped; nested entries name follows the
 * last "node_modules/". LockfileVersion 1 "dependencies" trees are a fallback.
 */
export function parsePackageLockManifest(content: string): ParsedDependency[] {
  let lock: Record<string, unknown>;
  try {
    lock = JSON.parse(content) as Record<string, unknown>;
  } catch {
    return [];
  }
  const out: ParsedDependency[] = [];
  const packages = lock["packages"];
  if (packages && typeof packages === "object" && !Array.isArray(packages)) {
    for (const [path, entry] of Object.entries(packages as Record<string, unknown>)) {
      if (path === "") continue;
      const marker = "node_modules/";
      const idx = path.lastIndexOf(marker);
      if (idx < 0) continue;
      const name = path.slice(idx + marker.length).trim();
      if (!name) continue;
      const version =
        entry && typeof entry === "object" && !Array.isArray(entry)
          ? (entry as Record<string, unknown>)["version"]
          : undefined;
      if (typeof version !== "string" || !version.trim()) continue;
      const exact = version.trim();
      out.push({
        package_name: name,
        ecosystem: "npm",
        spec: exact,
        normalized_version: exact,
        section: "packages",
        source_manifest: "package-lock.json",
      });
    }
  }
  if (out.length === 0) {
    const visit = (deps: Record<string, unknown>): void => {
      for (const [name, entry] of Object.entries(deps)) {
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
        const rec = entry as Record<string, unknown>;
        const version = rec["version"];
        if (typeof version === "string" && version.trim()) {
          const exact = version.trim();
          out.push({
            package_name: name,
            ecosystem: "npm",
            spec: exact,
            normalized_version: exact,
            section: "dependencies",
            source_manifest: "package-lock.json",
          });
        }
        const nested = rec["dependencies"];
        if (nested && typeof nested === "object" && !Array.isArray(nested)) {
          visit(nested as Record<string, unknown>);
        }
      }
    };
    const deps = lock["dependencies"];
    if (deps && typeof deps === "object" && !Array.isArray(deps)) {
      visit(deps as Record<string, unknown>);
    }
  }
  return out;
}

/** Extract package name from a yarn.lock v1 key (`name@range`, `@scope/name@range`). */
function yarnLockKeyName(key: string): string | null {
  const clean = key.trim().replace(/^"|"$/g, "");
  if (!clean) return null;
  if (clean.startsWith("@")) {
    const idx = clean.indexOf("@", 1);
    return idx > 0 ? clean.slice(0, idx) : clean;
  }
  const idx = clean.indexOf("@");
  return idx > 0 ? clean.slice(0, idx) : clean;
}

/** Berry (YAML) yarn.lock sniff: `__metadata:` key or `header:` + indented `version: x` (v1 uses `version "x"`). */
function isYarnBerryLockContent(content: string): boolean {
  return /^__metadata\s*:/m.test(content) || /^\S[^\n]*:\s*\n\s+version:\s*\S/m.test(content);
}

/**
 * Parse Yarn Berry yarn.lock (YAML) entries (`"name@npm:range":` or
 * `name@npm:range:` + indented `version: x`) via a hand-rolled line scan.
 * `__metadata` is skipped, as are non-npm protocols (workspace/link/file/
 * portal/patch/virtual); entries with no protocol are accepted.
 */
export function parseYarnBerryLockManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  let currentName: string | null = null;
  for (const rawLine of content.split("\n")) {
    if (/^\S/.test(rawLine)) {
      const header = rawLine.trim();
      if (!header.endsWith(":")) {
        currentName = null;
        continue;
      }
      const key = header
        .slice(0, -1)
        .trim()
        .replace(/^"(.*)"$/, "$1");
      if (key === "__metadata") {
        currentName = null;
        continue;
      }
      const first = key.split(",")[0]?.trim().replace(/^"|"$/g, "") ?? "";
      const protocol = first.match(/@([a-z][a-z-]*):/);
      currentName =
        protocol && protocol[1] !== "npm" ? null : yarnLockKeyName(first.split(",")[0] ?? "");
      continue;
    }
    if (!currentName) continue;
    const vm = rawLine.match(/^\s+version:\s*"?([^"\s]+)"?\s*$/);
    if (!vm?.[1]) continue;
    out.push({
      package_name: currentName,
      ecosystem: "npm",
      spec: vm[1],
      normalized_version: vm[1],
      section: "dependencies",
      source_manifest: "yarn.lock",
    });
    currentName = null;
  }
  return out;
}

/** Parse yarn.lock v1 blocks (`"name@range":` + indented `version "x"`) via a line scan; Berry YAML content routes to the Berry parser. */
export function parseYarnLockManifest(content: string): ParsedDependency[] {
  if (isYarnBerryLockContent(content)) return parseYarnBerryLockManifest(content);
  const out: ParsedDependency[] = [];
  let currentName: string | null = null;
  for (const rawLine of content.split("\n")) {
    if (/^\S/.test(rawLine)) {
      const header = rawLine.trim();
      currentName = header.endsWith(":")
        ? yarnLockKeyName(header.slice(0, -1).split(",")[0] ?? "")
        : null;
      continue;
    }
    if (!currentName) continue;
    const vm = rawLine.match(/^\s+version\s+["']?([^"'\s]+)["']?\s*$/);
    if (!vm?.[1]) continue;
    out.push({
      package_name: currentName,
      ecosystem: "npm",
      spec: vm[1],
      normalized_version: vm[1],
      section: "dependencies",
      source_manifest: "yarn.lock",
    });
    currentName = null;
  }
  return out;
}

/** Parse Python pyproject.toml (PEP 621 + Poetry) dependencies without external TOML libs. */
export function parsePyprojectTomlManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  const reqPy = content.match(/^\s*requires-python\s*=\s*["']([^"']+)["']/m);
  if (reqPy?.[1]) {
    out.push({
      package_name: "python",
      ecosystem: "pypi",
      spec: reqPy[1],
      normalized_version: extractVersionFromSpec(reqPy[1]),
      section: "project",
      source_manifest: "pyproject.toml",
    });
  }

  // PEP 621 dependencies = [ "fastapi>=0.115", ... ]
  const depArrays = content.matchAll(/(?:^|\n)\s*dependencies\s*=\s*\[([\s\S]*?)\]/g);
  for (const block of depArrays) {
    const inner = block[1] ?? "";
    for (const m of inner.matchAll(/["']([A-Za-z0-9_.-]+)(?:\[[^\]]+\])?\s*([^"']*)["']/g)) {
      const name = m[1]?.trim();
      if (!name) continue;
      const spec = (m[2] ?? "").trim() || "*";
      out.push({
        package_name: name.toLowerCase(),
        ecosystem: "pypi",
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section: "dependencies",
        source_manifest: "pyproject.toml",
      });
    }
  }

  // Poetry [tool.poetry.dependencies]
  const poetryMatch = content.match(/\[tool\.poetry\.dependencies\]([\s\S]*?)(?=\n\[|$)/);
  if (poetryMatch?.[1]) {
    for (const line of poetryMatch[1].split("\n")) {
      const clean = line.split("#")[0]?.trim() ?? "";
      const kv = clean.match(/^([A-Za-z0-9_.-]+)\s*=\s*(.+)$/);
      if (!kv?.[1] || !kv[2]) continue;
      const name = kv[1].toLowerCase();
      const rawVal = kv[2].trim();
      const verMatch =
        rawVal.match(/version\s*=\s*["']([^"']+)["']/) ?? rawVal.match(/^["']([^"']+)["']$/);
      const spec = verMatch?.[1] ?? rawVal;
      out.push({
        package_name: name,
        ecosystem: "pypi",
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section: "tool.poetry.dependencies",
        source_manifest: "pyproject.toml",
      });
    }
  }
  return out;
}

/** Parse Rust Cargo.toml dependencies without external TOML libs. */
export function parseCargoTomlManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  const sectionRe =
    /\[(dependencies|dev-dependencies|build-dependencies|workspace\.dependencies)\]([\s\S]*?)(?=\n\[|$)/g;
  for (const match of content.matchAll(sectionRe)) {
    const section = match[1] ?? "dependencies";
    const body = match[2] ?? "";
    for (const line of body.split("\n")) {
      const clean = line.split("#")[0]?.trim() ?? "";
      const kv = clean.match(/^([A-Za-z0-9_-]+)\s*=\s*(.+)$/);
      if (!kv?.[1] || !kv[2]) continue;
      const name = kv[1];
      const val = kv[2].trim();
      const verMatch =
        val.match(/version\s*=\s*["']([^"']+)["']/) ?? val.match(/^["']([^"']+)["']$/);
      const spec = verMatch?.[1] ?? val;
      out.push({
        package_name: name,
        ecosystem: "cargo",
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section,
        source_manifest: "Cargo.toml",
      });
    }
  }
  return out;
}

/** Extract name/version pairs from `[[package]]` blocks (Cargo.lock, poetry.lock). */
function parseTomlLockPackageBlocks(
  content: string,
  ecosystem: ParsedDependency["ecosystem"],
  sourceManifest: ManifestKind,
  lowercaseName: boolean,
): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  for (const block of content.matchAll(/\[\[package\]\]([\s\S]*?)(?=\[\[package\]\]|$)/g)) {
    const body = block[1] ?? "";
    const name = body.match(/^\s*name\s*=\s*["']([^"']+)["']/m)?.[1]?.trim();
    const version = body.match(/^\s*version\s*=\s*["']([^"']+)["']/m)?.[1]?.trim();
    if (!name || !version) continue;
    out.push({
      package_name: lowercaseName ? name.toLowerCase() : name,
      ecosystem,
      spec: version,
      normalized_version: version,
      section: "package",
      source_manifest: sourceManifest,
    });
  }
  return out;
}

/** Parse Cargo.lock `[[package]]` name/version blocks via TOML-lite regex. */
export function parseCargoLockManifest(content: string): ParsedDependency[] {
  return parseTomlLockPackageBlocks(content, "cargo", "Cargo.lock", false);
}

/** Parse Go go.mod directives. */
export function parseGoModManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  const goVer = content.match(/^\s*go\s+(\d+\.\d+(?:\.\d+)?)/m);
  if (goVer?.[1]) {
    out.push({
      package_name: "go",
      ecosystem: "golang",
      spec: goVer[1],
      normalized_version: goVer[1],
      section: "toolchain",
      source_manifest: "go.mod",
    });
  }
  const singleRe = /^\s*require\s+([^\s()]+)\s+([^\s/]+)/gm;
  for (const m of content.matchAll(singleRe)) {
    if (!m[1] || !m[2]) continue;
    out.push({
      package_name: m[1],
      ecosystem: "golang",
      spec: m[2],
      normalized_version: extractVersionFromSpec(m[2]),
      section: "require",
      source_manifest: "go.mod",
    });
  }
  const blockRe = /require\s*\(([\s\S]*?)\)/g;
  for (const block of content.matchAll(blockRe)) {
    for (const line of (block[1] ?? "").split("\n")) {
      const clean = line.split("//")[0]?.trim() ?? "";
      const m = clean.match(/^([^\s]+)\s+([^\s]+)$/);
      if (!m?.[1] || !m[2]) continue;
      out.push({
        package_name: m[1],
        ecosystem: "golang",
        spec: m[2],
        normalized_version: extractVersionFromSpec(m[2]),
        section: "require",
        source_manifest: "go.mod",
      });
    }
  }
  return out;
}

/**
 * Parse go.sum `module vX.Y.Z h1:...` lines into exact versions.
 * `/go.mod`-suffixed hash lines dedupe against the plain line for the
 * same module+version; a module with only a `/go.mod` line is kept once.
 */
export function parseGoSumManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  for (const m of content.matchAll(/^(\S+)\s+(v[^\s/]+)(?:\/go\.mod)?\s+h1:\S+/gm)) {
    if (!m[1] || !m[2]) continue;
    const key = `${m[1]}@${m[2]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      package_name: m[1],
      ecosystem: "golang",
      spec: m[2],
      normalized_version: m[2].replace(/^v/i, ""),
      section: "require",
      source_manifest: "go.sum",
    });
  }
  return out;
}

/** Parse pip requirements.txt lines; `-r` includes and VCS/URL references are skipped, not followed. */
export function parseRequirementsTxtManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  // Join backslash-continued lines (e.g. pinned --hash entries) before parsing.
  const joined = content.replace(/\\\r?\n/g, " ");
  for (const rawLine of joined.split("\n")) {
    const withoutComment = rawLine.replace(/\s+#.*$/, "").trim();
    if (!withoutComment || withoutComment.startsWith("#")) continue;
    // Option lines (-r/-c/--index-url/-e/--hash/...): includes are ignored, never followed.
    if (withoutComment.startsWith("-")) continue;
    if (/^(https?|git\+|git|hg\+|svn\+|bzr\+)/i.test(withoutComment)) continue;
    if (/^[A-Za-z0-9_.-]+(\[[^\]]*\])?\s*@/.test(withoutComment)) continue; // direct reference `name @ url`
    // Strip environment marker (`; python_version < "3.12"`) and trailing `--hash=...` options.
    const line =
      withoutComment
        .split(";")[0]
        ?.replace(/\s+--[^\s]*.*$/, "")
        .trim() ?? "";
    const m = line.match(/^([A-Za-z0-9_.-]+)(?:\[[^\]]*\])?\s*(.*)$/);
    if (!m?.[1]) continue;
    const spec = (m[2] ?? "").trim() || "*";
    out.push({
      package_name: m[1].toLowerCase(),
      ecosystem: "pypi",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section: "dependencies",
      source_manifest: "requirements.txt",
    });
  }
  return out;
}

/** Parse Pipfile [packages]/[dev-packages] via a basic TOML line scan (no TOML lib). */
export function parsePipfileManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  let section: string | null = null;
  for (const rawLine of content.split("\n")) {
    const line = rawLine.split("#")[0]?.trim() ?? "";
    if (!line) continue;
    const header = line.match(/^\[+\s*([^\]]+?)\s*\]+$/);
    if (header?.[1]) {
      section = header[1].trim();
      continue;
    }
    if (section !== "packages" && section !== "dev-packages") continue;
    const kv = line.match(/^"?([A-Za-z0-9_.-]+)"?\s*=\s*(.+)$/);
    if (!kv?.[1] || !kv[2]) continue;
    const val = kv[2].trim();
    const quoted = val.match(/^["']([^"']+)["']$/);
    const versionInTable = val.match(/version\s*=\s*["']([^"']+)["']/);
    const spec = quoted?.[1] ?? versionInTable?.[1] ?? "*";
    out.push({
      package_name: kv[1].toLowerCase(),
      ecosystem: "pypi",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section,
      source_manifest: "Pipfile",
    });
  }
  return out;
}

/** Parse Pipfile.lock (JSON) default/develop entries, with a regex fallback for malformed JSON. */
export function parsePipfileLockManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  try {
    const lock = JSON.parse(content) as Record<string, unknown>;
    for (const section of ["default", "develop"]) {
      const entries = lock[section];
      if (!entries || typeof entries !== "object" || Array.isArray(entries)) continue;
      for (const [name, entry] of Object.entries(entries as Record<string, unknown>)) {
        const version =
          typeof entry === "string"
            ? entry
            : entry && typeof entry === "object" && !Array.isArray(entry)
              ? (entry as Record<string, unknown>)["version"]
              : undefined;
        const spec = typeof version === "string" && version ? version : "*";
        out.push({
          package_name: name.toLowerCase(),
          ecosystem: "pypi",
          spec,
          normalized_version: extractVersionFromSpec(spec),
          section,
          source_manifest: "Pipfile.lock",
        });
      }
    }
    return out;
  } catch {
    // Fall through to the regex scan below.
  }
  for (const m of content.matchAll(/"([A-Za-z0-9_.-]+)"\s*:\s*\{\s*"version"\s*:\s*"([^"]+)"/g)) {
    if (!m[1] || !m[2]) continue;
    out.push({
      package_name: m[1].toLowerCase(),
      ecosystem: "pypi",
      spec: m[2],
      normalized_version: extractVersionFromSpec(m[2]),
      section: "default",
      source_manifest: "Pipfile.lock",
    });
  }
  return out;
}

/** Parse poetry.lock `[[package]]` name/version blocks via TOML-lite regex. */
export function parsePoetryLockManifest(content: string): ParsedDependency[] {
  return parseTomlLockPackageBlocks(content, "pypi", "poetry.lock", true);
}

/** Parse Ruby Gemfile `gem "name", "~> x.y"` lines. Dynamic Ruby (eval, variables, ENV) is not evaluated. */
export function parseGemfileManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  for (const rawLine of content.split("\n")) {
    const line = rawLine.replace(/\s+#.*$/, "").trim();
    const m = line.match(/^gem\s+["']([^"']+)["']\s*(?:,\s*(.*))?$/);
    if (!m?.[1]) continue;
    const constraints = [...(m[2] ?? "").matchAll(/["']([^"']+)["']/g)]
      .map((q) => q[1]?.trim() ?? "")
      .filter((q) => /^(~>|>=|<=|!=|>|<|=)?\s*\d/.test(q));
    const spec = constraints.join(", ") || "*";
    out.push({
      package_name: m[1],
      ecosystem: "ruby",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section: "dependencies",
      source_manifest: "Gemfile",
    });
  }
  return out;
}

/**
 * Parse Gemfile.lock (Bundler) specs: `    name (version)` lines (exactly
 * four-space indented) under `specs:` in GEM/PATH/GIT sections. Six-space
 * sub-dependency lines, PLATFORMS, and DEPENDENCIES sections are excluded.
 */
export function parseGemfileLockManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  let section: string | null = null;
  let inSpecs = false;
  for (const rawLine of content.split("\n")) {
    const trimmed = rawLine.trim();
    if (/^\S/.test(rawLine) && /^[A-Z][A-Z ]*$/.test(trimmed)) {
      section = trimmed;
      inSpecs = false;
      continue;
    }
    if (section !== "GEM" && section !== "PATH" && section !== "GIT") continue;
    if (trimmed === "specs:") {
      inSpecs = true;
      continue;
    }
    if (!inSpecs) continue;
    if (!/^ {4}\S/.test(rawLine)) continue;
    const m = rawLine.match(/^ {4}([^\s(]+)\s*\(([^)]+)\)/);
    if (!m?.[1] || !m[2]) continue;
    const version = m[2].trim();
    out.push({
      package_name: m[1],
      ecosystem: "ruby",
      spec: version,
      normalized_version: extractVersionFromSpec(version),
      section: section.toLowerCase(),
      source_manifest: "Gemfile.lock",
    });
  }
  return out;
}

/**
 * Parse pnpm-workspace.yaml `catalog:` / `catalogs:` version maps (block or
 * inline flow style) into npm dependencies. The `packages:` workspace globs
 * and `onlyBuiltDependencies` (and every other top-level key) are ignored;
 * a workspace file without catalog entries yields [] gracefully.
 */
export function parsePnpmWorkspaceManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  const unquote = (value: string): string => value.trim().replace(/^["']|["']$/g, "");
  const pushEntry = (rawName: string, rawSpec: string, section: string): void => {
    const name = unquote(rawName);
    const spec = unquote(rawSpec.split(/\s+/)[0] ?? "");
    if (!name || !spec) return;
    out.push({
      package_name: name,
      ecosystem: "npm",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section,
      source_manifest: "pnpm-workspace.yaml",
    });
  };
  const parseKeyValue = (line: string): { name: string; spec: string } | null => {
    const m = line.trim().match(/^(?:"([^"]+)"|'([^']+)'|([^:\s]+))\s*:\s*(.*)$/);
    if (!m) return null;
    return { name: m[1] ?? m[2] ?? m[3] ?? "", spec: (m[4] ?? "").trim() };
  };
  const parseFlowMap = (inner: string, section: string): void => {
    for (const part of inner.split(",")) {
      const kv = parseKeyValue(part);
      if (kv) pushEntry(kv.name, kv.spec, section);
    }
  };

  let section: string | null = null;
  let sectionIndent = 0;
  let inCatalogs = false;
  let skipDeeperThan: number | null = null;
  for (const rawLine of content.split("\n")) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    if (/^\S/.test(rawLine)) {
      section = null;
      inCatalogs = false;
      skipDeeperThan = null;
      const top = trimmed.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
      const key = top?.[1] ?? "";
      const rest = (top?.[2] ?? "").trim();
      if (key === "catalog") {
        if (rest.startsWith("{")) parseFlowMap(rest.replace(/^\{|\}$/g, ""), "catalog");
        else {
          section = "catalog";
          sectionIndent = 0;
        }
      } else if (key === "catalogs") {
        inCatalogs = true;
      }
      continue;
    }
    const indent = rawLine.match(/^\s*/)?.[0].length ?? 0;
    if (skipDeeperThan !== null && indent > skipDeeperThan) continue;
    skipDeeperThan = null;
    if (inCatalogs && indent === 2) {
      const kv = parseKeyValue(trimmed);
      if (!kv?.name) continue;
      const name = `catalogs.${unquote(kv.name)}`;
      if (kv.spec.startsWith("{")) {
        parseFlowMap(kv.spec.replace(/^\{|\}$/g, ""), name);
        section = name;
      } else if (!kv.spec) {
        section = name;
      } else {
        section = null;
      }
      sectionIndent = 2;
      continue;
    }
    if (!section || indent <= sectionIndent) continue;
    const kv = parseKeyValue(trimmed);
    if (!kv?.name) continue;
    if (!kv.spec) {
      skipDeeperThan = indent;
      continue;
    }
    pushEntry(kv.name, kv.spec, section);
  }
  return out;
}

/** Parse Maven pom.xml <dependencies> via XML-lite regex (no XML lib); build-plugin deps excluded. */
export function parsePomXmlManifest(content: string): ParsedDependency[] {
  const out: ParsedDependency[] = [];
  const properties = new Map<string, string>();
  const propsBlock = content.match(/<(?:\w+:)?properties>([\s\S]*?)<\/(?:\w+:)?properties>/);
  if (propsBlock?.[1]) {
    for (const m of propsBlock[1].matchAll(/<([A-Za-z0-9_.-]+)>([^<]+)<\/\1>/g)) {
      if (m[1] && m[2]) properties.set(m[1], m[2].trim());
    }
  }
  // Strip <build> so plugin <dependencies> are not reported as project dependencies.
  const withoutBuild = content.replace(/<(?:\w+:)?build>[\s\S]*?<\/(?:\w+:)?build>/g, "");
  for (const block of withoutBuild.matchAll(
    /<(?:\w+:)?dependency>([\s\S]*?)<\/(?:\w+:)?dependency>/g,
  )) {
    const body = block[1] ?? "";
    const tag = (name: string): string | undefined =>
      body.match(new RegExp(`<(?:\\w+:)?${name}>([^<]+)<\\/(?:\\w+:)?${name}>`))?.[1]?.trim();
    const groupId = tag("groupId");
    const artifactId = tag("artifactId");
    if (!groupId || !artifactId) continue;
    const rawSpec = tag("version") ?? "*";
    const propMatch = rawSpec.match(/^\$\{([^}]+)\}$/);
    const spec =
      propMatch?.[1] && properties.has(propMatch[1])
        ? (properties.get(propMatch[1]) as string)
        : rawSpec;
    out.push({
      package_name: `${groupId}:${artifactId}`,
      ecosystem: "maven",
      spec,
      normalized_version: spec.includes("${") ? null : extractVersionFromSpec(spec),
      section: "dependencies",
      source_manifest: "pom.xml",
    });
  }
  return out;
}

/** Detect manifest kind from filename or content heuristics. */
export function detectManifestKind(input: ManifestInput): ManifestKind {
  if (input.kind) return input.kind;
  const fname = (input.filename ?? "").toLowerCase();
  if (fname.endsWith("gemfile.lock")) return "Gemfile.lock";
  if (fname.endsWith("pnpm-workspace.yaml") || fname.endsWith("pnpm-workspace.yml")) {
    return "pnpm-workspace.yaml";
  }
  if (fname.endsWith("package-lock.json")) return "package-lock.json";
  if (fname.endsWith("package.json")) return "package.json";
  if (fname.endsWith("pyproject.toml")) return "pyproject.toml";
  if (fname.endsWith("poetry.lock")) return "poetry.lock";
  if (fname.endsWith("cargo.lock")) return "Cargo.lock";
  if (fname.endsWith("cargo.toml")) return "Cargo.toml";
  if (fname.endsWith("go.sum")) return "go.sum";
  if (fname.endsWith("go.mod")) return "go.mod";
  if (fname.endsWith("yarn.lock")) return "yarn.lock";
  if (/(^|\/)requirements[^/]*\.txt$/.test(fname)) return "requirements.txt";
  if (fname.endsWith("pipfile.lock")) return "Pipfile.lock";
  if (fname.endsWith("pipfile")) return "Pipfile";
  if (fname.endsWith("gemfile")) return "Gemfile";
  if (fname.endsWith("pom.xml")) return "pom.xml";
  const content = (input.content ?? "").trim();
  if (
    content.startsWith("{") &&
    /"_meta"\s*:/.test(content) &&
    /"(default|develop)"\s*:/.test(content)
  ) {
    return "Pipfile.lock";
  }
  if (
    content.startsWith("{") &&
    /"lockfileVersion"\s*:/.test(content) &&
    /"packages"\s*:/.test(content)
  ) {
    return "package-lock.json";
  }
  if (content.startsWith("{")) return "package.json";
  if (
    /^(?:GEM|PATH|GIT)\s*\n\s+remote\s*:/m.test(content) ||
    /^\s+specs\s*:\s*\n {4}\S[^\n]*\(/m.test(content)
  ) {
    return "Gemfile.lock";
  }
  if (
    /^catalogs?\s*:/m.test(content) ||
    (/^packages\s*:/m.test(content) &&
      (/^\s+-\s*\S/m.test(content) || /^onlyBuiltDependencies\s*:/m.test(content)))
  ) {
    return "pnpm-workspace.yaml";
  }
  // poetry.lock and Cargo.lock both use [[package]]; Poetry signals win first.
  if (
    /\[\[package\]\]/.test(content) &&
    (/automatically generated by Poetry/i.test(content) ||
      /^\s*lock-version\s*=/m.test(content) ||
      /^\s*(?:description|optional|python-versions|category|groups)\s*=/m.test(content))
  ) {
    return "poetry.lock";
  }
  if (/\[\[package\]\]/.test(content)) return "Cargo.lock";
  if (
    isYarnBerryLockContent(content) ||
    /^# yarn lockfile v/m.test(content) ||
    /^\S[^\n]*:\s*\n\s+version\s+["']/m.test(content)
  ) {
    return "yarn.lock";
  }
  if (/<(?:\w+:)?project[\s>]/.test(content) || /<(?:\w+:)?artifactId>/.test(content)) {
    return "pom.xml";
  }
  if (/\[tool\.poetry|requires-python|\[project\]/.test(content)) return "pyproject.toml";
  if (/\[package\]|\[dependencies\]/.test(content)) return "Cargo.toml";
  if (/^module\s+/m.test(content)) return "go.mod";
  if (/^\[packages\]|^\[dev-packages\]/m.test(content)) return "Pipfile";
  if (
    /^\s*gem\s+["']/m.test(content) ||
    /^\s*source\s+["']https:\/\/rubygems\.org/m.test(content)
  ) {
    return "Gemfile";
  }
  const reqLines = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
  if (
    reqLines.length > 0 &&
    reqLines.every(
      (l) =>
        l.startsWith("-") ||
        /^(https?|git\+|hg\+|svn\+)/i.test(l) ||
        /^[A-Za-z0-9_.-]+(?:\[[^\]]*\])?\s*(?:(?:===?|>=|<=|~=|!=|>|<)\s*\S.*|@\s*\S+)?\s*(?:;.*)?$/.test(
          l,
        ),
    )
  ) {
    return "requirements.txt";
  }
  // go.sum heuristic last: only when every line is `module vX.Y.Z[/go.mod] h1:...`.
  const goSumLines = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (
    goSumLines.length > 0 &&
    goSumLines.every((l) => /^\S+\s+v[^\s/]+(?:\/go\.mod)?\s+h1:\S+$/.test(l))
  ) {
    return "go.sum";
  }
  return "manual";
}

function parseManifestInput(input: ManifestInput): {
  kind: ManifestKind;
  deps: ParsedDependency[];
} {
  const kind = detectManifestKind(input);
  if (input.dependencies && Object.keys(input.dependencies).length > 0) {
    const eco = input.ecosystem ?? "unknown";
    return {
      kind,
      deps: Object.entries(input.dependencies).map(([name, spec]) => ({
        package_name: name,
        ecosystem: eco,
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section: "dependencies",
        source_manifest: kind,
      })),
    };
  }
  const content = input.content ?? "";
  switch (kind) {
    case "package.json":
      return { kind, deps: parsePackageJsonManifest(content) };
    case "pyproject.toml":
      return { kind, deps: parsePyprojectTomlManifest(content) };
    case "requirements.txt":
      return { kind, deps: parseRequirementsTxtManifest(content) };
    case "Pipfile":
      return { kind, deps: parsePipfileManifest(content) };
    case "Pipfile.lock":
      return { kind, deps: parsePipfileLockManifest(content) };
    case "Cargo.toml":
      return { kind, deps: parseCargoTomlManifest(content) };
    case "go.mod":
      return { kind, deps: parseGoModManifest(content) };
    case "Gemfile":
      return { kind, deps: parseGemfileManifest(content) };
    case "Gemfile.lock":
      return { kind, deps: parseGemfileLockManifest(content) };
    case "pnpm-workspace.yaml":
      return { kind, deps: parsePnpmWorkspaceManifest(content) };
    case "pom.xml":
      return { kind, deps: parsePomXmlManifest(content) };
    case "package-lock.json":
      return { kind, deps: parsePackageLockManifest(content) };
    case "yarn.lock":
      return { kind, deps: parseYarnLockManifest(content) };
    case "Cargo.lock":
      return { kind, deps: parseCargoLockManifest(content) };
    case "go.sum":
      return { kind, deps: parseGoSumManifest(content) };
    case "poetry.lock":
      return { kind, deps: parsePoetryLockManifest(content) };
    default:
      return { kind: "manual", deps: [] };
  }
}

/** Strip any `@version` suffix (and qualifiers) from a PURL, keeping scoped/npm `@scope/name` intact. */
function stripPurlVersion(purl: string): string {
  const clean = purl.split(/[?#]/)[0] ?? purl;
  const at = clean.lastIndexOf("@");
  const slash = clean.lastIndexOf("/");
  return at > slash ? clean.slice(0, at) : clean;
}

/** Extract decoded type/body from a catalog PURL, or null when absent/malformed. */
function catalogPurlParts(purl: string | null): { type: string; body: string } | null {
  if (!purl) return null;
  const m = purl.match(/^pkg:([^/]+)\/(.+)$/i);
  if (!m?.[1] || !m[2]) return null;
  const rawBody = stripPurlVersion(m[2]);
  let body = rawBody;
  try {
    body = decodeURIComponent(rawBody);
  } catch {
    body = rawBody;
  }
  return { type: m[1].toLowerCase(), body };
}

/**
 * Build the declared package's own PURL. Known ecosystems use their native
 * type with the declared name (never the canonical record's package name);
 * ruby/maven/unknown fall back to the catalog PURL when the declared name
 * matches the catalog package identity, else construct analogously (for
 * unknown, using the catalog PURL's type).
 */
function buildPackagePurl(dep: ParsedDependency, catalogPurl: string | null): string | null {
  const declared = dep.package_name.trim();
  if (!declared) return catalogPurl;
  const version = dep.normalized_version ? `@${dep.normalized_version}` : "";
  const catalog = catalogPurlParts(catalogPurl);
  const matchesCatalog = (candidate: string): boolean =>
    Boolean(catalog && catalog.body.toLowerCase() === candidate.toLowerCase());
  const catalogPurlWithVersion = (): string =>
    dep.normalized_version && catalogPurl
      ? `${stripPurlVersion(catalogPurl)}${version}`
      : (catalogPurl ?? "");
  switch (dep.ecosystem) {
    case "npm":
      return `pkg:npm/${declared}${version}`;
    case "pypi":
      return `pkg:pypi/${declared.toLowerCase()}${version}`;
    case "cargo":
      return `pkg:cargo/${declared}${version}`;
    case "golang":
      return `pkg:golang/${declared}${version}`;
    case "ruby":
      return matchesCatalog(declared) && catalogPurl
        ? catalogPurlWithVersion()
        : `pkg:gem/${declared}${version}`;
    case "maven": {
      const mavenName = declared.replace(":", "/");
      return matchesCatalog(mavenName) && catalogPurl
        ? catalogPurlWithVersion()
        : `pkg:maven/${mavenName}${version}`;
    }
    default: {
      if (!catalog || !catalogPurl) return null;
      const candidate = catalog.type === "maven" ? declared.replace(":", "/") : declared;
      return matchesCatalog(candidate)
        ? catalogPurlWithVersion()
        : `pkg:${catalog.type}/${candidate}${version}`;
    }
  }
}

/**
 * Dedup identity is the declared package (`ecosystem:name`), not the canonical
 * resource: aliased packages (react + react-dom) stay distinct. Unknown-
 * ecosystem structured maps carry no ecosystem signal, so they merge with the
 * same name under any known ecosystem (and vice versa) via `keyByName`.
 */
function findExistingPackageKey<T>(
  byPackage: Map<string, T>,
  keyByName: Map<string, string>,
  ecosystem: ParsedDependency["ecosystem"],
  nameLower: string,
): string | undefined {
  const ownKey = `${ecosystem}:${nameLower}`;
  if (byPackage.has(ownKey)) return ownKey;
  if (ecosystem === "unknown") return keyByName.get(nameLower);
  const unknownKey = `unknown:${nameLower}`;
  return byPackage.has(unknownKey) ? unknownKey : undefined;
}

function buildPackageLookup(records: CatalogRecord[]): Map<string, CatalogRecord> {
  const map = new Map<string, CatalogRecord>();
  const byId = new Map(records.map((r) => [r.id, r]));

  for (const r of records) {
    const slug = (r.id.split(":")[1] ?? r.id).toLowerCase();
    map.set(r.id.toLowerCase(), r);
    map.set(slug, r);
    if (r.external_ids?.purl) {
      const body = r.external_ids.purl.replace(/^pkg:[^/]+\//i, "").split("@")[0] ?? "";
      try {
        map.set(decodeURIComponent(body).toLowerCase(), r);
      } catch {
        map.set(body.toLowerCase(), r);
      }
    }
    for (const alias of r.aliases ?? []) {
      const clean = alias.trim().toLowerCase();
      if (clean && !map.has(clean)) map.set(clean, r);
    }
  }
  for (const [pkgName, canonicalId] of Object.entries(WELL_KNOWN_PACKAGE_ALIASES)) {
    const rec = byId.get(canonicalId);
    if (rec) map.set(pkgName.toLowerCase(), rec);
  }
  return map;
}

/** Audit one or more project manifests against verified ToolChain catalog records and playbooks. */
export function auditProjectManifests(
  records: CatalogRecord[],
  playbooks: PlaybookRecord[],
  inputs: ManifestInput[],
): ProjectAuditReport {
  const lookup = buildPackageLookup(records);
  const manifestsParsed: { kind: ManifestKind; dependency_count: number }[] = [];
  const allDeps: ParsedDependency[] = [];

  for (const input of inputs) {
    const parsed = parseManifestInput(input);
    manifestsParsed.push({ kind: parsed.kind, dependency_count: parsed.deps.length });
    allDeps.push(...parsed.deps);
  }

  type UnresolvedPackage = { package_name: string; spec: string; ecosystem: string };
  const resolvedByPackage = new Map<string, ResolvedDependencyAudit>();
  const resolvedKeyByName = new Map<string, string>();
  const unresolvedByPackage = new Map<string, UnresolvedPackage>();
  const unresolvedKeyByName = new Map<string, string>();
  const installedVersions: Record<string, string> = {};

  for (const dep of allDeps) {
    const nameLower = dep.package_name.trim().toLowerCase();
    const rec = lookup.get(nameLower);
    if (!rec) {
      if (
        !findExistingPackageKey(unresolvedByPackage, unresolvedKeyByName, dep.ecosystem, nameLower)
      ) {
        const ownKey = `${dep.ecosystem}:${nameLower}`;
        unresolvedByPackage.set(ownKey, {
          package_name: dep.package_name,
          spec: dep.spec,
          ecosystem: dep.ecosystem,
        });
        if (!unresolvedKeyByName.has(nameLower)) unresolvedKeyByName.set(nameLower, ownKey);
      }
      continue;
    }
    const ownKey = `${dep.ecosystem}:${nameLower}`;
    const existingKey = findExistingPackageKey(
      resolvedByPackage,
      resolvedKeyByName,
      dep.ecosystem,
      nameLower,
    );
    if (existingKey) {
      // A lockfile's exact version beats an earlier spec that yielded no
      // version (e.g. package.json "*"); otherwise first resolution wins.
      const existing = resolvedByPackage.get(existingKey);
      const lockfileBeatsEmpty =
        existing?.normalized_version == null &&
        dep.normalized_version != null &&
        LOCKFILE_KINDS.has(dep.source_manifest);
      if (!lockfileBeatsEmpty) continue;
      resolvedByPackage.delete(existingKey);
      if (resolvedKeyByName.get(nameLower) === existingKey) resolvedKeyByName.delete(nameLower);
    }
    const versionCheck = checkVersionStatus(rec, dep.normalized_version ?? undefined);
    if (dep.normalized_version) installedVersions[rec.id] = dep.normalized_version;
    const catalogPurl = rec.external_ids?.purl ?? null;
    resolvedByPackage.set(ownKey, {
      package_name: dep.package_name,
      ecosystem: dep.ecosystem,
      installed_spec: dep.spec,
      normalized_version: dep.normalized_version,
      source_manifest: dep.source_manifest,
      resource_id: rec.id,
      resource_name: rec.name,
      kind: rec.kind,
      license_spdx: rec.license?.spdx ?? null,
      purl: catalogPurl,
      package_purl: buildPackagePurl(dep, catalogPurl),
      osv_ecosystem: rec.security?.osv_ecosystem ?? null,
      version_check: versionCheck,
    });
    if (!resolvedKeyByName.has(nameLower)) resolvedKeyByName.set(nameLower, ownKey);
  }

  const unresolved = [...unresolvedByPackage.values()];
  const resolved = [...resolvedByPackage.values()].sort(
    (a, b) =>
      a.resource_id.localeCompare(b.resource_id) ||
      a.package_name.toLowerCase().localeCompare(b.package_name.toLowerCase()) ||
      a.ecosystem.localeCompare(b.ecosystem),
  );
  const resolvedIds = [...new Set(resolved.map((r) => r.resource_id))];
  const resolvedIdSet = new Set(resolvedIds);
  const byId = new Map(records.map((r) => [r.id, r]));

  const eolOrOutdated = resolved.filter(
    (r) =>
      r.version_check.installed_status === "eol" ||
      r.version_check.installed_status === "maintenance",
  );

  // License alerts stay per canonical resource (identical alerts per aliased
  // package would only duplicate); each resolved entry still carries its own
  // license_spdx via the linked resource.
  const licenseAlerts: LicenseAlert[] = [];
  const alertedResourceIds = new Set<string>();
  for (const dep of resolved) {
    if (alertedResourceIds.has(dep.resource_id)) continue;
    const rec = byId.get(dep.resource_id);
    const spdx = dep.license_spdx ?? "";
    const upper = spdx.toUpperCase();
    if (spdx && COPYLEFT_OR_SOURCE_AVAILABLE.some((p) => upper.includes(p))) {
      alertedResourceIds.add(dep.resource_id);
      licenseAlerts.push({
        resource_id: dep.resource_id,
        resource_name: dep.resource_name,
        license_spdx: spdx,
        severity:
          upper.includes("AGPL") || upper.includes("GPL") || upper.includes("SSPL")
            ? "warning"
            : "info",
        detail: `${dep.resource_name} is licensed under ${spdx}; review source-available or copyleft terms.`,
        evidence_ids: rec?.license?.evidence_ids ?? [],
      });
    }
  }

  const stackConflicts = detectStackConflicts(records, resolvedIds, installedVersions);

  const recommendedPlaybooks = playbooks
    .map((pb) => ({
      slug: pb.slug,
      title: pb.title,
      domain: pb.domain,
      matched_resource_ids: pb.related_resource_ids.filter((rid) => resolvedIdSet.has(rid)),
    }))
    .filter((pb) => pb.matched_resource_ids.length > 0)
    .sort((a, b) => b.matched_resource_ids.length - a.matched_resource_ids.length);

  const components: CycloneDxComponent[] = resolved.map((dep) => {
    const purl = dep.package_purl ?? dep.purl;
    return {
      type:
        dep.kind === "framework" ? "framework" : dep.kind === "library" ? "library" : "application",
      name: dep.package_name,
      version: dep.normalized_version ?? dep.version_check.latest_stable ?? "unknown",
      ...(purl ? { purl } : {}),
      ...(dep.license_spdx ? { licenses: [{ license: { id: dep.license_spdx } }] } : {}),
    };
  });

  return {
    schema_version: "1.0.0",
    audited_at: new Date().toISOString().slice(0, 10),
    manifests_parsed: manifestsParsed,
    resolved_dependencies: resolved,
    unresolved_packages: unresolved,
    eol_or_outdated: eolOrOutdated,
    license_alerts: licenseAlerts,
    stack_conflicts: stackConflicts,
    recommended_playbooks: recommendedPlaybooks,
    cyclonedx_bom: {
      bomFormat: "CycloneDX",
      specVersion: "1.6",
      version: 1,
      components,
    },
    summary: {
      total_dependencies: allDeps.length,
      resolved_count: resolved.length,
      unresolved_count: unresolved.length,
      eol_count: resolved.filter((r) => r.version_check.installed_status === "eol").length,
      maintenance_count: resolved.filter((r) => r.version_check.installed_status === "maintenance")
        .length,
      conflict_count: stackConflicts.length,
      license_alert_count: licenseAlerts.length,
      playbook_count: recommendedPlaybooks.length,
    },
  };
}

/** Render a concise, evidence-linked Markdown audit report. */
export function formatAuditMarkdown(report: ProjectAuditReport): string {
  const s = report.summary;
  const lines: string[] = [
    `# ToolChain Repository Manifest Audit (${report.audited_at})`,
    "",
    `- **Manifests parsed:** ${report.manifests_parsed.map((m) => `${m.kind} (${m.dependency_count})`).join(", ") || "none"}`,
    `- **Catalog matches:** ${s.resolved_count} resolved, ${s.unresolved_count} outside catalog`,
    `- **Version risk:** ${s.eol_count} EOL, ${s.maintenance_count} maintenance`,
    `- **Stack conflicts:** ${s.conflict_count} | **License alerts:** ${s.license_alert_count} | **Matching playbooks:** ${s.playbook_count}`,
    "",
  ];

  if (report.resolved_dependencies.length > 0) {
    lines.push(
      "## Resolved Dependencies",
      "",
      "| Package | Canonical ID | Installed | Latest | Status | License |",
      "| :--- | :--- | :--- | :--- | :--- | :--- |",
    );
    for (const d of report.resolved_dependencies) {
      lines.push(
        `| \`${d.package_name}\` | \`${d.resource_id}\` | \`${d.installed_spec}\` | \`${d.version_check.latest_stable ?? "unknown"}\` | \`${d.version_check.installed_status}\` | ${d.license_spdx ?? "unknown"} |`,
      );
    }
    lines.push("");
  }

  if (report.eol_or_outdated.length > 0) {
    lines.push("## EOL & Maintenance Advisories", "");
    for (const d of report.eol_or_outdated) {
      lines.push(
        `- **${d.resource_name}** (\`${d.installed_spec}\` -> \`${d.version_check.installed_status}\`): ${d.version_check.advisory}${d.version_check.migration_url ? ` ([migration guide](${d.version_check.migration_url}))` : ""}`,
      );
    }
    lines.push("");
  }

  if (report.stack_conflicts.length > 0) {
    lines.push("## Stack Conflicts & Compatibility Checks", "");
    for (const c of report.stack_conflicts) {
      lines.push(`- **[${c.severity.toUpperCase()}] ${c.kind}:** ${c.detail}`);
    }
    lines.push("");
  }

  if (report.license_alerts.length > 0) {
    lines.push("## License & Copyleft Review", "");
    for (const l of report.license_alerts) {
      lines.push(`- **${l.resource_name}** (\`${l.license_spdx}\`): ${l.detail}`);
    }
    lines.push("");
  }

  if (report.recommended_playbooks.length > 0) {
    lines.push("## Recommended Engineering Playbooks", "");
    for (const p of report.recommended_playbooks) {
      lines.push(
        `- **${p.title}** (\`${p.slug}\`, ${p.domain}) — matched via ${p.matched_resource_ids.join(", ")}`,
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}
