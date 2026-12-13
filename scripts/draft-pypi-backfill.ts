#!/usr/bin/env node
/**
 * PyPI backfill drafts: tracked majors, latest stable, license, maintainer.
 *
 * Reads `generated/catalog.json` read-only, selects records with a PyPI
 * identity (`spec.package_name` under a pypi-ish `package_ecosystem`, or
 * `external_ids.pypi_package`) that still miss at least one of
 * `versions.tracked_majors` / `versions.latest_stable` / `license.spdx` /
 * `maintainer`, ordered by perfect-record popularity (collections*3 +
 * playbooks*2 + evals, via `catalog-core` `rankTargets`), fetches each
 * package from `pypi.org` sequentially, and writes sourced drafts to
 * `staging/pypi-backfill/<observed_at>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates `knowledge/resources/`
 * or `generated/`.
 *
 * Derivation rules (nothing guessed):
 * - Tracked majors come only from numeric-dotted stable release versions
 *   (`1`, `1.2`, `1.2.3`); pre-releases and non-numeric versions are
 *   ignored. `released_at` is the earliest upload date in the major.
 *   Status is `current` for the major of `info.version` (when itself
 *   numeric-dotted stable) and `unknown` otherwise — support status is
 *   not derivable from PyPI metadata.
 * - `latest_stable` is drafted only when `info.version` is numeric-dotted
 *   stable.
 * - License comes from `info.license` when it is a short plain SPDX-style
 *   string; when empty, a small allowlist of unambiguous OSI classifiers
 *   (MIT, Apache-2.0, ISC, Unlicense) is used. Anything else is skipped.
 * - Maintainer comes from `info.maintainer` (or `info.author`): the name
 *   part of `Name <email>` when present, never the bare email.
 *
 * Usage: npx tsx scripts/draft-pypi-backfill.ts [--limit N] [--out DIR] [--as-of DATE]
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
export const DEFAULT_OUT_DIR = "staging/pypi-backfill";
export const TIMEOUT_MS = 10_000;

export type PypiFieldKey =
  | "versions.tracked_majors"
  | "versions.latest_stable"
  | "license.spdx"
  | "maintainer";

export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };
export type DraftFields = Partial<Record<PypiFieldKey, DraftField>>;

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
    license_spdx: number;
    maintainer: number;
  };
};

export type PypiBackfillFile = {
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

/** Numeric-dotted stable version only (`1`, `1.2`, `1.2.3`, ...). */
export function stableNumericVersion(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  return /^\d+(?:\.\d+)*$/.test(text) ? text : null;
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

/**
 * Tracked majors from a PyPI `releases` map: numeric-dotted stable release
 * keys only, grouped by first component. `released_at` is the earliest
 * upload date among the major's stable releases. Status is `current` for
 * the major of `latestVersion` (when numeric-dotted stable), else
 * `unknown`.
 */
export function derivePypiTrackedMajors(releases: unknown, latestVersion: unknown): DraftMajor[] {
  if (!isRecord(releases)) return [];
  const latestStable = stableNumericVersion(latestVersion);
  const latestMajor = latestStable ? majorOf(latestStable) : null;
  const byMajor = new Map<string, string[]>();
  for (const version of Object.keys(releases)) {
    if (!stableNumericVersion(version)) continue;
    const major = majorOf(version);
    const list = byMajor.get(major) ?? [];
    list.push(version);
    byMajor.set(major, list);
  }
  return [...byMajor.entries()]
    .sort(([a], [b]) => Number(a) - Number(b) || compareStrings(a, b))
    .map(([major, versions]) => {
      const dates: string[] = [];
      for (const version of versions) {
        const files = releases[version];
        if (!Array.isArray(files)) continue;
        for (const file of files) {
          if (!isRecord(file)) continue;
          const date = dateOnly(file["upload_time"]) ?? dateOnly(file["upload_time_iso_8601"]);
          if (date) dates.push(date);
        }
      }
      dates.sort();
      return {
        major,
        status: latestMajor === major ? "current" : "unknown",
        released_at: dates[0] ?? null,
      };
    });
}

/** Short plain SPDX-style license string, else null (rejects prose/URLs). */
export function simplePypiSpdx(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text || text.length > 80) return null;
  if (/^UNKNOWN$/i.test(text) || /^SEE LICENSE/i.test(text)) return null;
  if (!/^[A-Za-z0-9.+()\- ]+$/.test(text) || !/[A-Za-z0-9]/.test(text)) return null;
  return text;
}

const CLASSIFIER_SPDX: ReadonlyArray<readonly [string, string]> = [
  ["License :: OSI Approved :: MIT License", "MIT"],
  ["License :: OSI Approved :: Apache Software License", "Apache-2.0"],
  ["License :: OSI Approved :: ISC License (ISCL)", "ISC"],
  ["License :: OSI Approved :: Unlicense", "Unlicense"],
];

function classifierSpdx(classifiers: unknown): string | null {
  if (!Array.isArray(classifiers)) return null;
  for (const entry of classifiers) {
    const text = nonEmptyString(entry);
    if (!text) continue;
    for (const [classifier, spdx] of CLASSIFIER_SPDX) {
      if (text === classifier) return spdx;
    }
  }
  return null;
}

/**
 * Maintainer display name from PyPI `maintainer`/`author` fields: the name
 * part of `Name <email>` when present; a bare email or empty value yields
 * null (never drafted as a name).
 */
