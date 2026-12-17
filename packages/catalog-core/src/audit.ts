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
import { isCopyleftSpdx, isPermissiveSpdx } from "@toolchain-run/catalog-schema/license";
import type { CatalogRecord, PlaybookRecord } from "@toolchain-run/catalog-schema/types";
import {
  parseBunLockManifest,
  parseComposerManifest,
  parseCsprojManifest,
  parseDenoManifest,
  parseGradleManifest,
  parsePnpmLockManifest,
  parseUvLockManifest,
} from "./audit-parsers-extra.js";
import { findRemediationPath, parseLockfileGraph, type RemediationPath } from "./dep-graph.js";
import { maxAdvisorySeverity } from "./filter.js";
import type { LicensePolicy } from "./firewall.js";
import type { StackConflict } from "./impact.js";
import { detectStackConflicts } from "./impact.js";
import type { RepoPolicy } from "./policy.js";
import {
  buildCycloneDxBom,
  buildSpdxDocument,
  type CycloneDxBom,
  type SbomDirectness,
  type SbomRootComponentInput,
  type SpdxDocument,
} from "./sbom.js";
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
  | "pnpm-lock.yaml"
  | "uv.lock"
  | "bun.lock"
  | "deno.lock"
  | "build.gradle"
  | "composer.lock"
  | "csproj"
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
  advisories: {
    id: string;
    severity: string | null;
    fixed_in?: string | null;
    url?: string | null;
  }[];
  max_advisory_severity: string | null;
  version_check: VersionStatusReport;
  /** Whether the package is declared directly or only pulled in by a lockfile graph. */
  directness?: SbomDirectness;
};

export type AdvisoryFinding = {
  resource_id: string;
  resource_name: string;
  package_name: string;
  max_severity: string | null;
  advisories: { id: string; severity: string | null }[];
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

/** One pin from a StackLock (`toolchain.lock.json`) manifest. */
export type LockPin = {
  id: string;
  name?: string;
  kind?: string;
  pinned_version?: string | null;
  latest_stable?: string | null;
  license_spdx?: string | null;
  evidence_ids?: string[];
};

/**
 * A dependency checked against StackLock pins. `ParsedDependency` satisfies
 * this (name matching only); `ResolvedDependencyAudit` also carries
 * `resource_id`, which pins match by id first.
 */
export type LockComparableDependency = {
  package_name: string;
  normalized_version?: string | null;
  resource_id?: string;
  record_id?: string;
};

export type LockDriftFinding = {
  code: "lock-pin-missing" | "lock-version-mismatch" | "lock-unpinned" | "lock-invalid";
  severity: "error" | "warning";
  package_name: string;
  resource_id: string | null;
  detail: string;
};

/**
 * Optional audit inputs. `lockJson` is raw StackLock v2 (or v1) JSON text.
 * `licensePolicy` overrides `policy.license_policy`; with neither set, the
 * legacy copyleft/source-available alerts apply unchanged.
 */
export type AuditProjectManifestsOptions = {
  lockJson?: string;
  licensePolicy?: LicensePolicy;
  policy?: RepoPolicy;
  /** Injectable clock for deterministic audit/SBOM timestamps (tests). */
  now?: () => Date | string;
  /** Optional SBOM producer and root application metadata. */
  sbom?: {
    tool?: { name?: string | null; version?: string | null; vendor?: string | null };
    rootComponent?: SbomRootComponentInput | null;
  };
};

export type ProjectAuditReport = {
  schema_version: "1.0.0";
  audited_at: string;
  manifests_parsed: { kind: ManifestKind; dependency_count: number }[];
  resolved_dependencies: ResolvedDependencyAudit[];
  advisory_findings: AdvisoryFinding[];
  unresolved_packages: {
    package_name: string;
    spec: string;
    ecosystem: string;
    directness?: SbomDirectness;
  }[];
  eol_or_outdated: ResolvedDependencyAudit[];
  license_alerts: LicenseAlert[];
  lock_findings: LockDriftFinding[];
  stack_conflicts: StackConflict[];
  /** Shortest root->target transitive remediation paths from parsed lockfile graphs. */
  remediation_paths?: RemediationPath[];
  recommended_playbooks: {
    slug: string;
    title: string;
    domain: string;
    matched_resource_ids: string[];
  }[];
  /**
   * CRA-grade SBOM evidence: CycloneDX 1.6 with metadata, resolved and
   * unresolved components, dependency graph, and vulnerabilities; plus an
   * SPDX 2.3 JSON document. The legacy `cyclonedx_bom` field below is kept
   * unchanged for existing consumers.
   */
  sbom: {
    cyclonedx: CycloneDxBom;
    spdx: SpdxDocument;
  };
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
    advisory_count: number;
    playbook_count: number;
    lock_drift_count: number;
  };
};

const COPYLEFT_OR_SOURCE_AVAILABLE = ["AGPL", "GPL", "SSPL", "BSL", "FSL", "EUPL", "LGPL"];

/** Mirrors the firewall permissive set (tokenized on non-[A-Z0-9.-]). */
function isPermissiveSpdxAudit(spdx: string): boolean {
  return isPermissiveSpdx(spdx);
}

function isCopyleftSpdxAudit(spdx: string): boolean {
  return isCopyleftSpdx(spdx);
}

/** Lockfiles carry exact resolved versions, which beat range specs with no extracted version. */
const LOCKFILE_KINDS = new Set<ManifestKind>([
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lock",
  "deno.lock",
  "Cargo.lock",
  "go.sum",
  "poetry.lock",
  "uv.lock",
  "Pipfile.lock",
  "Gemfile.lock",
  "composer.lock",
]);

/** Hard cap on manifest content accepted by the parsers; oversized input is rejected (parsers return []). */
export const MAX_MANIFEST_CONTENT_LENGTH = 1_000_000;

/** Per-line scan bound: line-based parsers skip lines longer than this. */
const MAX_LINE_LENGTH = 16_384;

function isDigitChar(ch: string): boolean {
  const c = ch.charCodeAt(0);
  return c >= 48 && c <= 57;
}

function isAlphaNumChar(ch: string): boolean {
  const c = ch.charCodeAt(0);
  return (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
}

function isWordChar(ch: string): boolean {
  return isAlphaNumChar(ch) || ch === "_";
}

function isInlineWs(ch: string): boolean {
  return ch === " " || ch === "\t" || ch === "\r";
}

function isAnyWs(ch: string): boolean {
  return isInlineWs(ch) || ch === "\n" || ch === "\f" || ch === "\v";
}

function isPyNameChar(ch: string): boolean {
  return isAlphaNumChar(ch) || ch === "." || ch === "-" || ch === "_";
}

function isCargoNameChar(ch: string): boolean {
  return isAlphaNumChar(ch) || ch === "-" || ch === "_";
}

function skipInlineWs(s: string, i: number): number {
  while (i < s.length && isInlineWs(s.charAt(i))) i += 1;
  return i;
}

function skipAnyWs(s: string, i: number): number {
  while (i < s.length && isAnyWs(s.charAt(i))) i += 1;
  return i;
}

/** Read a quoted token at `i`; either quote may close (mirrors the old `["']([^"']+)["']` shapes). */
function readQuoted(s: string, i: number): { value: string; end: number } | null {
  const q = s.charAt(i);
  if (q !== '"' && q !== "'") return null;
  const dq = s.indexOf('"', i + 1);
  const sq = s.indexOf("'", i + 1);
  let end = -1;
  if (dq >= 0 && sq >= 0) end = Math.min(dq, sq);
  else end = Math.max(dq, sq);
  if (end < 0) return null;
  return { value: s.slice(i + 1, end), end: end + 1 };
}

/** All quoted token values in `s`, scanned linearly. */
function scanQuotedValues(s: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    const q = readQuoted(s, i);
    if (q) {
      out.push(q.value);
      i = q.end;
    } else {
      i += 1;
    }
  }
  return out;
}

