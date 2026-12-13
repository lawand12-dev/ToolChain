#!/usr/bin/env node
/**
 * Targeted `versions.latest_stable` drafts for currently unpinned records
 * (staging only).
 *
 * Reads `generated/catalog.json` read-only and recomputes the unpinned set
 * the same way `catalog-core` `classifyRecord` does: a record is pinned
 * when `versions.scheme === "unversioned"` or `versions.latest_stable` is
 * set, so unpinned means scheme != "unversioned" and no latest_stable.
 * Only sourced ecosystems are fetched (sequentially, with a timeout):
 * npm (`dist-tags.latest`, falling back to the highest stable version key
 * when the dist-tag is a prerelease), PyPI (`info.version`, numeric dotted
 * only), and crates.io (`crate.max_stable_version`, falling back to
 * `crate.newest_version` only when it also looks stable). Every other
 * unpinned record is counted/listed as no-source with no draft — versions
 * are never invented and the scheme is never flipped here.
 *
 * Writes `staging/latest-stable-targeted/<observed_at>.json` (a fresh
 * snapshot each run, drafts keyed registry-style with a single
 * `versions.latest_stable` field). Never mutates `knowledge/resources/`
 * or `generated/`; apply via `scripts/apply-staging-drafts.ts`.
 *
 * Usage: npx tsx scripts/draft-latest-stable.ts [--limit N] [--out DIR]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export const CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_LIMIT = 500;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/latest-stable-targeted";
export const FETCH_TIMEOUT_MS = 15_000;
/** crates.io requires a meaningful User-Agent; no real contact address is known. */
export const CRATES_USER_AGENT = "toolchain-catalog-backfill (contact: user)";
export const DEFAULT_USER_AGENT = "toolchain-catalog-backfill/0.1";
/** Normalized (lowercased, trimmed) `spec.package_ecosystem` values for crates records. */
export const CRATES_ECOSYSTEMS: readonly string[] = ["crates.io", "cargo", "crates"];

export type FetchResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<FetchResponse>;

export type SourceKind = "npm" | "pypi" | "crates" | "none";

export type DraftField = {
  before: unknown;
  draft_after: unknown;
  evidence_note: string;
};

export type DraftEntry = {
  record_id: string;
  package_name: string;
  observed_at: string;
  source_url: string;
  fields: { "versions.latest_stable": DraftField };
};

export type DraftError = {
  record_id: string;
  package_name: string;
  source_url: string;
  reason: string;
};

export type RunSummary = {
  observed_at: string;
  limit: number;
  unpinned_total: number;
  census_by_ecosystem: Record<string, number>;
  census_by_kind: Record<string, number>;
  sourced_total: number;
  no_source_count: number;
  no_source_ids: string[];
  selected: number;
  succeeded: number;
  failed: number;
  drafted: { versions_latest_stable: number };
  drafted_by_ecosystem: Record<string, number>;
  skipped_no_stable_ids: string[];
};

export type LatestStableFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary;
  runs: RunSummary[];
  drafts: DraftEntry[];
  errors: DraftError[];
};

export type CliArgs = {
  limit: number;
  outDir: string;
  help: boolean;
};

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  let raw = err instanceof Error ? err.message : String(err);
  const cause = err instanceof Error ? (err as Error & { cause?: unknown }).cause : undefined;
  if (cause instanceof Error && cause.message && cause.message !== raw) {
    raw = `${raw}: ${cause.message}`;
  }
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

function packageName(record: CatalogRecord): string | null {
  return nonEmptyString(record.spec?.["package_name"]);
}

function ecosystemOf(record: CatalogRecord): string {
  return nonEmptyString(record.spec?.["package_ecosystem"]) ?? "(none)";
}

/** Record kind: the id prefix before the first ":" (tech / resource / mcp / ...). */
export function kindOf(record: CatalogRecord): string {
  const prefix = nonEmptyString(record.id)?.split(":")[0];
  return prefix && prefix.length > 0 ? prefix : "(none)";
}

/**
 * True when a record is version_unpinned: scheme is not "unversioned" and
 * no latest_stable is set. Mirrors `classifyRecord` in catalog-core.
 */
export function isUnpinned(record: CatalogRecord): boolean {
  const scheme = nonEmptyString(record.versions?.scheme) ?? "";
  return scheme !== "unversioned" && nonEmptyString(record.versions?.latest_stable) === null;
}

/** All unpinned records, sorted by id for deterministic fetch/file order. */
export function enumerateUnpinned(records: CatalogRecord[]): CatalogRecord[] {
  return records.filter(isUnpinned).sort((a, b) => compareStrings(a.id, b.id));
}

