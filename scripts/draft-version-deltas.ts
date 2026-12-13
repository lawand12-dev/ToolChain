#!/usr/bin/env node
/**
 * Draft tracked_majors for npm records that have none, from the npm registry.
 *
 * Wedge 2 (version-delta engine): other tools report the latest version;
 * ToolChain answers what changed between majors. That needs tracked_majors,
 * which only ~446/3226 records have. This script drafts them for maintainer
 * review — it never writes to the catalog.
 *
 * Selection (npm + package_name, missing tracked_majors), prioritized:
 * collection members first, then eval expected_ids, then id.
 *
 * Status is never invented: the stable-semver dist-tags.latest major is
 * "current" (a prerelease dist-tag is never labeled latest_stable); a major
 * whose stable pool (all versions when none are stable) every carries a
 * registry `deprecated` field is a "deprecated" candidate flagged
 * needs-review; everything else is "unknown".
 *
 * --api-diff <pkg>@<v1>..<v2> adds a pilot type-surface diff: both tarballs
 * are staged under /tmp/opencode, parsed as tar in memory (entries with ".."
 * segments or absolute paths are rejected), and export names are diffed.
 * When the tarball's package.json resolves an entry-point .d.ts (exports map,
 * then types/typings, then main swapped to .d.ts, then typesVersions["*"]),
 * only those entry files are collected; otherwise the union across all
 * *.d.ts files is used and flagged resolved_via "fallback-union". Tarball
 * content is untrusted data: nothing is executed, no package scripts or bins
 * run, and no extracted file is written to disk.
 *
 * Usage: npx tsx scripts/draft-version-deltas.ts [--limit N] [--out DIR]
 *        [--api-diff <pkg>@<v1>..<v2>] [--as-of YYYY-MM-DD]
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export const OBSERVED_AT = "2026-12-13";
export const REGISTRY_BASE = "https://registry.npmjs.org";
export const MAX_TARBALL_BYTES = 50 * 1024 * 1024;
const MAX_DTS_BYTES = 100 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 30_000;
const MAX_TARBALL_REDIRECTS = 3;
const TEMP_ROOT = "/tmp/opencode";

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
  init?: { redirect?: "manual"; signal?: AbortSignal },
) => Promise<FetchResponseLike>;

export type CliArgs = {
  limit: number;
  outDir: string;
  asOf: string;
  apiDiff: ApiDiffSpec | null;
};

export type ApiDiffSpec = { pkg: string; from: string; to: string };

export type SelectableRecord = {
  id: string;
  spec?: Record<string, unknown>;
  versions?: { tracked_majors?: unknown } | null;
};

export type SelectedCandidate = {
  record: SelectableRecord;
  packageName: string;
  tier: "collection" | "eval" | "id";
  collectionCount: number;
  evalCount: number;
};

const TIER_RANK: Record<SelectedCandidate["tier"], number> = {
  collection: 0,
  eval: 1,
  id: 2,
};

export function parseArgs(argv: string[], defaultAsOf = OBSERVED_AT): CliArgs {
  let limit = 10;
  let outDir = "staging/version-drafts-auto";
  let asOf = defaultAsOf;
  let apiDiff: ApiDiffSpec | null = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    const [flag, inline] = splitFlag(arg);
    const value = (): string => {
      if (inline !== undefined && inline !== "") return inline;
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) throw new Error(`${flag} requires a value`);
      i += 1;
      return next;
    };
    if (flag === "--limit") {
      const raw = value();
      const parsed = Number(raw);
      if (!Number.isInteger(parsed) || parsed < 0)
        throw new Error(`--limit must be a non-negative integer (got ${raw})`);
      limit = Math.min(parsed, 500);
    } else if (flag === "--out") outDir = value();
    else if (flag === "--as-of") asOf = value();
    else if (flag === "--api-diff") apiDiff = parseApiDiffSpec(value());
    else throw new Error(`unknown argument: ${arg}`);
  }
  return { limit, outDir, asOf, apiDiff };
}

function splitFlag(arg: string): [string, string | undefined] {
  const eq = arg.indexOf("=");
  return eq >= 0 ? [arg.slice(0, eq), arg.slice(eq + 1)] : [arg, undefined];
}

export function parseApiDiffSpec(spec: string): ApiDiffSpec {
  const sep = spec.indexOf("..");
  if (sep < 0) throw new Error(`--api-diff must look like <pkg>@<v1>..<v2>, got: ${spec}`);
  const left = spec.slice(0, sep);
  const to = spec.slice(sep + 2).trim();
  const at = left.lastIndexOf("@");
  if (at <= 0) throw new Error(`--api-diff must look like <pkg>@<v1>..<v2>, got: ${spec}`);
  const pkg = left.slice(0, at).trim();
  const from = left.slice(at + 1).trim();
  if (!pkg || !from || !to)
    throw new Error(`--api-diff must look like <pkg>@<v1>..<v2>, got: ${spec}`);
  return { pkg, from, to };
}

/** Records missing tracked_majors, collection members first, then evals, then id. */
export function selectCandidates(
  records: SelectableRecord[],
  collectionCounts: Map<string, number>,
  evalCounts: Map<string, number>,
  limit: number,
): SelectedCandidate[] {
  const selected: SelectedCandidate[] = [];
  for (const record of records) {
    const spec = record.spec ?? {};
    if (spec["package_ecosystem"] !== "npm") continue;
    const packageName = spec["package_name"];
    if (typeof packageName !== "string" || packageName.trim() === "") continue;
    if (Array.isArray(record.versions?.tracked_majors) && record.versions.tracked_majors.length > 0)
      continue;
    const collectionCount = collectionCounts.get(record.id) ?? 0;
    const evalCount = evalCounts.get(record.id) ?? 0;
    const tier = collectionCount > 0 ? "collection" : evalCount > 0 ? "eval" : "id";
    selected.push({ record, packageName, tier, collectionCount, evalCount });
  }
  selected.sort(
    (a, b) =>
      TIER_RANK[a.tier] - TIER_RANK[b.tier] ||
      b.collectionCount - a.collectionCount ||
      b.evalCount - a.evalCount ||
      (a.record.id < b.record.id ? -1 : a.record.id > b.record.id ? 1 : 0),
  );
  return selected.slice(0, limit);
}