/** Strip a trailing `#` comment preceded by whitespace (mirrors `/\s+#.*$/`). */
function stripHashComment(line: string): string {
  for (let i = 1; i < line.length; i += 1) {
    if (line.charAt(i) === "#" && isInlineWs(line.charAt(i - 1))) return line.slice(0, i);
  }
  return line;
}

/** Parse a `name = value` line by indexOf + per-char name validation (no backtracking). */
function parseEqualsLine(
  line: string,
  isNameChar: (ch: string) => boolean,
  allowQuotedName: boolean,
): { name: string; value: string } | null {
  const eq = line.indexOf("=");
  if (eq < 0) return null;
  let name = line.slice(0, eq).trim();
  if (
    allowQuotedName &&
    name.length >= 2 &&
    ((name.startsWith('"') && name.endsWith('"')) || (name.startsWith("'") && name.endsWith("'")))
  ) {
    name = name.slice(1, -1);
  }
  if (!name) return null;
  for (let i = 0; i < name.length; i += 1) {
    if (!isNameChar(name.charAt(i))) return null;
  }
  const value = line.slice(eq + 1).trim();
  if (!value) return null;
  return { name, value };
}

/** Split on runs of inline whitespace, linearly. */
function splitWhitespace(s: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    i = skipInlineWs(s, i);
    if (i >= s.length) break;
    const start = i;
    while (i < s.length && !isInlineWs(s.charAt(i))) i += 1;
    out.push(s.slice(start, i));
  }
  return out;
}

/** Invoke `onBody` for each `[header]` section whose header is in `names`; body runs to the next `\n[` or EOF. */
function forEachSectionBody(
  content: string,
  names: ReadonlySet<string>,
  onBody: (name: string, body: string) => void,
): void {
  let pos = 0;
  while (pos < content.length) {
    const open = content.indexOf("[", pos);
    if (open < 0) return;
    const close = content.indexOf("]", open + 1);
    if (close < 0) return;
    const header = content.slice(open + 1, close).trim();
    if (!names.has(header)) {
      pos = close + 1;
      continue;
    }
    const bodyStart = close + 1;
    const nextNl = content.indexOf("\n[", bodyStart);
    const bodyEnd = nextNl < 0 ? content.length : nextNl;
    onBody(header, content.slice(bodyStart, bodyEnd));
    if (nextNl < 0) return;
    pos = nextNl + 1;
  }
}

/** Find `<name>` or `<prefix:name>` at or after `from` via indexOf scans. */
function findTagOpen(
  s: string,
  local: string,
  from: number,
): { start: number; contentStart: number } | null {
  let pos = from;
  while (pos < s.length) {
    const lt = s.indexOf("<", pos);
    if (lt < 0) return null;
    if (s.startsWith(`<${local}>`, lt)) return { start: lt, contentStart: lt + local.length + 2 };
    let i = lt + 1;
    const wordStart = i;
    while (i < s.length && isWordChar(s.charAt(i))) i += 1;
    if (i > wordStart && s.charAt(i) === ":") {
      i += 1;
      if (s.startsWith(`${local}>`, i)) return { start: lt, contentStart: i + local.length + 1 };
    }
    pos = lt + 1;
  }
  return null;
}

/** Find `</name>` or `</prefix:name>` at or after `from` via indexOf scans. */
function findTagClose(
  s: string,
  local: string,
  from: number,
): { start: number; end: number } | null {
  let pos = from;
  while (pos < s.length) {
    const lt = s.indexOf("</", pos);
    if (lt < 0) return null;
    if (s.startsWith(`</${local}>`, lt)) return { start: lt, end: lt + local.length + 3 };
    let i = lt + 2;
    const wordStart = i;
    while (i < s.length && isWordChar(s.charAt(i))) i += 1;
    if (i > wordStart && s.charAt(i) === ":") {
      i += 1;
      if (s.startsWith(`${local}>`, i)) return { start: lt, end: i + local.length + 1 };
    }
    pos = lt + 1;
  }
  return null;
}

/** VCS/URL reference prefixes skipped by the requirements parser (input already lowercased+trimmed). */
const VCS_OR_URL_PREFIXES = [
  "https://",
  "http://",
  "git+",
  "git://",
  "git@",
  "hg+",
  "svn+",
  "bzr+",
];

function hasVcsOrUrlPrefix(lowerTrimmed: string): boolean {
  return VCS_OR_URL_PREFIXES.some((p) => lowerTrimmed.startsWith(p));
}

/** Strip a trailing ` --option...` tail (mirrors `/\s+--[^\s]*.*$/`). */
function stripTrailingLineOptions(s: string): string {
  for (let i = 1; i + 1 < s.length; i += 1) {
    if (s.charAt(i) === "-" && s.charAt(i + 1) === "-" && isInlineWs(s.charAt(i - 1))) {
      return s.slice(0, i).trim();
    }
  }
  return s.trim();
}

/** Manual equivalent of the requirements-line shape used by kind detection. Input is trimmed. */
function isRequirementsLine(line: string): boolean {
  let i = 0;
  while (i < line.length && isPyNameChar(line.charAt(i))) i += 1;
  if (i === 0) return false;
  if (line.charAt(i) === "[") {
    const close = line.indexOf("]", i + 1);
    if (close < 0) return false;
    i = close + 1;
  }
  i = skipInlineWs(line, i);
  if (i >= line.length) return true;
  const ch = line.charAt(i);
  if (ch === ";") return true;
  if (ch === "@") {
    i = skipInlineWs(line, i + 1);
    return i < line.length && !isAnyWs(line.charAt(i));
  }
  const ops = ["===", "==", ">=", "<=", "~=", "!=", ">", "<"];
  for (const op of ops) {
    if (line.startsWith(op, i)) {
      i = skipInlineWs(line, i + op.length);
      return i < line.length && !isAnyWs(line.charAt(i));
    }
  }
  return false;
}

/** Strip one pair of flow braces (mirrors `.replace(/^\{|\}$/g, "")`). */
function stripFlowBraces(s: string): string {
  let out = s;
  if (out.startsWith("{")) out = out.slice(1);
  if (out.endsWith("}")) out = out.slice(0, -1);
  return out;
}

/** Remove one leading and/or trailing quote char (mirrors `.replace(/^["']|["']$/g, "")`). */
function unquoteYamlValue(value: string): string {
  let out = value.trim();
  if (out.startsWith('"') || out.startsWith("'")) out = out.slice(1);
  if (out.endsWith('"') || out.endsWith("'")) out = out.slice(0, -1);
  return out;
}

/** Parse a YAML `key: value` line (bare, double- or single-quoted key) by manual scan. */
function parseYamlKeyValue(line: string): { name: string; spec: string } | null {
  const s = line.trim();
  if (!s) return null;
  const first = s.charAt(0);
  if (first === '"' || first === "'") {
    const q = readQuoted(s, 0);
    if (!q) return null;
    const i = skipInlineWs(s, q.end);
    if (s.charAt(i) !== ":") return null;
    return { name: q.value, spec: s.slice(i + 1).trim() };
  }
  let i = 0;
  while (i < s.length && s.charAt(i) !== ":" && !isInlineWs(s.charAt(i))) i += 1;
  if (i === 0) return null;
  const name = s.slice(0, i);
  i = skipInlineWs(s, i);
  if (s.charAt(i) !== ":") return null;
  return { name, spec: s.slice(i + 1).trim() };
}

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
  let start = -1;
  for (let i = 0; i < trimmed.length; i += 1) {
    if (isDigitChar(trimmed.charAt(i))) {
      start = i;
      break;
    }
  }
  if (start < 0) return null;
  let end = start;
  while (end < trimmed.length && isDigitChar(trimmed.charAt(end))) end += 1;
  for (let part = 0; part < 2; part += 1) {
    if (trimmed.charAt(end) !== "." || !isDigitChar(trimmed.charAt(end + 1))) break;
    end += 1;
    while (end < trimmed.length && isDigitChar(trimmed.charAt(end))) end += 1;
  }
  return trimmed.slice(start, end);
}