function countBy(
  records: CatalogRecord[],
  keyOf: (record: CatalogRecord) => string,
): Record<string, number> {
  const counts = new Map<string, number>();
  for (const record of records) {
    const key = keyOf(record);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Object.fromEntries(
    [...counts.entries()].sort((a, b) => b[1] - a[1] || compareStrings(a[0], b[0])),
  );
}

/** Census of unpinned records by raw `spec.package_ecosystem` and by id kind. */
export function censusUnpinned(records: CatalogRecord[]): {
  byEcosystem: Record<string, number>;
  byKind: Record<string, number>;
} {
  const unpinned = enumerateUnpinned(records);
  return {
    byEcosystem: countBy(unpinned, ecosystemOf),
    byKind: countBy(unpinned, kindOf),
  };
}

/** Sourced registry for a record, from its normalized package_ecosystem. */
export function sourceKindOf(record: CatalogRecord): SourceKind {
  const ecosystem = nonEmptyString(record.spec?.["package_ecosystem"])?.toLowerCase();
  if (ecosystem === "npm") return "npm";
  if (ecosystem === "pypi") return "pypi";
  if (ecosystem !== undefined && CRATES_ECOSYSTEMS.includes(ecosystem)) return "crates";
  return "none";
}

/** Build the public npm registry document URL for a package name (scoped names encoded). */
export function registryUrl(packageName: string): string {
  return `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
}

/** Build the public PyPI JSON API URL for a package name as stored (only URL-encoded). */
export function pypiUrl(packageName: string): string {
  return `https://pypi.org/pypi/${encodeURIComponent(packageName)}/json`;
}

/** Build the public crates.io API document URL for a crate name. */
export function cratesUrl(packageName: string): string {
  return `https://crates.io/api/v1/crates/${encodeURIComponent(packageName)}`;
}

export function sourceUrlFor(kind: SourceKind, name: string): string | null {
  if (kind === "npm") return registryUrl(name);
  if (kind === "pypi") return pypiUrl(name);
  if (kind === "crates") return cratesUrl(name);
  return null;
}

function stableTuple(version: string): [number, number, number] | null {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

function compareTuples(a: [number, number, number], b: [number, number, number]): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

/** Highest stable X.Y.Z among npm `versions` keys, or null when none is stable. */
export function highestStableVersion(doc: Record<string, unknown>): string | null {
  const versions = doc["versions"];
  if (!isRecord(versions)) return null;
  let best: { version: string; tuple: [number, number, number] } | null = null;
  for (const version of Object.keys(versions)) {
    const tuple = stableTuple(version);
    if (!tuple) continue;
    if (!best || compareTuples(tuple, best.tuple) > 0) best = { version, tuple };
  }
  return best?.version ?? null;
}

/**
 * Numeric-dotted-only versions (e.g. `1`, `1.2`, `2024.10.3`) are the only
 * ones drafted for PyPI/crates fallback: any letter, `-`, `+`, or epoch
 * marker (a/b/rc/alpha/beta/dev/pre/post suffixes included) rejects it.
 */
export function isNumericDottedVersion(version: string): boolean {
  return /^\d+(\.\d+)*$/.test(version);
}

export type DerivedLatest = { version: string; evidence_note: string };

function deriveNpmLatest(doc: Record<string, unknown>): DerivedLatest | null {
  const distTags = doc["dist-tags"];
  const latestTag = isRecord(distTags) ? nonEmptyString(distTags["latest"]) : null;
  if (latestTag && stableTuple(latestTag)) {
    return {
      version: latestTag,
      evidence_note: `npm registry dist-tags.latest: "${latestTag}"`,
    };
  }
  if (latestTag) {
    // Prerelease/unparseable dist-tag is never latest_stable; draft the
    // highest stable version key instead (review note flags the skip).
    const fallback = highestStableVersion(doc);
    if (fallback) {
      return {
        version: fallback,
        evidence_note:
          `review: npm registry dist-tags.latest "${latestTag}" is not a stable release ` +
          `and is not drafted as latest_stable; highest stable version "${fallback}" drafted for review`,
      };
    }
  }
  return null;
}

function derivePypiLatest(doc: Record<string, unknown>): DerivedLatest | null {
  const info = doc["info"];
  if (!isRecord(info)) return null;
  const version = nonEmptyString(info["version"]);
  if (!version || !isNumericDottedVersion(version)) return null;
  return {
    version,
    evidence_note: `pypi info.version: "${version}" (numeric dotted only; prerelease markers skipped)`,
  };
}

function deriveCratesLatest(doc: Record<string, unknown>): DerivedLatest | null {
  const crate = isRecord(doc["crate"]) ? doc["crate"] : doc;
  const maxStable = nonEmptyString(crate["max_stable_version"]);
  if (maxStable && isNumericDottedVersion(maxStable)) {
    return {
      version: maxStable,
      evidence_note: `crates.io crate.max_stable_version: "${maxStable}"`,
    };
  }
  const newest = nonEmptyString(crate["newest_version"]);
  if (newest && isNumericDottedVersion(newest)) {
    return {
      version: newest,
      evidence_note: `crates.io crate.newest_version: "${newest}" (max_stable_version unavailable or not stable-looking)`,
    };
  }
  return null;
}

/** Derive the latest-stable candidate for a sourced record, or null (no draft). */
export function deriveLatestStable(kind: SourceKind, docRaw: unknown): DerivedLatest | null {
  if (!isRecord(docRaw)) return null;
  if (kind === "npm") return deriveNpmLatest(docRaw);
  if (kind === "pypi") return derivePypiLatest(docRaw);
  if (kind === "crates") return deriveCratesLatest(docRaw);
  return null;
}

/**
 * Build one staging draft entry from a record + registry document, or null
 * when the document yields no stable version (caller records a no-stable
 * skip; nothing is guessed).
 */
export function buildDraft(
  record: CatalogRecord,
  docRaw: unknown,
  observedAt: string,
): DraftEntry | null {
  const kind = sourceKindOf(record);
  const name = packageName(record);
  const sourceUrl = kind === "none" || !name ? null : sourceUrlFor(kind, name);
  if (!sourceUrl || !name) return null;
  const derived = deriveLatestStable(kind, docRaw);
  if (!derived) return null;
  return {
    record_id: record.id,
    package_name: name,
    observed_at: observedAt,
    source_url: sourceUrl,
    fields: {
      "versions.latest_stable": {
        before: record.versions?.latest_stable ?? null,
        draft_after: derived.version,
        evidence_note: derived.evidence_note,
      },
    },
  };
}

type SourcedCandidate = { record: CatalogRecord; kind: SourceKind; name: string };

function partitionUnpinned(records: CatalogRecord[]): {
  sourced: SourcedCandidate[];
  noSourceIds: string[];
} {
  const sourced: SourcedCandidate[] = [];
  const noSourceIds: string[] = [];
  for (const record of enumerateUnpinned(records)) {
    const kind = sourceKindOf(record);
    const name = packageName(record);
    if (kind === "none" || !name) {
      noSourceIds.push(record.id);
    } else {
      sourced.push({ record, kind, name });
    }
  }
  return { sourced, noSourceIds };
}

/**
 * Fetch sourced registries sequentially (no parallel burst) in id order and
 * build drafts. Per-record failures land in `errors` and never abort the
 * run; a fetched document with no stable version lands in
 * `summary.skipped_no_stable_ids` with no draft.
 */
export async function collectDrafts(
  records: CatalogRecord[],
  options: { fetchFn: FetchFn; limit?: number; observedAt: string },
): Promise<{ file: LatestStableFile }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const census = censusUnpinned(records);
  const { sourced, noSourceIds } = partitionUnpinned(records);
  const selected = sourced.slice(0, capped);

  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];
  const skippedNoStable: string[] = [];
  const draftedByEcosystem = new Map<string, number>();

  for (const candidate of selected) {
    const { record, kind, name } = candidate;
    const sourceUrl = sourceUrlFor(kind, name) as string;
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": kind === "crates" ? CRATES_USER_AGENT : DEFAULT_USER_AGENT,
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      const draft = buildDraft(record, doc, options.observedAt);
      if (!draft) {
        skippedNoStable.push(record.id);
        continue;
      }
      drafts.push(draft);
      const ecosystem = ecosystemOf(record);
      draftedByEcosystem.set(ecosystem, (draftedByEcosystem.get(ecosystem) ?? 0) + 1);
    } catch (err) {
      errors.push({
        record_id: record.id,
        package_name: name,
        source_url: sourceUrl,
        reason: persistedErrorReason(err),
      });
    }
  }

  drafts.sort((a, b) => compareStrings(a.record_id, b.record_id));
  errors.sort((a, b) => compareStrings(a.record_id, b.record_id));
  skippedNoStable.sort(compareStrings);

  const summary: RunSummary = {
    observed_at: options.observedAt,
    limit: capped,
    unpinned_total: sourced.length + noSourceIds.length,
    census_by_ecosystem: census.byEcosystem,
    census_by_kind: census.byKind,
    sourced_total: sourced.length,
    no_source_count: noSourceIds.length,
    no_source_ids: [...noSourceIds].sort(compareStrings),
    selected: selected.length,
    succeeded: drafts.length,
    failed: errors.length,
    drafted: { versions_latest_stable: drafts.length },
    drafted_by_ecosystem: Object.fromEntries(
      [...draftedByEcosystem.entries()].sort((a, b) => compareStrings(a[0], b[0])),
    ),
    skipped_no_stable_ids: skippedNoStable,
  };

  return {
    file: {
      observed_at: options.observedAt,
      source:
        "npm registry (registry.npmjs.org), PyPI JSON API (pypi.org), crates.io API (crates.io/api/v1/crates)",
      generated_by: "scripts/draft-latest-stable.ts",
      summary,
      runs: [summary],
      drafts,
      errors,
    },
  };
}