export type NpmVersionMeta = {
  deprecated?: unknown;
  dist?: { tarball?: unknown } | null;
};

export type NpmPackument = {
  versions?: Record<string, NpmVersionMeta>;
  time?: Record<string, string>;
  "dist-tags"?: Record<string, string>;
  repository?: { url?: unknown } | string | null;
  homepage?: unknown;
};

export type DraftMajorStatus = "current" | "unknown" | "deprecated";

export type DraftMajor = {
  major: string;
  status: DraftMajorStatus;
  released_at: string | null;
  snapshot_path: null;
  latest_version: string;
  version_count: number;
  needs_review: boolean;
  review_reasons?: string[];
};

export type VersionDraft = {
  record_id: string;
  package_name: string;
  registry_url: string;
  observed_at: string;
  selection: { tier: SelectedCandidate["tier"]; collection_count: number; eval_count: number };
  changes_url: string | null;
  evidence: { source_url: string; observed_at: string };
  versions: { scheme: "semver"; latest_stable: string | null; tracked_majors: DraftMajor[] };
  unknowns: string[];
};

type ParsedVersion = { core: [number, number, number]; prerelease: string[] };

export function parseVersion(raw: string): ParsedVersion | null {
  const match = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+.*)?$/.exec(raw.trim());
  if (!match) return null;
  return {
    core: [Number(match[1]), Number(match[2]), Number(match[3])],
    prerelease: match[4] ? match[4].split(".") : [],
  };
}

export function compareVersions(a: string, b: string): number {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  // Total order: unparseable strings form the lower partition (lexicographic
  // among themselves) and parseable semver sorts above them. Falling back to
  // raw lexicographic for mixed pairs broke transitivity: "2.0" < "2.0.0"
  // lexically and "2.0.0" < "10.0.0" by semver, yet "10.0.0" < "2.0" lexically.
  if (!pa && !pb) return a < b ? -1 : a > b ? 1 : 0;
  if (!pa) return -1;
  if (!pb) return 1;
  for (let i = 0; i < 3; i += 1) {
    const diff = (pa.core[i] ?? 0) - (pb.core[i] ?? 0);
    if (diff !== 0) return diff;
  }
  if (pa.prerelease.length === 0 && pb.prerelease.length === 0) return 0;
  if (pa.prerelease.length === 0) return 1;
  if (pb.prerelease.length === 0) return -1;
  const len = Math.max(pa.prerelease.length, pb.prerelease.length);
  for (let i = 0; i < len; i += 1) {
    const xa = pa.prerelease[i];
    const xb = pb.prerelease[i];
    if (xa === undefined) return -1;
    if (xb === undefined) return 1;
    const na = /^\d+$/.test(xa) ? Number(xa) : null;
    const nb = /^\d+$/.test(xb) ? Number(xb) : null;
    if (na !== null && nb !== null && na !== nb) return na - nb;
    if (na !== null && nb === null) return -1;
    if (na === null && nb !== null) return 1;
    if (xa !== xb) return xa < xb ? -1 : 1;
  }
  return 0;
}

function registryUrl(packageName: string): string {
  return `${REGISTRY_BASE}/${encodeURIComponent(packageName)}`;
}

