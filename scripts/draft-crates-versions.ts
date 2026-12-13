#!/usr/bin/env node
/**
 * crates.io version drafts: tracked majors and latest stable (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records with a crates
 * identity (`spec.package_name` under a crates-ish `package_ecosystem`, or
 * `external_ids.crates_crate`) that still miss `versions.tracked_majors`
 * and/or `versions.latest_stable`, ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via `catalog-core` `rankTargets`),
 * fetches each crate's versions and crate document from `crates.io`
 * sequentially, and writes sourced drafts to
 * `staging/crates-versions/<observed_at>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates `knowledge/resources/`
 * or `generated/`.
 *
 * Derivation rules (nothing guessed):
 * - Tracked majors come only from numeric-dotted stable versions
 *   (`\d+(\.\d+)+`); prereleases (containing `-`) and non-numeric versions
 *   are ignored. `released_at` is the earliest `created_at` date in the
 *   major. Status is `current` for the major of `crate.max_stable_version`
 *   (when itself numeric-dotted stable) and `unknown` otherwise — support
 *   status is not derivable from crates.io metadata.
 * - `latest_stable` is drafted only when `crate.max_stable_version` is
 *   numeric-dotted stable and the record still misses it.
 *
 * Usage: npx tsx scripts/draft-crates-versions.ts [--limit N] [--out DIR] [--as-of DATE]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import {
  buildPopularity,
  classifyRecord,
  type PopularityCounts,
  rankTargets,
} from "../packages/catalog-core/src/perfect.js";

export const CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_LIMIT = 200;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/crates-versions";
export const TIMEOUT_MS = 30_000;
export const FETCH_TIMEOUT_MS = TIMEOUT_MS;
/** crates.io requires a meaningful User-Agent header on API requests. */
export const USER_AGENT = "toolchain-crates-versions/0.1";

export type CratesFieldKey = "versions.tracked_majors" | "versions.latest_stable";

export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };
export type DraftFields = Partial<Record<CratesFieldKey, DraftField>>;

export type DraftEntry = {
  record_id: string;
  package_name: string;
  observed_at: string;
  source_url: string;
  fields: DraftFields;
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
  selected: number;
  succeeded: number;
  failed: number;
  drafted: {
    versions_tracked_majors: number;
    versions_latest_stable: number;
  };
};

export type CratesVersionsFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary | null;
  runs: RunSummary[];
  drafts: DraftEntry[];
  errors: DraftError[];
};

export type CliArgs = { limit: number; outDir: string; asOf: string; help: boolean };

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;

export type DraftMajor = { major: string; status: string; released_at: string | null };

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Numeric-dotted stable version only (`1.2`, `1.2.3`, ...); no prerelease. */
export function stableNumericVersion(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  return /^\d+(?:\.\d+)+$/.test(text) ? text : null;
}

function majorOf(version: string): string {
  return version.split(".")[0] ?? version;
}

function dateOnly(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(text);
  return match?.[1] ?? null;
}

function versionsList(versionsDoc: unknown): unknown[] {
  if (Array.isArray(versionsDoc)) return versionsDoc;
  if (isRecord(versionsDoc) && Array.isArray(versionsDoc["versions"])) {
    return versionsDoc["versions"];
  }
  return [];
}

/**
 * Tracked majors from a crates.io versions document (or bare versions
 * array): numeric-dotted stable `num` values only, grouped by first
 * component. `released_at` is the earliest `created_at` date among the
 * major's stable versions. Status is `current` for the major of
 * `maxStableVersion` (when numeric-dotted stable), else `unknown`.
 */
export function deriveTrackedMajors(versionsDoc: unknown, maxStableVersion: unknown): DraftMajor[] {
  const latestStable = stableNumericVersion(maxStableVersion);
  const latestMajor = latestStable ? majorOf(latestStable) : null;
  const byMajor = new Map<string, string[]>();
  for (const entry of versionsList(versionsDoc)) {
    if (!isRecord(entry)) continue;
    const num = stableNumericVersion(entry["num"]);
    if (!num) continue;
    const major = majorOf(num);
    const dates = byMajor.get(major) ?? [];
    const date = dateOnly(entry["created_at"]);
    if (date) dates.push(date);
    byMajor.set(major, dates);
  }
  return [...byMajor.entries()]
    .sort(([a], [b]) => Number(a) - Number(b) || compareStrings(a, b))
    .map(([major, dates]) => {
      dates.sort();
      return {
        major,
        status: latestMajor === major ? "current" : "unknown",
        released_at: dates[0] ?? null,
      };
    });
}