/** Parse npm package.json into normalized dependencies. */
export function parsePackageJsonManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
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
    const visit = (deps: Record<string, unknown>, depth: number): void => {
      if (depth > 100) return;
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
          visit(nested as Record<string, unknown>, depth + 1);
        }
      }
    };
    const deps = lock["dependencies"];
    if (deps && typeof deps === "object" && !Array.isArray(deps)) {
      visit(deps as Record<string, unknown>, 0);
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
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    if (line.length > MAX_LINE_LENGTH) continue;
    if (line.startsWith("__metadata")) {
      const j = skipInlineWs(line, "__metadata".length);
      if (line.charAt(j) === ":") return true;
    }
    if (line && !isAnyWs(line.charAt(0)) && line.indexOf(":") > 0) {
      const next = (lines[i + 1] ?? "").trim();
      if (next.startsWith("version:")) {
        const rest = next.slice("version:".length).trim();
        if (rest) return true;
      }
    }
  }
  return false;
}

/**
 * Parse Yarn Berry yarn.lock (YAML) entries (`"name@npm:range":` or
 * `name@npm:range:` + indented `version: x`) via a hand-rolled line scan.
 * `__metadata` is skipped, as are non-npm protocols (workspace/link/file/
 * portal/patch/virtual); entries with no protocol are accepted.
 */
export function parseYarnBerryLockManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  let currentName: string | null = null;
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  if (isYarnBerryLockContent(content)) return parseYarnBerryLockManifest(content);
  const out: ParsedDependency[] = [];
  let currentName: string | null = null;
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const line = rawLine.trim();
    if (!line.startsWith("requires-python")) continue;
    const i = skipInlineWs(line, "requires-python".length);
    if (line.charAt(i) !== "=") continue;
    const rest = line.slice(i + 1);
    const dq = rest.indexOf('"');
    const sq = rest.indexOf("'");
    const qi = dq < 0 ? sq : sq < 0 ? dq : Math.min(dq, sq);
    if (qi < 0) continue;
    const q = readQuoted(rest, qi);
    if (!q?.value) continue;
    out.push({
      package_name: "python",
      ecosystem: "pypi",
      spec: q.value,
      normalized_version: extractVersionFromSpec(q.value),
      section: "project",
      source_manifest: "pyproject.toml",
    });
    break;
  }

  // PEP 621 dependencies = [ "fastapi>=0.115", ... ] — located by linear indexOf scans.
  let pos = 0;
  while (pos < content.length) {
    const idx = content.indexOf("dependencies", pos);
    if (idx < 0) break;
    let b = idx - 1;
    while (b >= 0 && isInlineWs(content.charAt(b))) b -= 1;
    const boundaryOk = b < 0 || content.charAt(b) === "\n";
    let i = skipAnyWs(content, idx + "dependencies".length);
    if (boundaryOk && content.charAt(i) === "=") {
      i = skipAnyWs(content, i + 1);
      if (content.charAt(i) === "[") {
        // Quote-aware bracket match so extras like `requests[security]` do not end the array.
        let close = -1;
        let depth = 1;
        let quote = "";
        for (let k = i + 1; k < content.length; k += 1) {
          const ch = content.charAt(k);
          if (quote) {
            if (ch === quote) quote = "";
          } else if (ch === '"' || ch === "'") {
            quote = ch;
          } else if (ch === "[") {
            depth += 1;
          } else if (ch === "]") {
            depth -= 1;
            if (depth === 0) {
              close = k;
              break;
            }
          }
        }
        if (close < 0) break;
        const inner = content.slice(i + 1, close);
        for (const token of scanQuotedValues(inner)) {
          let j = 0;
          while (j < token.length && isPyNameChar(token.charAt(j))) j += 1;
          if (j === 0) continue;
          const name = token.slice(0, j);
          let specPart = token.slice(j);
          if (specPart.startsWith("[")) {
            const cb = specPart.indexOf("]");
            if (cb >= 0) specPart = specPart.slice(cb + 1);
          }
          const spec = specPart.trim() || "*";
          out.push({
            package_name: name.toLowerCase(),
            ecosystem: "pypi",
            spec,
            normalized_version: extractVersionFromSpec(spec),
            section: "dependencies",
            source_manifest: "pyproject.toml",
          });
        }
        pos = close + 1;
        continue;
      }
    }
    pos = idx + "dependencies".length;
  }

  // Poetry [tool.poetry.dependencies]
  forEachSectionBody(content, new Set(["tool.poetry.dependencies"]), (_name, body) => {
    for (const line of body.split("\n")) {
      if (line.length > MAX_LINE_LENGTH) continue;
      const clean = line.split("#")[0]?.trim() ?? "";
      const kv = parseEqualsLine(clean, isPyNameChar, false);
      if (!kv) continue;
      const rawVal = kv.value;
      const verMatch =
        rawVal.match(/version\s*=\s*["']([^"']+)["']/) ?? rawVal.match(/^["']([^"']+)["']$/);
      const spec = verMatch?.[1] ?? rawVal;
      out.push({
        package_name: kv.name.toLowerCase(),
        ecosystem: "pypi",
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section: "tool.poetry.dependencies",
        source_manifest: "pyproject.toml",
      });
    }
  });
  return out;
}

/** Parse Rust Cargo.toml dependencies without external TOML libs. */
export function parseCargoTomlManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const sectionNames = new Set([
    "dependencies",
    "dev-dependencies",
    "build-dependencies",
    "workspace.dependencies",
  ]);
  forEachSectionBody(content, sectionNames, (section, body) => {
    for (const line of body.split("\n")) {
      if (line.length > MAX_LINE_LENGTH) continue;
      const clean = line.split("#")[0]?.trim() ?? "";
      const kv = parseEqualsLine(clean, isCargoNameChar, false);
      if (!kv) continue;
      const name = kv.name;
      const val = kv.value;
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
  });
  return out;
}

/** First quoted `key = "value"` assignment in a TOML block body, scanned per line. */
function tomlQuotedAssignment(body: string, key: string): string | undefined {
  for (const line of body.split("\n")) {
    if (line.length > MAX_LINE_LENGTH) continue;
    const trimmed = line.trim();
    if (!trimmed.startsWith(key)) continue;
    let i = skipInlineWs(trimmed, key.length);
    if (trimmed.charAt(i) !== "=") continue;
    i = skipInlineWs(trimmed, i + 1);
    const q = readQuoted(trimmed, i);
    if (q?.value) return q.value.trim();
  }
  return undefined;
}

/** Extract name/version pairs from `[[package]]` blocks (Cargo.lock, poetry.lock). */
function parseTomlLockPackageBlocks(
  content: string,
  ecosystem: ParsedDependency["ecosystem"],
  sourceManifest: ManifestKind,
  lowercaseName: boolean,
): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const marker = "[[package]]";
  let pos = 0;
  while (pos < content.length) {
    const start = content.indexOf(marker, pos);
    if (start < 0) break;
    const bodyStart = start + marker.length;
    const next = content.indexOf(marker, bodyStart);
    const body = content.slice(bodyStart, next < 0 ? content.length : next);
    const name = tomlQuotedAssignment(body, "name");
    const version = tomlQuotedAssignment(body, "version");
    if (name && version) {
      out.push({
        package_name: lowercaseName ? name.toLowerCase() : name,
        ecosystem,
        spec: version,
        normalized_version: version,
        section: "package",
        source_manifest: sourceManifest,
      });
    }
    if (next < 0) break;
    pos = next;
  }
  return out;
}

/** Parse Cargo.lock `[[package]]` name/version blocks via TOML-lite regex. */
export function parseCargoLockManifest(content: string): ParsedDependency[] {
  return parseTomlLockPackageBlocks(content, "cargo", "Cargo.lock", false);
}