export async function fetchPackument(
  packageName: string,
  fetchFn: FetchLike,
): Promise<NpmPackument> {
  const response = await fetchFn(registryUrl(packageName));
  if (!response.ok) throw new Error(`registry ${response.status} for ${packageName}`);
  const body = await response.json();
  if (typeof body !== "object" || body === null)
    throw new Error(`bad packument for ${packageName}`);
  return body as NpmPackument;
}

function cleanRepoUrl(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.trim() === "") return null;
  const cleaned = raw
    .trim()
    .replace(/^git\+/, "")
    .replace(/^git:\/\//, "https://")
    .replace(/\.git$/, "");
  return cleaned.startsWith("http://") || cleaned.startsWith("https://") ? cleaned : null;
}

function changesUrl(packument: NpmPackument): string | null {
  const repo = packument.repository;
  const fromRepo = cleanRepoUrl(typeof repo === "string" ? repo : repo?.url);
  if (fromRepo) return fromRepo;
  return typeof packument.homepage === "string" && packument.homepage.trim() !== ""
    ? packument.homepage.trim()
    : null;
}

export function dateOnly(raw: string | undefined): string | null {
  if (raw === undefined) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month < 1 || month > 12 || day < 1 || day > (daysInMonth[month - 1] ?? 0)) return null;
  return raw.slice(0, 10);
}

/** Build one tracked_majors draft from a registry packument. Pure. */
export function buildDraft(input: {
  recordId: string;
  packageName: string;
  tier: SelectedCandidate["tier"];
  collectionCount: number;
  evalCount: number;
  packument: NpmPackument;
  observedAt?: string;
}): VersionDraft {
  const observedAt = input.observedAt ?? OBSERVED_AT;
  const packument = input.packument;
  const versions = packument.versions ?? {};
  const time = packument.time ?? {};
  const distLatest = packument["dist-tags"]?.["latest"] ?? null;
  const distLatestParsed = distLatest ? parseVersion(distLatest) : null;
  // Only a stable semver dist-tag may be labeled latest_stable; a prerelease
  // (or unparseable) dist-tag never is, and does not mark a major current.
  const latestStable =
    distLatestParsed && distLatestParsed.prerelease.length === 0 ? distLatest : null;
  const latestMajor = latestStable ? parseVersion(latestStable)?.core[0] : undefined;

  const byMajor = new Map<number, string[]>();
  for (const version of Object.keys(versions)) {
    const parsed = parseVersion(version);
    if (!parsed) continue;
    const list = byMajor.get(parsed.core[0] ?? 0) ?? [];
    list.push(version);
    byMajor.set(parsed.core[0] ?? 0, list);
  }

  const unknowns: string[] = [];
  const tracked: DraftMajor[] = [...byMajor.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([majorNum, majorVersions]) => {
      const stable = majorVersions.filter((v) => (parseVersion(v)?.prerelease.length ?? 0) === 0);
      const pool = stable.length > 0 ? stable : majorVersions;
      const latest = [...pool].sort(compareVersions).at(-1) ?? majorVersions[0] ?? "";
      const firstSeenPool = stable.length > 0 ? stable : majorVersions;
      const releasedAt =
        firstSeenPool
          .map((v) => dateOnly(time[v]))
          .filter((d): d is string => d !== null)
          .sort()[0] ?? null;
      // Deprecated is judged on the stable pool (prereleases falling back to
      // the full pool only when a major has no stable versions at all).
      const allDeprecated =
        pool.length > 0 &&
        pool.every((v) => {
          const dep = versions[v]?.deprecated;
          return typeof dep === "string" && dep.trim() !== "";
        });
      const major = String(majorNum);
      if (latestMajor === majorNum) {
        return {
          major,
          status: "current" as const,
          released_at: releasedAt,
          snapshot_path: null,
          latest_version: latest,
          version_count: majorVersions.length,
          needs_review: false,
        };
      }
      if (allDeprecated) {
        return {
          major,
          status: "deprecated" as const,
          released_at: releasedAt,
          snapshot_path: null,
          latest_version: latest,
          version_count: majorVersions.length,
          needs_review: true,
          review_reasons: [
            `all ${pool.length} versions of major ${major} carry a registry deprecated field`,
          ],
        };
      }
      unknowns.push(`support status for major ${major} is not derivable from the registry`);
      return {
        major,
        status: "unknown" as const,
        released_at: releasedAt,
        snapshot_path: null,
        latest_version: latest,
        version_count: majorVersions.length,
        needs_review: true,
        review_reasons: [
          "support status not derivable from the registry; maintainer review required",
        ],
      };
    });

  if (distLatest !== null && distLatestParsed && distLatestParsed.prerelease.length > 0)
    unknowns.push(`dist-tags.latest ${distLatest} is a prerelease; not labeled latest_stable`);
  else if (distLatest !== null && !distLatestParsed)
    unknowns.push(
      `dist-tags.latest ${distLatest} is not parseable semver; not labeled latest_stable`,
    );
  if (latestStable !== null && !(latestStable in versions))
    unknowns.push(`dist-tags.latest ${latestStable} is not present in packument versions`);
  if (byMajor.size === 0) unknowns.push(`no semver versions in packument for ${input.packageName}`);

  return {
    record_id: input.recordId,
    package_name: input.packageName,
    registry_url: registryUrl(input.packageName),
    observed_at: observedAt,
    selection: {
      tier: input.tier,
      collection_count: input.collectionCount,
      eval_count: input.evalCount,
    },
    changes_url: changesUrl(packument),
    evidence: { source_url: registryUrl(input.packageName), observed_at: observedAt },
    versions: { scheme: "semver", latest_stable: latestStable, tracked_majors: tracked },
    unknowns,
  };
}