export function pypiMaintainerName(info: Record<string, unknown>): string | null {
  for (const raw of [info["maintainer"], info["author"]]) {
    const text = nonEmptyString(raw);
    if (!text) continue;
    const angle = /^(.+?)\s*<[^>]*>$/.exec(text);
    const name = (angle?.[1] ?? text).trim();
    if (!name || name.includes("@")) continue;
    return name.length <= 120 ? name : null;
  }
  return null;
}

const PYPI_ECOSYSTEMS = new Set(["pypi", "PyPI"]);

/** PyPI package name for a record, or null when it has no PyPI identity. */
export function pypiPackageName(record: CatalogRecord): string | null {
  const eco = record.spec?.["package_ecosystem"];
  if (typeof eco === "string" && PYPI_ECOSYSTEMS.has(eco)) {
    const name = nonEmptyString(record.spec?.["package_name"]);
    if (name) return name;
  }
  return nonEmptyString(record.external_ids?.pypi_package);
}

export function pypiApiUrl(packageName: string): string {
  return `https://pypi.org/pypi/${encodeURIComponent(packageName)}/json`;
}

/** True when the record still misses at least one drafted field. */
export function hasPypiGap(record: CatalogRecord): boolean {
  return (
    !record.versions?.tracked_majors?.length ||
    !record.versions?.latest_stable ||
    !record.license?.spdx ||
    !record.maintainer
  );
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter(
    (record) => pypiPackageName(record) !== null && hasPypiGap(record),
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
 * Build one draft entry from a PyPI document, including only fields the
 * record still misses. Returns null when nothing is draftable.
 */
export function buildDraft(
  record: CatalogRecord,
  doc: unknown,
  observedAt: string,
): DraftEntry | null {
  const packageName = pypiPackageName(record);
  if (!packageName || !isRecord(doc) || !isRecord(doc["info"])) return null;
  const info = doc["info"];
  const fields: DraftFields = {};

  if (!record.versions?.tracked_majors?.length) {
    const majors = derivePypiTrackedMajors(doc["releases"], info["version"]);
    if (majors.length > 0) {
      fields["versions.tracked_majors"] = {
        before: record.versions?.tracked_majors ?? [],
        draft_after: majors,
        evidence_note: `PyPI release history for ${packageName}: ${majors.length} major(s) (${majors.map((m) => m.major).join(", ")})`,
      };
    }
  }
  if (!record.versions?.latest_stable) {
    const latest = stableNumericVersion(info["version"]);
    if (latest) {
      fields["versions.latest_stable"] = {
        before: record.versions?.latest_stable ?? null,
        draft_after: latest,
        evidence_note: `PyPI info.version for ${packageName}: ${latest}`,
      };
    }
  }
  if (!record.license?.spdx) {
    const spdx = simplePypiSpdx(info["license"]) ?? classifierSpdx(info["classifiers"]);
    if (spdx) {
      fields["license.spdx"] = {
        before: record.license?.spdx ?? null,
        draft_after: spdx,
        evidence_note: `PyPI license metadata for ${packageName}: "${spdx}"`,
      };
    }
  }
  if (!record.maintainer) {
    const name = pypiMaintainerName(info);
    if (name) {
      fields["maintainer"] = {
        before: record.maintainer ?? null,
        draft_after: { name, type: "unknown" },
        evidence_note: `PyPI maintainer/author field for ${packageName}: "${name}"`,
      };
    }
  }
  if (Object.keys(fields).length === 0) return null;
  return {
    record_id: record.id,
    package_name: packageName,
    observed_at: observedAt,
    source_url: pypiApiUrl(packageName),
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
    license_spdx: 0,
    maintainer: 0,
  };
  for (const draft of drafts) {
    if (draft.fields["versions.tracked_majors"]) drafted.versions_tracked_majors += 1;
    if (draft.fields["versions.latest_stable"]) drafted.versions_latest_stable += 1;
    if (draft.fields["license.spdx"]) drafted.license_spdx += 1;
    if (draft.fields["maintainer"]) drafted.maintainer += 1;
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

/** Fetch PyPI documents sequentially and build drafts; failures never abort. */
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
  for (const record of selected) {
    const name = pypiPackageName(record) as string;
    const sourceUrl = pypiApiUrl(name);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      let doc: unknown;
      try {
        const response = await options.fetchFn(sourceUrl, {
          headers: {
            Accept: "application/json",
            "User-Agent": "toolchain-pypi-backfill/0.1",
          },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        doc = await response.json();
      } finally {
        clearTimeout(timer);
      }
      const draft = buildDraft(record, doc, options.observedAt);
      if (draft) drafts.push(draft);
      else {
        errors.push({
          record_id: record.id,
          package_name: name,
          source_url: sourceUrl,
          reason: "no draftable fields in PyPI document (all gaps underivable)",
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

const USAGE = `Usage: npx tsx scripts/draft-pypi-backfill.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with a PyPI identity still missing
tracked majors, latest stable, license.spdx, or maintainer (ordered by
perfect popularity, score-primary), fetches pypi.org sequentially, and
writes staging drafts to <out>/<asOf>.json for human review.
Never mutates knowledge/resources/ or generated/.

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
  const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { drafts, errors, summary } = await collectDrafts(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    observedAt: args.asOf,
    popularity: loadPopularity(),
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: PypiBackfillFile = {
    observed_at: args.asOf,
    source: "PyPI (pypi.org)",
    generated_by: "scripts/draft-pypi-backfill.ts",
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
    `drafted tracked_majors=${summary.drafted.versions_tracked_majors} latest_stable=${summary.drafted.versions_latest_stable} license_spdx=${summary.drafted.license_spdx} maintainer=${summary.drafted.maintainer}`,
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