/** Parse Go go.mod directives. */
export function parseGoModManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const lines = content.split("\n");
  const isGoVersionToken = (token: string): boolean => {
    const parts = token.split(".");
    if (parts.length < 2 || parts.length > 3) return false;
    return parts.every((p) => p.length > 0 && [...p].every(isDigitChar));
  };
  for (const rawLine of lines) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const trimmed = rawLine.trim();
    if (!trimmed.startsWith("go") || !isInlineWs(trimmed.charAt(2))) continue;
    const token = splitWhitespace(trimmed.slice(2))[0] ?? "";
    if (!isGoVersionToken(token)) continue;
    out.push({
      package_name: "go",
      ecosystem: "golang",
      spec: token,
      normalized_version: token,
      section: "toolchain",
      source_manifest: "go.mod",
    });
    break;
  }
  const singles: ParsedDependency[] = [];
  const blocks: ParsedDependency[] = [];
  const blockPush = (segment: string): void => {
    const clean = segment.split("//")[0]?.trim() ?? "";
    const tokens = splitWhitespace(clean);
    if (tokens.length !== 2 || !tokens[0] || !tokens[1]) return;
    blocks.push({
      package_name: tokens[0],
      ecosystem: "golang",
      spec: tokens[1],
      normalized_version: extractVersionFromSpec(tokens[1]),
      section: "require",
      source_manifest: "go.mod",
    });
  };
  let inBlock = false;
  for (const rawLine of lines) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    if (inBlock) {
      const close = rawLine.indexOf(")");
      blockPush(close >= 0 ? rawLine.slice(0, close) : rawLine);
      if (close >= 0) inBlock = false;
      continue;
    }
    const trimmed = rawLine.trim();
    if (!trimmed.startsWith("require")) continue;
    const afterKw = skipInlineWs(trimmed, "require".length);
    if (afterKw === "require".length && trimmed.charAt(afterKw) !== "(") continue;
    if (trimmed.charAt(afterKw) === "(") {
      const segment = trimmed.slice(afterKw + 1);
      const close = segment.indexOf(")");
      blockPush(close >= 0 ? segment.slice(0, close) : segment);
      if (close < 0) inBlock = true;
      continue;
    }
    const tokens = splitWhitespace(trimmed.slice(afterKw));
    if (tokens.length < 2 || !tokens[0] || !tokens[1]) continue;
    if (tokens[0].includes("(") || tokens[0].includes(")")) continue;
    const spec = tokens[1].split("/")[0] ?? "";
    if (!spec) continue;
    singles.push({
      package_name: tokens[0],
      ecosystem: "golang",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section: "require",
      source_manifest: "go.mod",
    });
  }
  out.push(...singles, ...blocks);
  return out;
}

/**
 * Parse go.sum `module vX.Y.Z h1:...` lines into exact versions.
 * `/go.mod`-suffixed hash lines dedupe against the plain line for the
 * same module+version; a module with only a `/go.mod` line is kept once.
 */