/** Recursively sort object keys so output JSON is byte-deterministic. */
export function sortDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (typeof value === "object" && value !== null) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortDeep((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

export function stableStringify(value: unknown): string {
  return `${JSON.stringify(sortDeep(value), null, 2)}\n`;
}

// --- .d.ts export surface -------------------------------------------------

const DECL_RE =
  /export\s+(?:declare\s+)?(?:abstract\s+)?(?:function|const|let|var|class|interface|type|enum|namespace)\s+([A-Za-z_$][\w$]*)/g;
const LIST_RE = /export\s*\{([^}]*)\}/g;
const DEFAULT_FN_RE = /export\s+default\s+(?:function|class)\s+([A-Za-z_$][\w$]*)/g;
const DEFAULT_RE = /export\s+default\b/;

/** Union of exported names across declaration files. Pure. */
export function collectDtsExports(files: Map<string, string>): string[] {
  const names = new Set<string>();
  for (const raw of files.values()) {
    const text = raw.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const match of text.matchAll(DECL_RE)) if (match[1]) names.add(match[1]);
    for (const match of text.matchAll(DEFAULT_FN_RE)) if (match[1]) names.add(match[1]);
    if (DEFAULT_RE.test(text)) names.add("default");
    for (const match of text.matchAll(LIST_RE)) {
      for (const part of (match[1] ?? "").split(",")) {
        const entry = part.trim().replace(/^type\s+/, "");
        if (entry === "") continue;
        const alias =
          entry
            .split(/\s+as\s+/)
            .at(-1)
            ?.trim() ?? "";
        if (/^[A-Za-z_$][\w$]*$/.test(alias)) names.add(alias);
      }
    }
  }
  return [...names].sort();
}

export function diffExports(
  before: string[],
  after: string[],
): {
  added: string[];
  removed: string[];
  unchanged_count: number;
} {
  const b = new Set(before);
  const a = new Set(after);
  return {
    added: [...a].filter((n) => !b.has(n)).sort(),
    removed: [...b].filter((n) => !a.has(n)).sort(),
    unchanged_count: [...a].filter((n) => b.has(n)).length,
  };
}

// --- entry-point .d.ts resolution (from package.json, data only) ----------

export type EntryResolutionVia = "exports" | "types" | "main" | "typesVersions";

export type ResolvedEntryDts = { entryFiles: string[]; resolvedVia: EntryResolutionVia };

const EXPORT_CONDITIONS = ["types", "import", "require", "default"] as const;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Normalize a package-relative path; null for empty/unsafe/wildcard paths. */
function normalizePkgPath(raw: string): string | null {
  const cleaned = raw.trim().replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\//, "");
  if (cleaned === "" || cleaned.includes("*")) return null;
  if (cleaned.split("/").includes("..")) return null;
  return cleaned;
}

function dtsCandidates(raw: string): string[] {
  const path = normalizePkgPath(raw);
  if (path === null) return [];
  const candidates: string[] = [];
  const push = (candidate: string): void => {
    if (!candidates.includes(candidate)) candidates.push(candidate);
  };
  if (/\.(d\.ts|d\.mts|d\.cts)$/.test(path)) push(path);
  const base = path.split("/").at(-1) ?? path;
  if (/\.(mjs|cjs|js|mts|cts|ts|jsx|tsx)$/.test(path)) {
    const stem = path.slice(0, path.length - base.length + base.lastIndexOf("."));
    push(`${stem}.d.ts`);
    if (path.endsWith(".mjs") || path.endsWith(".mts")) push(`${stem}.d.mts`);
    if (path.endsWith(".cjs") || path.endsWith(".cts")) push(`${stem}.d.cts`);
  } else if (!base.includes(".")) {
    push(`${path}.d.ts`);
  }
  return candidates;
}