export type RunExitDecision = {
  exitCode: 0 | 1;
  partial: boolean;
  message: string | null;
};

/**
 * Exit decision: 1 only when every fetch failed (failed > 0 and no drafts
 * succeeded); partial success exits 0 with a warning message.
 */
export function runExitDecision(
  summary: Pick<RunSummary, "succeeded" | "failed">,
): RunExitDecision {
  if (summary.failed <= 0) return { exitCode: 0, partial: false, message: null };
  if (summary.succeeded <= 0) {
    return {
      exitCode: 1,
      partial: false,
      message: `all ${summary.failed} fetch(es) failed and no drafts were produced`,
    };
  }
  return {
    exitCode: 0,
    partial: true,
    message: `warning: partial success: ${summary.succeeded} succeeded, ${summary.failed} failed`,
  };
}

function flagValue(
  argv: string[],
  index: number,
  flag: string,
  inline: string | undefined,
): string {
  if (inline !== undefined) return inline;
  const next = argv[index + 1];
  if (next === undefined) throw new Error(`${flag} requires a value`);
  return next;
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = { limit: DEFAULT_LIMIT, outDir: DEFAULT_OUT_DIR, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] as string;
    const eq = arg.indexOf("=");
    const flag = eq >= 0 ? arg.slice(0, eq) : arg;
    const inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    switch (flag) {
      case "--limit": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 1) {
          throw new Error(`--limit must be a positive integer (got ${raw})`);
        }
        args.limit = Math.min(value, MAX_LIMIT);
        break;
      }
      case "--out": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--out requires a non-empty directory");
        args.outDir = raw;
        break;
      }
      case "--help":
      case "-h":
        args.help = true;
        break;
      default:
        throw new Error(`unknown argument: ${arg}`);
    }
  }
  return args;
}