export function parseGoSumManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const tokens = splitWhitespace(rawLine.trim());
    if (tokens.length < 3 || !tokens[0] || !tokens[1] || !tokens[2]) continue;
    if (!tokens[2].startsWith("h1:")) continue;
    if (tokens[1].charAt(0) !== "v") continue;
    let version = tokens[1];
    const slash = version.indexOf("/");
    if (slash >= 0) {
      if (version.slice(slash) !== "/go.mod") continue;
      version = version.slice(0, slash);
    }
    if (version.length < 2) continue;
    const key = `${tokens[0]}@${version}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      package_name: tokens[0],
      ecosystem: "golang",
      spec: version,
      normalized_version: version.slice(1),
      section: "require",
      source_manifest: "go.sum",
    });
  }
  return out;
}

/** Parse pip requirements.txt lines; `-r` includes and VCS/URL references are skipped, not followed. */
export function parseRequirementsTxtManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  // Join backslash-continued lines (e.g. pinned --hash entries) before parsing.
  const joined = content.replace(/\\\r?\n/g, " ");
  for (const rawLine of joined.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const withoutComment = stripHashComment(rawLine).trim();
    if (!withoutComment || withoutComment.startsWith("#")) continue;
    // Option lines (-r/-c/--index-url/-e/--hash/...): includes are ignored, never followed.
    if (withoutComment.startsWith("-")) continue;
    if (hasVcsOrUrlPrefix(withoutComment.toLowerCase())) continue;
    // Direct reference `name @ url`: name chars + optional extras + optional ws + `@`.
    {
      let di = 0;
      while (di < withoutComment.length && isPyNameChar(withoutComment.charAt(di))) di += 1;
      let dj = di;
      if (withoutComment.charAt(dj) === "[") {
        const close = withoutComment.indexOf("]", dj + 1);
        if (close >= 0) dj = close + 1;
      }
      if (di > 0 && withoutComment.charAt(skipInlineWs(withoutComment, dj)) === "@") continue;
    }
    // Strip environment marker (`; python_version < "3.12"`) and trailing `--hash=...` options.
    const line = stripTrailingLineOptions(withoutComment.split(";")[0] ?? "");
    let ni = 0;
    while (ni < line.length && isPyNameChar(line.charAt(ni))) ni += 1;
    if (ni === 0) continue;
    const pkgName = line.slice(0, ni);
    let rest = line.slice(ni);
    if (rest.startsWith("[")) {
      const close = rest.indexOf("]");
      if (close >= 0) rest = rest.slice(close + 1);
    }
    const spec = rest.trim() || "*";
    out.push({
      package_name: pkgName.toLowerCase(),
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  let section: string | null = null;
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const line = rawLine.split("#")[0]?.trim() ?? "";
    if (!line) continue;
    if (line.startsWith("[") && line.endsWith("]")) {
      let hs = 0;
      while (line.charAt(hs) === "[") hs += 1;
      let he = line.length;
      while (he > hs && line.charAt(he - 1) === "]") he -= 1;
      const inner = line.slice(hs, he).trim();
      if (inner && !inner.includes("]")) {
        section = inner;
        continue;
      }
    }
    if (section !== "packages" && section !== "dev-packages") continue;
    const kv = parseEqualsLine(line, isPyNameChar, true);
    if (!kv) continue;
    const val = kv.value;
    const quoted = val.match(/^["']([^"']+)["']$/);
    const versionInTable = val.match(/version\s*=\s*["']([^"']+)["']/);
    const spec = quoted?.[1] ?? versionInTable?.[1] ?? "*";
    out.push({
      package_name: kv.name.toLowerCase(),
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const isVersionConstraint = (q: string): boolean => {
    const ops = ["~>", ">=", "<=", "!=", ">", "<", "="];
    let i = 0;
    for (const op of ops) {
      if (q.startsWith(op, i)) {
        i += op.length;
        break;
      }
    }
    i = skipInlineWs(q, i);
    return isDigitChar(q.charAt(i));
  };
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const line = stripHashComment(rawLine).trim();
    if (!line.startsWith("gem") || !isInlineWs(line.charAt(3))) continue;
    const qi = skipInlineWs(line, 3);
    const q = readQuoted(line, qi);
    if (!q?.value) continue;
    const rest = line.slice(q.end).trim();
    if (rest && !rest.startsWith(",")) continue;
    const constraints = scanQuotedValues(rest ? rest.slice(1) : "")
      .map((v) => v.trim())
      .filter(isVersionConstraint);
    const spec = constraints.join(", ") || "*";
    out.push({
      package_name: q.value,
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  let section: string | null = null;
  let inSpecs = false;
  for (const rawLine of content.split("\n")) {
    if (rawLine.length > MAX_LINE_LENGTH) continue;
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const unquote = (value: string): string => unquoteYamlValue(value);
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
  const parseKeyValue = (line: string): { name: string; spec: string } | null =>
    parseYamlKeyValue(line);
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
    if (rawLine.length > MAX_LINE_LENGTH) continue;
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    if (/^\S/.test(rawLine)) {
      section = null;
      inCatalogs = false;
      skipDeeperThan = null;
      const top = parseYamlKeyValue(trimmed);
      const topNameValid =
        top !== null &&
        top.name.length > 0 &&
        [...top.name].every((ch) => isAlphaNumChar(ch) || ch === "-" || ch === "_");
      const key = topNameValid ? top.name : "";
      const rest = topNameValid ? top.spec : "";
      if (key === "catalog") {
        if (rest.startsWith("{")) parseFlowMap(stripFlowBraces(rest), "catalog");
        else {
          section = "catalog";
          sectionIndent = 0;
        }
      } else if (key === "catalogs") {
        inCatalogs = true;
      }
      continue;
    }
    let indent = 0;
    while (indent < rawLine.length && isAnyWs(rawLine.charAt(indent))) indent += 1;
    if (skipDeeperThan !== null && indent > skipDeeperThan) continue;
    skipDeeperThan = null;
    if (inCatalogs && indent === 2) {
      const kv = parseKeyValue(trimmed);
      if (!kv?.name) continue;
      const name = `catalogs.${unquote(kv.name)}`;
      if (kv.spec.startsWith("{")) {
        parseFlowMap(stripFlowBraces(kv.spec), name);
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

/** Parse Maven pom.xml <dependencies> via linear tag scans (no XML lib); build-plugin deps excluded. */
export function parsePomXmlManifest(content: string): ParsedDependency[] {
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return [];
  const out: ParsedDependency[] = [];
  const properties = new Map<string, string>();
  const propsOpen = findTagOpen(content, "properties", 0);
  if (propsOpen) {
    const propsClose = findTagClose(content, "properties", propsOpen.contentStart);
    if (propsClose) {
      const inner = content.slice(propsOpen.contentStart, propsClose.start);
      let ppos = 0;
      while (ppos < inner.length) {
        const lt = inner.indexOf("<", ppos);
        if (lt < 0) break;
        if (inner.charAt(lt + 1) === "/") {
          ppos = lt + 2;
          continue;
        }
        const gt = inner.indexOf(">", lt + 1);
        if (gt < 0) break;
        const tagName = inner.slice(lt + 1, gt);
        const nameOk =
          tagName.length > 0 &&
          [...tagName].every((ch) => isAlphaNumChar(ch) || ch === "." || ch === "-");
        if (!nameOk) {
          ppos = lt + 1;
          continue;
        }
        const valStart = gt + 1;
        const nextLt = inner.indexOf("<", valStart);
        if (nextLt < 0) break;
        const closeTag = `</${tagName}>`;
        if (!inner.startsWith(closeTag, nextLt)) {
          ppos = nextLt;
          continue;
        }
        const value = inner.slice(valStart, nextLt);
        if (value) properties.set(tagName, value.trim());
        ppos = nextLt + closeTag.length;
      }
    }
  }
  // Strip <build> so plugin <dependencies> are not reported as project dependencies.
  let withoutBuild = "";
  {
    let pos = 0;
    while (pos < content.length) {
      const open = findTagOpen(content, "build", pos);
      if (!open) {
        withoutBuild += content.slice(pos);
        break;
      }
      const close = findTagClose(content, "build", open.contentStart);
      if (!close) {
        withoutBuild += content.slice(pos);
        break;
      }
      withoutBuild += content.slice(pos, open.start);
      pos = close.end;
    }
  }
  const tag = (body: string, name: string): string | undefined => {
    const open = findTagOpen(body, name, 0);
    if (!open) return undefined;
    const lt = body.indexOf("<", open.contentStart);
    if (lt < 0) return undefined;
    const close = findTagClose(body, name, open.contentStart);
    if (!close || close.start !== lt) return undefined;
    return body.slice(open.contentStart, lt).trim();
  };
  let dpos = 0;
  while (dpos < withoutBuild.length) {
    const open = findTagOpen(withoutBuild, "dependency", dpos);
    if (!open) break;
    const close = findTagClose(withoutBuild, "dependency", open.contentStart);
    if (!close) break;
    const body = withoutBuild.slice(open.contentStart, close.start);
    dpos = close.end;
    const groupId = tag(body, "groupId");
    const artifactId = tag(body, "artifactId");
    if (!groupId || !artifactId) continue;
    const rawSpec = tag(body, "version") ?? "*";
    const propName =
      rawSpec.startsWith("${") && rawSpec.endsWith("}") && rawSpec.length > 3
        ? rawSpec.slice(2, -1)
        : null;
    const spec =
      propName && !propName.includes("}") && properties.has(propName)
        ? (properties.get(propName) as string)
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
  if (fname.endsWith("pnpm-lock.yaml") || fname.endsWith("pnpm-lock.yml")) return "pnpm-lock.yaml";
  if (fname.endsWith("uv.lock")) return "uv.lock";
  if (fname.endsWith("bun.lock")) return "bun.lock";
  if (fname.endsWith("deno.lock") || fname.endsWith("deno.json") || fname.endsWith("deno.jsonc")) {
    return "deno.lock";
  }
  if (fname.endsWith("build.gradle") || fname.endsWith("build.gradle.kts")) return "build.gradle";
  if (fname.endsWith("composer.lock") || fname.endsWith("composer.json")) return "composer.lock";
  if (fname.endsWith(".csproj")) return "csproj";
  if (fname.endsWith("pom.xml")) return "pom.xml";
  const rawContent = input.content ?? "";
  const content = (
    rawContent.length > MAX_MANIFEST_CONTENT_LENGTH
      ? rawContent.slice(0, MAX_MANIFEST_CONTENT_LENGTH)
      : rawContent
  ).trim();
  const detectLines = content.split("\n");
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
  const hasGemfileLockHeuristic = (): boolean => {
    for (let i = 0; i < detectLines.length; i += 1) {
      const raw = detectLines[i] ?? "";
      const trimmed = raw.trim();
      if (trimmed === "GEM" || trimmed === "PATH" || trimmed === "GIT") {
        for (let j = i + 1; j < detectLines.length; j += 1) {
          const nt = (detectLines[j] ?? "").trim();
          if (!nt) continue;
          if (nt.startsWith("remote:")) return true;
          break;
        }
      }
      if (trimmed === "specs:") {
        const next = detectLines[i + 1] ?? "";
        if (
          next.startsWith("    ") &&
          next.length > 4 &&
          !isAnyWs(next.charAt(4)) &&
          next.includes("(")
        ) {
          return true;
        }
      }
    }
    return false;
  };
  if (hasGemfileLockHeuristic()) {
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
  const hasYarnV1Heuristic = (): boolean => {
    for (let i = 0; i < detectLines.length; i += 1) {
      const raw = detectLines[i] ?? "";
      if (!raw || isAnyWs(raw.charAt(0)) || raw.indexOf(":") <= 0) continue;
      const next = (detectLines[i + 1] ?? "").trim();
      if (!next.startsWith("version")) continue;
      const k = skipInlineWs(next, "version".length);
      if (k === "version".length) continue;
      const ch = next.charAt(k);
      if (ch === '"' || ch === "'") return true;
    }
    return false;
  };
  if (
    isYarnBerryLockContent(content) ||
    detectLines.some((l) => l.startsWith("# yarn lockfile v")) ||
    hasYarnV1Heuristic()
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
      (l) => l.startsWith("-") || hasVcsOrUrlPrefix(l.toLowerCase()) || isRequirementsLine(l),
    )
  ) {
    return "requirements.txt";
  }
  // go.sum heuristic last: only when every line is `module vX.Y.Z[/go.mod] h1:...`.
  const goSumLines = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const isGoSumLine = (l: string): boolean => {
    const tokens = splitWhitespace(l);
    if (tokens.length !== 3 || !tokens[1] || !tokens[2]) return false;
    if (!tokens[2].startsWith("h1:") || tokens[2].length <= 3) return false;
    if (tokens[1].charAt(0) !== "v") return false;
    const slash = tokens[1].indexOf("/");
    return slash < 0 ? tokens[1].length > 1 : tokens[1].slice(slash) === "/go.mod" && slash > 1;
  };
  if (goSumLines.length > 0 && goSumLines.every(isGoSumLine)) {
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
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return { kind, deps: [] };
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
    case "pnpm-lock.yaml":
      return { kind, deps: parsePnpmLockManifest(content) };
    case "uv.lock":
      return { kind, deps: parseUvLockManifest(content) };
    case "bun.lock":
      return { kind, deps: parseBunLockManifest(content) };
    case "deno.lock":
      return { kind, deps: parseDenoManifest(content) };
    case "build.gradle":
      return { kind, deps: parseGradleManifest(content) };
    case "composer.lock":
      return { kind, deps: parseComposerManifest(content) };
    case "csproj":
      return { kind, deps: parseCsprojManifest(content) };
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

type AuditEcosystem = ParsedDependency["ecosystem"];

const OSV_ECOSYSTEM_MAP: Record<string, AuditEcosystem> = {
  npm: "npm",
  pypi: "pypi",
  "crates.io": "cargo",
  cargo: "cargo",
  go: "golang",
  golang: "golang",
  rubygems: "ruby",
  ruby: "ruby",
  maven: "maven",
};

/** Ecosystems a record's package names are meaningful in (purl/OSV/package ids). */
function recordEcosystems(r: CatalogRecord): AuditEcosystem[] {
  const out = new Set<AuditEcosystem>();
  const purlType = r.external_ids?.purl?.match(/^pkg:([^/]+)\//i)?.[1]?.toLowerCase();
  if (purlType && OSV_ECOSYSTEM_MAP[purlType]) out.add(OSV_ECOSYSTEM_MAP[purlType]);
  const osv = r.security?.osv_ecosystem?.trim().toLowerCase();
  if (osv && OSV_ECOSYSTEM_MAP[osv]) out.add(OSV_ECOSYSTEM_MAP[osv]);
  if (r.external_ids?.npm_package) out.add("npm");
  if (r.external_ids?.pypi_package) out.add("pypi");
  return [...out];
}

const packageLookupCache = new WeakMap<
  CatalogRecord[],
  {
    map: Map<string, CatalogRecord>;
    len: number;
    first: CatalogRecord | undefined;
    last: CatalogRecord | undefined;
  }
>();

function buildPackageLookup(records: CatalogRecord[]): Map<string, CatalogRecord> {
  const cached = packageLookupCache.get(records);
  if (
    cached &&
    cached.len === records.length &&
    cached.first === records[0] &&
    cached.last === records[records.length - 1]
  ) {
    return cached.map;
  }
  const map = new Map<string, CatalogRecord>();
  const byId = new Map(records.map((r) => [r.id, r]));

  // Keys: bare names (legacy first-wins, unknown-ecosystem deps) plus
  // `${ecosystem}:${name}` scoped keys that win when the dep ecosystem is
  // known — same-name packages in different ecosystems resolve correctly.
  const put = (r: CatalogRecord, key: string, overwriteBare = false) => {
    for (const eco of recordEcosystems(r)) {
      const scoped = `${eco}:${key}`;
      if (!map.has(scoped)) map.set(scoped, r);
    }
    if (overwriteBare || !map.has(key)) map.set(key, r);
  };

  for (const r of records) {
    const slug = (r.id.split(":")[1] ?? r.id).toLowerCase();
    map.set(r.id.toLowerCase(), r);
    put(r, slug, true);
    if (r.external_ids?.purl) {
      const body = r.external_ids.purl.replace(/^pkg:[^/]+\//i, "").split("@")[0] ?? "";
      let decoded = body;
      try {
        decoded = decodeURIComponent(body);
      } catch {
        decoded = body;
      }
      put(r, decoded.toLowerCase(), true);
    }
    for (const alias of r.aliases ?? []) {
      const clean = alias.trim().toLowerCase();
      if (clean) put(r, clean);
    }
  }
  for (const [pkgName, canonicalId] of Object.entries(WELL_KNOWN_PACKAGE_ALIASES)) {
    const rec = byId.get(canonicalId);
    if (rec) put(rec, pkgName.toLowerCase(), true);
  }
  packageLookupCache.set(records, {
    map,
    len: records.length,
    first: records[0],
    last: records[records.length - 1],
  });
  return map;
}

function normalizeLockName(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
}

function lockPinSuffix(id: string): string {
  const idx = id.indexOf(":");
  return idx >= 0 ? id.slice(idx + 1) : id;
}

/** Parse StackLock JSON text into pins; malformed input yields an error string, never a throw. */
function parseLockPins(lockJsonText: string): { pins: LockPin[] } | { error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(lockJsonText);
  } catch {
    return { error: "lock JSON is not valid JSON" };
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { error: "lock JSON must be an object with a pins array" };
  }
  const rawPins = (parsed as Record<string, unknown>)["pins"];
  if (!Array.isArray(rawPins)) {
    return { error: "lock JSON must be an object with a pins array" };
  }
  const pins: LockPin[] = [];
  for (const raw of rawPins) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const entry = raw as Record<string, unknown>;
    if (typeof entry["id"] !== "string" || !entry["id"].trim()) continue;
    const str = (key: string): string | undefined =>
      typeof entry[key] === "string" && (entry[key] as string).trim()
        ? (entry[key] as string).trim()
        : undefined;
    pins.push({
      id: (entry["id"] as string).trim(),
      ...(str("name") ? { name: str("name") } : {}),
      ...(str("kind") ? { kind: str("kind") } : {}),
      pinned_version: str("pinned_version") ?? null,
      latest_stable: str("latest_stable") ?? null,
      license_spdx: str("license_spdx") ?? null,
      evidence_ids: Array.isArray(entry["evidence_ids"])
        ? (entry["evidence_ids"] as unknown[]).filter((e): e is string => typeof e === "string")
        : [],
    });
  }
  return { pins };
}

/** Strip range operators / leading `v` so `"^19.2.6"` and `"v19.2.6"` compare as `19.2.6`. */
function normalizeLockVersion(version: string): string {
  const first = version.trim().split(/\s+/)[0] ?? "";
  return first.replace(/^[<>=~^!]+/, "").replace(/^v(?=\d)/i, "");
}

/**
 * Segment-wise match: every pinned segment must equal the installed one,
 * stopping successfully at a wildcard (`16.x`) or end of the pin (`19.2`
 * also covers `19.2.6`). Catalog pins may be ranges like `16.x`.
 */
function lockVersionMatches(pinned: string, installed: string): boolean {
  const pinnedSegs = normalizeLockVersion(pinned).split(".");
  const installedSegs = normalizeLockVersion(installed).split(".");
  for (let i = 0; i < pinnedSegs.length; i += 1) {
    const seg = pinnedSegs[i] ?? "";
    if (seg === "x" || seg === "X" || seg === "*" || seg === "") return true;
    if (seg !== installedSegs[i]) return false;
  }
  return true;
}

function findLockPin(dep: LockComparableDependency, pins: LockPin[]): LockPin | undefined {
  const recordId = dep.resource_id ?? dep.record_id;
  if (recordId) {
    const byId = pins.find((p) => p.id === recordId);
    if (byId) return byId;
  }
  const packageLower = dep.package_name.trim().toLowerCase();
  const aliasId = WELL_KNOWN_PACKAGE_ALIASES[packageLower];
  if (aliasId) {
    const byAlias = pins.find((p) => p.id === aliasId);
    if (byAlias) return byAlias;
  }
  const targets = new Set<string>([
    normalizeLockName(dep.package_name),
    normalizeLockName(packageLower.split("/").pop() ?? packageLower),
  ]);
  return pins.find(
    (p) =>
      targets.has(normalizeLockName(p.id)) ||
      targets.has(normalizeLockName(lockPinSuffix(p.id))) ||
      (p.name ? targets.has(normalizeLockName(p.name)) : false),
  );
}

/**
 * Check dependencies against StackLock pins (pure; never throws).
 *
 * Every supplied dependency must have a pin: matched first by
 * `resource_id`/`record_id`, then by the well-known package aliases, then
 * by normalized name against the pin id suffix / full id / pin name.
 * Pins with no matching dependency are not findings (blueprints also pin
 * MCP servers and agent skills, which never appear in package manifests).
 * Malformed lock JSON yields a single `lock-invalid` finding, mirroring
 * the manifest parsers' never-throw behavior.
 */
export function checkLockDrift(
  deps: readonly LockComparableDependency[],
  lockJsonText: string,
): LockDriftFinding[] {
  const parsed = parseLockPins(lockJsonText);
  if ("error" in parsed) {
    return [
      {
        code: "lock-invalid",
        severity: "error",
        package_name: "",
        resource_id: null,
        detail: `Invalid StackLock: ${parsed.error}.`,
      },
    ];
  }
  const findings: LockDriftFinding[] = [];
  const seen = new Set<string>();
  for (const dep of deps) {
    const dedupeKey = dep.resource_id ?? dep.record_id ?? dep.package_name.trim().toLowerCase();
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    const pin = findLockPin(dep, parsed.pins);
    const installed = dep.normalized_version?.trim() ? dep.normalized_version.trim() : null;
    if (!pin) {
      findings.push({
        code: "lock-pin-missing",
        severity: "warning",
        package_name: dep.package_name,
        resource_id:
          dep.resource_id ??
          dep.record_id ??
          WELL_KNOWN_PACKAGE_ALIASES[dep.package_name.trim().toLowerCase()] ??
          null,
        detail: `${dep.package_name} has no pin in toolchain.lock.json; add a pin or regenerate the lock.`,
      });
      continue;
    }
    const pinned = pin.pinned_version?.trim() ? pin.pinned_version.trim() : null;
    if (!pinned) {
      findings.push({
        code: "lock-unpinned",
        severity: "warning",
        package_name: dep.package_name,
        resource_id: pin.id,
        detail: `${pin.id} is locked without a version (pinned_version is null); version drift cannot be verified.`,
      });
    } else if (!installed) {
      findings.push({
        code: "lock-unpinned",
        severity: "warning",
        package_name: dep.package_name,
        resource_id: pin.id,
        detail: `${dep.package_name} (${pin.id}) declares no concrete version; cannot verify against pin ${pinned}.`,
      });
    } else if (!lockVersionMatches(pinned, installed)) {
      findings.push({
        code: "lock-version-mismatch",
        severity: "error",
        package_name: dep.package_name,
        resource_id: pin.id,
        detail: `${dep.package_name} (${pin.id}) is ${installed} but toolchain.lock.json pins ${pinned}.`,
      });
    }
  }
  return findings;
}

/**
 * Derive npm directness from a package-lock graph. Root dependency maps prove
 * direct declarations; nested `node_modules/.../node_modules/...` paths prove
 * transitive placement. Hoisted transitive entries that appear only at the top
 * level stay unknown rather than being guessed.
 */
function derivePackageLockDirectness(content: string): Map<string, SbomDirectness> {
  const out = new Map<string, SbomDirectness>();
  if (content.length > MAX_MANIFEST_CONTENT_LENGTH) return out;
  let lock: unknown;
  try {
    lock = JSON.parse(content);
  } catch {
    return out;
  }
  if (!lock || typeof lock !== "object" || Array.isArray(lock)) return out;
  const record = lock as Record<string, unknown>;
  const set = (name: string, value: SbomDirectness): void => {
    const key = name.trim().toLowerCase();
    if (!key) return;
    const existing = out.get(key) ?? "unknown";
    out.set(key, mergeAuditDirectness(existing, value));
  };

  const packages = record["packages"];
  if (packages && typeof packages === "object" && !Array.isArray(packages)) {
    const rootRaw = (packages as Record<string, unknown>)[""];
    if (rootRaw && typeof rootRaw === "object" && !Array.isArray(rootRaw)) {
      const root = rootRaw as Record<string, unknown>;
      for (const section of [
        "dependencies",
        "devDependencies",
        "peerDependencies",
        "optionalDependencies",
      ]) {
        const deps = root[section];
        if (!deps || typeof deps !== "object" || Array.isArray(deps)) continue;
        for (const name of Object.keys(deps as Record<string, unknown>)) set(name, "direct");
      }
    }
    for (const path of Object.keys(packages as Record<string, unknown>)) {
      if (path === "") continue;
      const marker = "node_modules/";
      const last = path.lastIndexOf(marker);
      if (last < 0) continue;
      const name = path.slice(last + marker.length).trim();
      if (!name) continue;
      if (path.indexOf(marker) !== last) set(name, "transitive");
    }
    return out;
  }

  const visit = (deps: unknown, depth: number): void => {
    if (depth > 100) return;
    if (!deps || typeof deps !== "object" || Array.isArray(deps)) return;
    for (const [name, entry] of Object.entries(deps as Record<string, unknown>)) {
      set(name, depth === 0 ? "direct" : "transitive");
      if (entry && typeof entry === "object" && !Array.isArray(entry)) {
        visit((entry as Record<string, unknown>)["dependencies"], depth + 1);
      }
    }
  };
  visit(record["dependencies"], 0);
  return out;
}

const DIRECTNESS_RANK: Record<SbomDirectness, number> = {
  unknown: 0,
  transitive: 1,
  direct: 2,
};

function mergeAuditDirectness(a: SbomDirectness, b: SbomDirectness): SbomDirectness {
  return DIRECTNESS_RANK[a] >= DIRECTNESS_RANK[b] ? a : b;
}

function dependencyDirectness(
  dep: ParsedDependency,
  lockDirectness: ReadonlyMap<string, SbomDirectness>,
): SbomDirectness {
  if (!LOCKFILE_KINDS.has(dep.source_manifest)) return "direct";
  if (dep.source_manifest === "package-lock.json") {
    return lockDirectness.get(dep.package_name.trim().toLowerCase()) ?? "unknown";
  }
  return "unknown";
}

/** Root application name/version from a single package.json, when unambiguous. */
function deriveAuditRootComponent(inputs: readonly ManifestInput[]): SbomRootComponentInput | null {
  const candidates = new Map<string, string | null>();
  for (const input of inputs) {
    const content = input.content;
    if (!content || content.length > MAX_MANIFEST_CONTENT_LENGTH) continue;
    const isPackageJson =
      input.filename === "package.json" ||
      input.kind === "package.json" ||
      (input.filename === undefined &&
        input.kind === undefined &&
        detectManifestKind(input) === "package.json");
    if (!isPackageJson) continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      continue;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) continue;
    const record = parsed as Record<string, unknown>;
    const rawName = record["name"];
    if (typeof rawName !== "string" || !rawName.trim()) continue;
    const rawVersion = record["version"];
    const version = typeof rawVersion === "string" && rawVersion.trim() ? rawVersion.trim() : null;
    const name = rawName.trim();
    if (!candidates.has(name)) candidates.set(name, version);
  }
  if (candidates.size !== 1) return null;
  const [entry] = [...candidates.entries()];
  if (!entry) return null;
  return {
    type: "application",
    name: entry[0],
    ...(entry[1] ? { version: entry[1] } : {}),
  };
}

function resolveAuditClock(now?: () => Date | string): Date {
  if (!now) return new Date();
  try {
    const value = now();
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? new Date() : date;
  } catch {
    return new Date();
  }
}

/** Audit one or more project manifests against verified ToolChain catalog records and playbooks. */
export function auditProjectManifests(
  records: CatalogRecord[],
  playbooks: PlaybookRecord[],
  inputs: ManifestInput[],
  opts: AuditProjectManifestsOptions = {},
): ProjectAuditReport {
  const lookup = buildPackageLookup(records);
  const manifestsParsed: { kind: ManifestKind; dependency_count: number }[] = [];
  const allDeps: ParsedDependency[] = [];
  const lockDirectness = new Map<string, SbomDirectness>();

  for (const input of inputs) {
    const parsed = parseManifestInput(input);
    manifestsParsed.push({ kind: parsed.kind, dependency_count: parsed.deps.length });
    allDeps.push(...parsed.deps);
    if (parsed.kind === "package-lock.json" && input.content) {
      for (const [name, directness] of derivePackageLockDirectness(input.content)) {
        lockDirectness.set(
          name,
          mergeAuditDirectness(lockDirectness.get(name) ?? "unknown", directness),
        );
      }
    }
  }

  const directnessByEcosystem = new Map<string, SbomDirectness>();
  for (const dep of allDeps) {
    const key = `${dep.ecosystem}:${dep.package_name.trim().toLowerCase()}`;
    directnessByEcosystem.set(
      key,
      mergeAuditDirectness(
        directnessByEcosystem.get(key) ?? "unknown",
        dependencyDirectness(dep, lockDirectness),
      ),
    );
  }
  const directnessFor = (ecosystem: string, packageName: string): SbomDirectness => {
    const name = packageName.trim().toLowerCase();
    return mergeAuditDirectness(
      directnessByEcosystem.get(`${ecosystem}:${name}`) ?? "unknown",
      directnessByEcosystem.get(`unknown:${name}`) ?? "unknown",
    );
  };

  type UnresolvedPackage = {
    package_name: string;
    spec: string;
    ecosystem: string;
    directness: SbomDirectness;
  };
  const resolvedByPackage = new Map<string, ResolvedDependencyAudit>();
  const resolvedKeyByName = new Map<string, string>();
  const unresolvedByPackage = new Map<string, UnresolvedPackage>();
  const unresolvedKeyByName = new Map<string, string>();
  const installedVersions: Record<string, string> = {};

  for (const dep of allDeps) {
    const nameLower = dep.package_name.trim().toLowerCase();
    const rec =
      (dep.ecosystem !== "unknown" ? lookup.get(`${dep.ecosystem}:${nameLower}`) : undefined) ??
      lookup.get(nameLower);
    if (!rec) {
      if (
        !findExistingPackageKey(unresolvedByPackage, unresolvedKeyByName, dep.ecosystem, nameLower)
      ) {
        const ownKey = `${dep.ecosystem}:${nameLower}`;
        unresolvedByPackage.set(ownKey, {
          package_name: dep.package_name,
          spec: dep.spec,
          ecosystem: dep.ecosystem,
          directness: directnessFor(dep.ecosystem, dep.package_name),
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
      advisories: (rec.security?.advisories ?? []).map((a) => ({
        id: a.id,
        severity: a.severity ?? null,
        ...(a.fixed_in ? { fixed_in: a.fixed_in } : {}),
        ...(a.url ? { url: a.url } : {}),
      })),
      max_advisory_severity: maxAdvisorySeverity(rec),
      version_check: versionCheck,
      directness: directnessFor(dep.ecosystem, dep.package_name),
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
  const effectiveLicensePolicy = opts.licensePolicy ?? opts.policy?.license_policy;
  for (const dep of resolved) {
    if (alertedResourceIds.has(dep.resource_id)) continue;
    const rec = byId.get(dep.resource_id);
    const spdx = dep.license_spdx ?? "";
    if (!spdx) continue;

    let alert: { severity: LicenseAlert["severity"]; detail: string } | null = null;
    if (effectiveLicensePolicy === "any") {
      alert = null;
    } else if (effectiveLicensePolicy === "permissive-only") {
      if (!isPermissiveSpdxAudit(spdx)) {
        alert = {
          severity: isCopyleftSpdxAudit(spdx) ? "warning" : "info",
          detail: `${dep.resource_name} is licensed under ${spdx}; license violates permissive-only policy.`,
        };
      }
    } else if (effectiveLicensePolicy === "no-copyleft") {
      if (isCopyleftSpdxAudit(spdx)) {
        alert = {
          severity: "warning",
          detail: `${dep.resource_name} is licensed under ${spdx}; review source-available or copyleft terms.`,
        };
      }
    } else {
      // Legacy behavior (no license policy set): alert on copyleft /
      // source-available tokens, warning for AGPL/GPL/SSPL, info otherwise.
      const tokens = spdx
        .toUpperCase()
        .split(/[^A-Z0-9]+/)
        .filter(Boolean);
      const copyleftToken = tokens.find((tok) =>
        COPYLEFT_OR_SOURCE_AVAILABLE.some((p) => tok.startsWith(p)),
      );
      if (copyleftToken) {
        alert = {
          severity:
            copyleftToken.startsWith("AGPL") ||
            copyleftToken.startsWith("GPL") ||
            copyleftToken.startsWith("SSPL")
              ? "warning"
              : "info",
          detail: `${dep.resource_name} is licensed under ${spdx}; review source-available or copyleft terms.`,
        };
      }
    }

    if (alert) {
      alertedResourceIds.add(dep.resource_id);
      licenseAlerts.push({
        resource_id: dep.resource_id,
        resource_name: dep.resource_name,
        license_spdx: spdx,
        severity: alert.severity,
        detail: alert.detail,
        evidence_ids: rec?.license?.evidence_ids ?? [],
      });
    }
  }

  const advisoryFindings: AdvisoryFinding[] = resolved
    .filter((d) => d.advisories.length > 0)
    .map((d) => ({
      resource_id: d.resource_id,
      resource_name: d.resource_name,
      package_name: d.package_name,
      max_severity: d.max_advisory_severity,
      advisories: d.advisories,
    }));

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

  const lockFindings = opts.lockJson !== undefined ? checkLockDrift(resolved, opts.lockJson) : [];

  const lockGraphs = inputs
    .map((inp) =>
      inp.content && inp.filename ? parseLockfileGraph(inp.filename, inp.content) : null,
    )
    .filter((g): g is NonNullable<typeof g> => g !== null);
  const remediationPaths: RemediationPath[] = [];
  if (lockGraphs.length > 0) {
    const flagged = new Map<string, string | null>();
    for (const d of eolOrOutdated) {
      flagged.set(d.package_name.toLowerCase(), d.version_check.latest_stable ?? null);
    }
    for (const a of advisoryFindings) {
      if (!flagged.has(a.package_name.toLowerCase())) {
        flagged.set(a.package_name.toLowerCase(), null);
      }
    }
    for (const [pkg, fixed] of flagged) {
      for (const graph of lockGraphs) {
        const path = findRemediationPath(graph, pkg, fixed);
        if (path) {
          remediationPaths.push(path);
          break;
        }
      }
    }
  }

  const clock = resolveAuditClock(opts.now);
  const timestamp = clock.toISOString();
  const rootComponent = opts.sbom?.rootComponent ?? deriveAuditRootComponent(inputs);
  const sbomInput = {
    timestamp,
    tool: opts.sbom?.tool,
    rootComponent,
    resolved,
    unresolved,
  };
  const sbom = {
    cyclonedx: buildCycloneDxBom(sbomInput),
    spdx: buildSpdxDocument({ ...sbomInput, name: rootComponent?.name }),
  };

  return {
    schema_version: "1.0.0",
    audited_at: timestamp.slice(0, 10),
    manifests_parsed: manifestsParsed,
    resolved_dependencies: resolved,
    advisory_findings: advisoryFindings,
    unresolved_packages: unresolved,
    eol_or_outdated: eolOrOutdated,
    license_alerts: licenseAlerts,
    lock_findings: lockFindings,
    stack_conflicts: stackConflicts,
    ...(remediationPaths.length > 0 ? { remediation_paths: remediationPaths } : {}),
    recommended_playbooks: recommendedPlaybooks,
    sbom,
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
      advisory_count: advisoryFindings.length,
      playbook_count: recommendedPlaybooks.length,
      lock_drift_count: lockFindings.length,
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
    `- **Stack conflicts:** ${s.conflict_count} | **License alerts:** ${s.license_alert_count} | **Advisories:** ${s.advisory_count} | **Matching playbooks:** ${s.playbook_count}`,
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

  if (report.lock_findings.length > 0) {
    lines.push("## StackLock Drift (toolchain.lock.json)", "");
    for (const f of report.lock_findings) {
      const target = f.resource_id ? ` (\`${f.resource_id}\`)` : "";
      lines.push(
        `- **[${f.severity.toUpperCase()}] ${f.code}** ${f.package_name}${target}: ${f.detail}`,
      );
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