/** Match candidates against the tarball file list, tar `package/` prefix aware. */
function matchEntryFiles(candidates: string[], byNormalized: Map<string, string>): string[] {
  const matched: string[] = [];
  for (const candidate of candidates) {
    const original =
      byNormalized.get(candidate) ??
      byNormalized.get(`package/${candidate}`) ??
      (candidate.startsWith("package/")
        ? byNormalized.get(candidate.slice("package/".length))
        : undefined);
    if (original !== undefined && !matched.includes(original)) matched.push(original);
    // First source that resolves wins: callers pass one source's candidates,
    // and only the first matching candidate per source is the entry file.
    if (matched.length > 0) break;
  }
  return matched;
}

/** Concrete candidate paths from an exports value, condition priority order. */
function collectExportsCandidates(value: unknown, out: string[]): void {
  if (typeof value === "string") {
    out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectExportsCandidates(item, out);
    return;
  }
  const record = asRecord(value);
  if (record === null) return;
  const keys = [
    ...EXPORT_CONDITIONS.filter((cond) => cond in record),
    ...Object.keys(record).filter((key) => !(EXPORT_CONDITIONS as readonly string[]).includes(key)),
  ];
  for (const key of keys) collectExportsCandidates(record[key], out);
}

/**
 * Resolve entry-point declaration files from a parsed package.json against a
 * tarball file list. Order: exports map ("." conditions types/import/
 * require/default, .d.ts or extension-swapped), top-level types/typings,
 * main swapped to .d.ts, then concrete typesVersions["*"] replacements.
 * Wildcard export patterns are skipped rather than expanded. Pure.
 */
export function resolveEntryDts(
  packageJson: unknown,
  fileList: Iterable<string>,
): ResolvedEntryDts | null {
  const pkg = asRecord(packageJson);
  if (pkg === null) return null;
  const byNormalized = new Map<string, string>();
  for (const file of fileList) {
    const normalized = normalizePkgPath(file);
    if (normalized !== null && !byNormalized.has(normalized)) byNormalized.set(normalized, file);
  }
  const resolveVia = (
    rawCandidates: string[],
    resolvedVia: EntryResolutionVia,
  ): ResolvedEntryDts | null => {
    const entryFiles = matchEntryFiles(rawCandidates.flatMap(dtsCandidates), byNormalized);
    return entryFiles.length > 0 ? { entryFiles, resolvedVia } : null;
  };

  const exportsField = pkg["exports"];
  const exportsRecord = asRecord(exportsField);
  if (exportsRecord !== null && "." in exportsRecord) {
    const raw: string[] = [];
    collectExportsCandidates(exportsRecord["."], raw);
    const resolved = resolveVia(raw, "exports");
    if (resolved) return resolved;
  } else if (exportsRecord !== null) {
    // Bare conditions object (no subpaths); a subpath-only map without "."
    // (wildcards included) is skipped and resolution falls through.
    if (EXPORT_CONDITIONS.some((cond) => cond in exportsRecord)) {
      const raw: string[] = [];
      collectExportsCandidates(exportsRecord, raw);
      const resolved = resolveVia(raw, "exports");
      if (resolved) return resolved;
    }
  } else if (typeof exportsField === "string" || Array.isArray(exportsField)) {
    const raw: string[] = [];
    collectExportsCandidates(exportsField, raw);
    const resolved = resolveVia(raw, "exports");
    if (resolved) return resolved;
  }

  for (const field of ["types", "typings"] as const) {
    const value = pkg[field];
    if (typeof value === "string") {
      const resolved = resolveVia([value], "types");
      if (resolved) return resolved;
    }
  }

  if (typeof pkg["main"] === "string") {
    const resolved = resolveVia([pkg["main"]], "main");
    if (resolved) return resolved;
  }

  const starMapping = asRecord(pkg["typesVersions"])?.["*"];
  const starRecord = asRecord(starMapping);
  if (starRecord !== null) {
    const raw: string[] = [];
    for (const value of Object.values(starRecord)) {
      if (typeof value === "string") raw.push(value);
      else if (Array.isArray(value)) {
        for (const item of value) if (typeof item === "string") raw.push(item);
      }
    }
    const resolved = resolveVia(raw, "typesVersions");
    if (resolved) return resolved;
  }

  return null;
}

// --- tarball handling (untrusted content, data only) -----------------------

function cString(buf: Buffer, start: number, length: number): string {
  const slice = buf.subarray(start, start + length);
  const end = slice.indexOf(0);
  return slice.subarray(0, end < 0 ? slice.length : end).toString("utf8");
}

export function isSafeTarEntryName(name: string): boolean {
  if (name.startsWith("/") || /^[A-Za-z]:[\\/]/.test(name)) return false;
  return !name.split(/[\\/]/).includes("..");
}