export const deriveCratesTrackedMajors = deriveTrackedMajors;

const CRATES_ECOSYSTEMS = new Set(["crates.io", "Cargo", "cargo"]);

/** Crates package name for a record, or null when it has no crates identity. */
export function cratesPackageName(record: CatalogRecord): string | null {
  const eco = record.spec?.["package_ecosystem"];
  if (typeof eco === "string" && CRATES_ECOSYSTEMS.has(eco)) {
    const name = nonEmptyString(record.spec?.["package_name"]);
    if (name) return name;
  }
  return nonEmptyString(record.external_ids?.crates_crate);
}

export function cratesVersionsUrl(packageName: string): string {
  return `https://crates.io/api/v1/crates/${encodeURIComponent(packageName)}/versions`;
}

export function cratesUrl(packageName: string): string {
  return `https://crates.io/api/v1/crates/${encodeURIComponent(packageName)}`;
}

export const cratesApiUrl = cratesUrl;

/** `crate.max_stable_version` from a crates.io crate document, else null. */
export function maxStableVersion(crateDoc: unknown): string | null {
  if (!isRecord(crateDoc) || !isRecord(crateDoc["crate"])) return null;
  return nonEmptyString(crateDoc["crate"]["max_stable_version"]);
}

/** True when the record still misses tracked majors and/or latest stable. */
export function hasCratesGap(record: CatalogRecord): boolean {
  return !record.versions?.tracked_majors?.length || !record.versions?.latest_stable;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter(
    (record) => cratesPackageName(record) !== null && hasCratesGap(record),
  );
  if (eligible.length === 0) return [];
  const ranked = rankTargets(eligible.map(classifyRecord), popularity, eligible.length);
  const rankById = new Map(ranked.map((target, index) => [target.id, index]));
  return [...eligible]
    .sort(
      (a, b) =>
        (rankById.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
          (rankById.get(b.id) ?? Number.MAX_SAFE_INTEGER) || compareStrings(a.id, b.id),
    )
    .slice(0, capped);
}

/**
 * Build one draft entry from crates.io versions + crate documents,
 * including only fields the record still misses. Returns null when
 * nothing is draftable.
 */
export function buildDraft(
  record: CatalogRecord,
  versionsDoc: unknown,
  crateDoc: unknown,
  observedAt: string,
): DraftEntry | null {
  const packageName = cratesPackageName(record);
  if (!packageName || !isRecord(versionsDoc)) return null;
  const latest = stableNumericVersion(maxStableVersion(crateDoc));
  const fields: DraftFields = {};

  if (!record.versions?.tracked_majors?.length) {
    const majors = deriveTrackedMajors(versionsDoc, latest);
    if (majors.length > 0) {
      fields["versions.tracked_majors"] = {
        before: record.versions?.tracked_majors ?? [],
        draft_after: majors,
        evidence_note: `crates.io release history for ${packageName}: ${majors.length} major(s) (${majors.map((m) => m.major).join(", ")})`,
      };
    }
  }
  if (!record.versions?.latest_stable && latest) {
    fields["versions.latest_stable"] = {
      before: record.versions?.latest_stable ?? null,
      draft_after: latest,
      evidence_note: `crates.io crate.max_stable_version for ${packageName}: ${latest}`,
    };
  }
  if (Object.keys(fields).length === 0) return null;
  return {
    record_id: record.id,
    package_name: packageName,
    observed_at: observedAt,
    source_url: cratesVersionsUrl(packageName),
    fields,
  };
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

function summarizeRun(
  observedAt: string,
  limit: number,
  selected: number,
  drafts: DraftEntry[],
  errors: DraftError[],
): RunSummary {
  const drafted: RunSummary["drafted"] = {
    versions_tracked_majors: 0,
    versions_latest_stable: 0,
  };
  for (const draft of drafts) {
    if (draft.fields["versions.tracked_majors"]) drafted.versions_tracked_majors += 1;
    if (draft.fields["versions.latest_stable"]) drafted.versions_latest_stable += 1;
  }
  return {
    observed_at: observedAt,
    limit,
    selected,
    succeeded: drafts.length,
    failed: errors.length,
    drafted,
  };
}

/** Fetch crates.io documents sequentially and build drafts; failures never abort. */
export async function collectDrafts(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
  },
): Promise<{ drafts: DraftEntry[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, limit, options.popularity);
  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];

  async function fetchJson(url: string): Promise<unknown> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await options.fetchFn(url, {
        headers: { Accept: "application/json", "User-Agent": USER_AGENT },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  for (const record of selected) {
    const name = cratesPackageName(record) as string;
    const sourceUrl = cratesVersionsUrl(name);
    try {
      const versionsDoc = await fetchJson(sourceUrl);
      const crateDoc = await fetchJson(cratesUrl(name));
      const draft = buildDraft(record, versionsDoc, crateDoc, options.observedAt);
      if (draft) drafts.push(draft);
      else {
        errors.push({
          record_id: record.id,
          package_name: name,
          source_url: sourceUrl,
          reason: "no draftable fields in crates.io documents (all gaps underivable)",
        });
      }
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
  return {
    drafts,
    errors,
    summary: summarizeRun(options.observedAt, limit, selected.length, drafts, errors),
  };
}

/** Popularity from generated indexes + evals (same inputs as report-perfect). */
function loadPopularity(): Map<string, PopularityCounts> {
  const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;
  try {
    const collections = readJson<{ members: { id: string }[] }[]>(
      "generated/indexes/collections.json",
    );
    const playbooks = readJson<{ related_resource_ids?: string[] }[]>(
      "generated/indexes/playbooks.json",
    );
    const evalEntries: { expected_ids?: string[] }[] = [];
    for (const file of ["evals/queries.jsonl", "evals/tasks.jsonl"]) {
      for (const line of readFileSync(file, "utf8").split("\n")) {
        if (line.trim()) evalEntries.push(JSON.parse(line) as { expected_ids?: string[] });
      }
    }
    return buildPopularity(collections, playbooks, evalEntries);
  } catch {
    return new Map();
  }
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

function isRealCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    limit: DEFAULT_LIMIT,
    outDir: DEFAULT_OUT_DIR,
    asOf: new Date().toISOString().slice(0, 10),
    help: false,
  };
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
      case "--as-of": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!isRealCalendarDate(raw)) {
          throw new Error(`--as-of must be a real YYYY-MM-DD calendar date (got ${raw})`);
        }
        args.asOf = raw;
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

const USAGE = `Usage: npx tsx scripts/draft-crates-versions.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with a crates identity still missing
tracked majors and/or latest stable (ordered by perfect popularity,
score-primary), fetches crates.io sequentially, and writes staging drafts
to <out>/<asOf>.json for human review. Never mutates knowledge/resources/
or generated/.

Options:
  --limit <N>     Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>     Output directory (default ${DEFAULT_OUT_DIR})
  --as-of <DATE>  YYYY-MM-DD output date (default today, UTC)
  --help          Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { drafts, errors, summary } = await collectDrafts(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    observedAt: args.asOf,
    popularity: loadPopularity(),
  });

  mkdirSync(args.outDir, { recursive: true });
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: CratesVersionsFile = {
    observed_at: args.asOf,
    source: "crates.io API (crates.io/api/v1/crates)",
    generated_by: "scripts/draft-crates-versions.ts",
    summary,
    runs: [summary],
    drafts,
    errors,
  };
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `drafted tracked_majors=${summary.drafted.versions_tracked_majors} latest_stable=${summary.drafted.versions_latest_stable}`,
    `file        ${outPath}`,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((err: unknown) => {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
}