const USAGE = `Usage: npx tsx scripts/draft-latest-stable.ts [--limit N] [--out DIR]

Reads ${CATALOG_PATH}, recomputes version_unpinned records (scheme !=
"unversioned" and no versions.latest_stable), fetches npm / PyPI / crates.io
sequentially for sourced ecosystems only, and writes staging drafts to
<out>/<observed_at>.json for human review. Unpinned records with no sourced
ecosystem are listed in summary.no_source_ids with no draft.
Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.

Options:
  --limit <N>   Max sourced records to fetch (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>   Output directory (default ${DEFAULT_OUT_DIR})
  --help        Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }

  const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
  const observedAt = new Date().toISOString().slice(0, 10);
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { file } = await collectDrafts(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    observedAt,
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${observedAt}.json`);
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const { summary } = file;
  const lines = [
    `observed_at ${observedAt}`,
    `unpinned    ${summary.unpinned_total} (sourced ${summary.sourced_total}, no-source ${summary.no_source_count})`,
    `census_ecosystem ${JSON.stringify(summary.census_by_ecosystem)}`,
    `census_kind ${JSON.stringify(summary.census_by_kind)}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `drafted versions_latest_stable=${summary.drafted.versions_latest_stable} by_ecosystem=${JSON.stringify(summary.drafted_by_ecosystem)}`,
    `skipped_no_stable ${summary.skipped_no_stable_ids.length}`,
    `file        ${outPath}`,
  ];
  for (const error of file.errors) {
    lines.push(`error ${error.record_id} (${error.package_name}): ${error.reason}`);
  }
  process.stdout.write(`${lines.join("\n")}\n`);

  const decision = runExitDecision(summary);
  if (decision.message) process.stderr.write(`${decision.message}\n`);
  if (decision.exitCode !== 0) process.exitCode = decision.exitCode;
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((err: unknown) => {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
}