function parsePaxPath(data: Buffer): string | null {
  let rest = data.toString("utf8");
  while (rest.length > 0) {
    const space = rest.indexOf(" ");
    if (space < 0) break;
    const len = Number(rest.slice(0, space));
    if (!Number.isInteger(len) || len <= 0 || len > rest.length) break;
    const body = rest.slice(space + 1, len - 1);
    const eq = body.indexOf("=");
    if (eq > 0 && body.slice(0, eq) === "path") return body.slice(eq + 1);
    rest = rest.slice(len);
  }
  return null;
}

const MAX_PACKAGE_JSON_BYTES = 1024 * 1024;

function isRootPackageJsonName(name: string): boolean {
  const normalized = name.replace(/^\.\//, "");
  return normalized === "package.json" || normalized === "package/package.json";
}

function parseTarFiles(tarBuffer: Buffer, include: (name: string) => boolean): Map<string, string> {
  const files = new Map<string, string>();
  let pendingName: string | null = null;
  let totalBytes = 0;
  let offset = 0;
  while (offset + 512 <= tarBuffer.length) {
    const header = tarBuffer.subarray(offset, offset + 512);
    if (header.every((byte) => byte === 0)) break;
    let name = cString(header, 0, 100);
    if (cString(header, 257, 6).startsWith("ustar")) {
      const prefix = cString(header, 345, 155);
      if (prefix !== "") name = `${prefix}/${name}`;
    }
    const sizeRaw = cString(header, 124, 12).trim();
    const size = sizeRaw === "" ? 0 : Number.parseInt(sizeRaw, 8);
    if (!Number.isFinite(size) || size < 0) throw new Error(`bad tar entry size for ${name}`);
    if (offset + 512 + size > tarBuffer.length) {
      throw new Error(
        `truncated tar entry ${name}: declares ${size} bytes but only ${Math.max(0, tarBuffer.length - (offset + 512))} remain`,
      );
    }
    const type = String.fromCharCode(header[156] ?? 48);
    const data = tarBuffer.subarray(offset + 512, offset + 512 + size);
    offset += 512 + Math.ceil(size / 512) * 512;
    if (type === "L") {
      pendingName = data.toString("utf8").split("\0")[0] ?? null;
      continue;
    }
    if (type === "x" || type === "g") {
      pendingName = parsePaxPath(Buffer.from(data));
      continue;
    }
    const entryName = pendingName ?? name;
    pendingName = null;
    if (entryName === "") continue;
    if (!isSafeTarEntryName(entryName))
      throw new Error(`unsafe tar entry path rejected: ${entryName}`);
    if ((type === "0" || type === "" || type === "\0") && include(entryName)) {
      if (entryName.endsWith(".d.ts")) {
        totalBytes += data.length;
        if (totalBytes > MAX_DTS_BYTES) throw new Error("declaration payload exceeds 100MB cap");
      } else if (data.length > MAX_PACKAGE_JSON_BYTES) {
        continue;
      }
      files.set(entryName.replace(/^\.\//, ""), data.toString("utf8"));
    }
  }
  return files;
}

/** Parse a tar buffer in memory; returns only *.d.ts regular-file contents. */
export function extractDtsFiles(tarBuffer: Buffer): Map<string, string> {
  return parseTarFiles(tarBuffer, (name) => name.endsWith(".d.ts"));
}

/** Parse a tar buffer's root package.json in memory; null when absent/invalid. */
export function extractPackageJson(tarBuffer: Buffer): unknown {
  const files = parseTarFiles(tarBuffer, isRootPackageJsonName);
  const raw = [...files.values()][0];
  if (raw === undefined) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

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
 * rejected up front; otherwise the stream is consumed chunk by chunk and
 * the reader is cancelled as soon as the cap would be exceeded, so an
 * oversize body is never buffered in full first.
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
      throw new Error(`${label} content-length ${declared} exceeds cap ${cap} bytes`);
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
 * each hop re-checked against the https registry.npmjs.org allowlist, and
 * every fetch bounded by a timeout signal.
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

/** Gunzip under an explicit output cap; oversize output is a clear error. */
export function gunzipCapped(data: Buffer, cap: number): Buffer {
  try {
    const out = gunzipSync(data, { maxOutputLength: cap });
    if (out.length > cap) throw new Error(`decompressed tarball exceeds ${cap} byte cap`);
    return out;
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("decompressed tarball exceeds")) {
      throw error;
    }
    const code = (error as { code?: unknown } | null)?.code;
    const message = error instanceof Error ? error.message : "";
    if (
      code === "ERR_BUFFER_TOO_LARGE" ||
      code === "ERR_OUT_OF_RANGE" ||
      message.includes("maxOutputLength")
    ) {
      throw new Error(`decompressed tarball exceeds ${cap} byte cap`);
    }
    throw error;
  }
}

function tarballUrlFor(packument: NpmPackument, version: string): string {
  const tarball = packument.versions?.[version]?.dist?.tarball;
  if (typeof tarball !== "string" || tarball === "")
    throw new Error(`no dist.tarball for version ${version}`);
  if (!isAllowedTarballUrl(tarball)) {
    throw new Error(
      `refusing non-allowlisted tarball URL: only https://registry.npmjs.org tarballs are fetched (got ${tarball})`,
    );
  }
  return tarball;
}

export type SideResolutionVia = EntryResolutionVia | "fallback-union";

async function exportsForVersion(
  packument: NpmPackument,
  version: string,
  fetchFn: FetchLike,
): Promise<{
  exports: string[];
  dts_file_count: number;
  tarball_url: string;
  resolved_via: SideResolutionVia;
  entry_files_count: number;
}> {
  const url = tarballUrlFor(packument, version);
  const compressed = await downloadTarballCapped(url, fetchFn, MAX_TARBALL_BYTES);
  mkdirSync(TEMP_ROOT, { recursive: true });
  const dir = mkdtempSync(join(TEMP_ROOT, "version-delta-"));
  try {
    const staged = join(dir, "package.tgz");
    writeFileSync(staged, compressed);
    // `tar -tzf` listing only, as a cross-check; never extract or execute.
    // Fail closed on any cross-check failure except ENOENT (no tar binary
    // on PATH), where the in-memory parser below remains authoritative.
    try {
      const listing = execFileSync("tar", ["-tzf", staged], { encoding: "utf8", timeout: 30_000 });
      for (const entry of listing.split("\n")) {
        if (entry !== "" && !isSafeTarEntryName(entry))
          throw new Error(`unsafe tar entry path rejected: ${entry}`);
      }
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("unsafe tar")) throw error;
      const code = (error as { code?: unknown } | null)?.code;
      if (code !== "ENOENT") {
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(`tar -tzf cross-check failed for ${url}: ${detail}`);
      }
    }
    const tarBuffer = gunzipCapped(compressed, MAX_DTS_BYTES);
    const allFiles = parseTarFiles(
      tarBuffer,
      (name) => name.endsWith(".d.ts") || isRootPackageJsonName(name),
    );
    const files = new Map([...allFiles].filter(([name]) => name.endsWith(".d.ts")));
    const rawPackageJson = [...allFiles].find(([name]) => isRootPackageJsonName(name))?.[1];
    let packageJson: unknown = null;
    if (rawPackageJson !== undefined) {
      try {
        packageJson = JSON.parse(rawPackageJson) as unknown;
      } catch {
        packageJson = null;
      }
    }
    const resolved = packageJson !== null ? resolveEntryDts(packageJson, files.keys()) : null;
    if (resolved !== null) {
      const entryFiles = new Map(
        resolved.entryFiles
          .map((name): [string, string] | null => {
            const content = files.get(name);
            return content === undefined ? null : [name, content];
          })
          .filter((entry): entry is [string, string] => entry !== null),
      );
      return {
        exports: collectDtsExports(entryFiles),
        dts_file_count: files.size,
        tarball_url: url,
        resolved_via: resolved.resolvedVia,
        entry_files_count: entryFiles.size,
      };
    }
    return {
      exports: collectDtsExports(files),
      dts_file_count: files.size,
      tarball_url: url,
      resolved_via: "fallback-union",
      entry_files_count: 0,
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export type ApiDiffReport = {
  package: string;
  from_version: string;
  to_version: string;
  from: {
    exports_count: number;
    dts_file_count: number;
    tarball_url: string;
    resolved_via: SideResolutionVia;
    entry_files_count: number;
  };
  to: {
    exports_count: number;
    dts_file_count: number;
    tarball_url: string;
    resolved_via: SideResolutionVia;
    entry_files_count: number;
  };
  added: string[];
  removed: string[];
  unchanged_count: number;
  resolved_via: SideResolutionVia | "mixed";
  entry_files_count: number;
  note: string;
};

export async function apiDiff(spec: ApiDiffSpec, fetchFn: FetchLike): Promise<ApiDiffReport> {
  const packument = await fetchPackument(spec.pkg, fetchFn);
  const before = await exportsForVersion(packument, spec.from, fetchFn);
  const after = await exportsForVersion(packument, spec.to, fetchFn);
  const diff = diffExports(before.exports, after.exports);
  const describeSide = (side: ApiDiffReport["from"]): string =>
    side.resolved_via === "fallback-union"
      ? "fallback-union (union across all .d.ts files)"
      : `${side.resolved_via} entrypoint (${side.entry_files_count} file(s))`;
  const fromSide: ApiDiffReport["from"] = {
    exports_count: before.exports.length,
    dts_file_count: before.dts_file_count,
    tarball_url: before.tarball_url,
    resolved_via: before.resolved_via,
    entry_files_count: before.entry_files_count,
  };
  const toSide: ApiDiffReport["to"] = {
    exports_count: after.exports.length,
    dts_file_count: after.dts_file_count,
    tarball_url: after.tarball_url,
    resolved_via: after.resolved_via,
    entry_files_count: after.entry_files_count,
  };
  return {
    package: spec.pkg,
    from_version: spec.from,
    to_version: spec.to,
    from: fromSide,
    to: toSide,
    added: diff.added,
    removed: diff.removed,
    unchanged_count: diff.unchanged_count,
    resolved_via: before.resolved_via === after.resolved_via ? before.resolved_via : "mixed",
    entry_files_count: before.entry_files_count + after.entry_files_count,
    note: `export names collected per version: from ${describeSide(fromSide)}; to ${describeSide(toSide)}. Entrypoint mode collects entry .d.ts files only (v1): re-export targets, including star re-exports, are not followed, so counts can understate the public surface when the entry file is a barrel`,
  };
}

// --- main ------------------------------------------------------------------

function countById(lines: { members?: { id: string }[] }[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of lines) {
    for (const id of new Set((item.members ?? []).map((m) => m.id))) {
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

function countEvalIds(lines: string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const line of lines) {
    if (line.trim() === "") continue;
    const parsed = JSON.parse(line) as { expected_ids?: string[] };
    for (const id of new Set(parsed.expected_ids ?? [])) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return counts;
}

export async function main(
  argv: string[] = process.argv.slice(2),
  fetchFn: FetchLike = fetch,
): Promise<void> {
  const args = parseArgs(argv);
  const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as CatalogRecord[];
  const collections = JSON.parse(readFileSync("generated/indexes/collections.json", "utf8")) as {
    members?: { id: string }[];
  }[];
  const evalCounts = new Map<string, number>();
  for (const path of ["evals/queries.jsonl", "evals/tasks.jsonl"]) {
    for (const [id, n] of countEvalIds(readFileSync(path, "utf8").split("\n"))) {
      evalCounts.set(id, (evalCounts.get(id) ?? 0) + n);
    }
  }
  const candidates = selectCandidates(records, countById(collections), evalCounts, args.limit);

  const drafts: VersionDraft[] = [];
  const errors: { record_id: string; package_name: string; error: string }[] = [];
  for (const candidate of candidates) {
    try {
      const packument = await fetchPackument(candidate.packageName, fetchFn);
      drafts.push(
        buildDraft({
          recordId: candidate.record.id,
          packageName: candidate.packageName,
          tier: candidate.tier,
          collectionCount: candidate.collectionCount,
          evalCount: candidate.evalCount,
          packument,
          observedAt: args.asOf,
        }),
      );
    } catch (error) {
      errors.push({
        record_id: candidate.record.id,
        package_name: candidate.packageName,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  let apiDiffReport: ApiDiffReport | null = null;
  let apiDiffError: string | null = null;
  if (args.apiDiff) {
    try {
      apiDiffReport = await apiDiff(args.apiDiff, fetchFn);
    } catch (error) {
      apiDiffError = error instanceof Error ? error.message : String(error);
    }
  }

  const payload = {
    observed_at: args.asOf,
    limit: args.limit,
    selection: {
      catalog_records: records.length,
      selected: candidates.length,
      drafted: drafts.length,
      failed: errors.length,
    },
    drafts,
    errors,
    api_diff: apiDiffReport,
    ...(apiDiffError ? { api_diff_error: apiDiffError } : {}),
  };
  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, "version-drafts.json");
  writeFileSync(outPath, stableStringify(payload));
  process.stdout.write(
    `selected ${candidates.length} drafted ${drafts.length} failed ${errors.length} -> ${outPath}\n`,
  );
  for (const draft of drafts) {
    process.stdout.write(
      `DRAFT ${draft.record_id} ${draft.package_name} majors=${draft.versions.tracked_majors.length} latest=${draft.versions.latest_stable}\n`,
    );
  }
  if (apiDiffReport) {
    process.stdout.write(
      `API-DIFF ${apiDiffReport.package}@${apiDiffReport.from_version}..${apiDiffReport.to_version} added=${apiDiffReport.added.length} removed=${apiDiffReport.removed.length} unchanged=${apiDiffReport.unchanged_count} via=${apiDiffReport.resolved_via}\n`,
    );
  }
  if (apiDiffError) {
    process.stderr.write(`api-diff failed: ${apiDiffError}\n`);
    process.exitCode = 1;
  }
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    process.stderr.write(`error: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
