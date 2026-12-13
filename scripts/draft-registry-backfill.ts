#!/usr/bin/env node
/**
 * npm registry backfill drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects npm records with at
 * least one gap among maintainer / license.spdx / links.documentation,
 * ordered by perfect-record popularity (collections*3 + playbooks*2 +
 * evals, via `catalog-core` `rankTargets`), fetches each package from the
 * public npm registry sequentially, and
 * writes sourced draft fields to `staging/registry-backfill/<date>.json`
 * for human review. Never mutates `knowledge/resources/` or `generated/`;
 * a field with no registry evidence is omitted, never guessed.
 *
 * Usage: npx tsx scripts/draft-registry-backfill.ts [--limit N] [--out DIR]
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
export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/registry-backfill";

export type FetchResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string> },
) => Promise<FetchResponse>;

export type DraftTrackedMajor = {
  major: string;
  status: "current" | "unknown";
  released_at: string;
  latest_version: string;
};

export type DraftFieldKey =
  | "license.spdx"
  | "maintainer"
  | "links.documentation"
  | "versions.tracked_majors"
  | "versions.latest_stable";

export type DraftField = {
  before: unknown;
  draft_after: unknown;
  evidence_note: string;
};

export type DraftFields = Partial<Record<DraftFieldKey, DraftField>>;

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
    license_spdx: number;
    maintainer: number;
    links_documentation: number;
    versions_tracked_majors: number;
    versions_latest_stable: number;
  };
};

export type BackfillFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary | null;
  runs: RunSummary[];
  drafts: DraftEntry[];
  errors: DraftError[];
};

export type BackfillGap = "maintainer" | "license" | "documentation";

export const BACKFILL_GAPS: readonly BackfillGap[] = ["maintainer", "license", "documentation"];

export type CliArgs = {
  limit: number;
  outDir: string;
  help: boolean;
  gaps: BackfillGap[];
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

function httpUrl(value: unknown): string | null {
  const url = nonEmptyString(value);
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    // Never persist credentials embedded in a registry-supplied URL.
    parsed.username = "";
    parsed.password = "";
    return parsed.href;
  } catch {
    return null;
  }
}

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/** Build the public npm registry document URL for a package name (scoped names encoded). */
export function registryUrl(packageName: string): string {
  return `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
}

function packageName(record: CatalogRecord): string | null {
  return nonEmptyString(record.spec?.["package_name"]);
}

/**
 * True when an npm record is missing any of the requested gaps (default:
 * maintainer, license.spdx, links.documentation). Pass a subset via
 * `--gaps maintainer,license` to target records that still miss those
 * fields instead of re-selecting records whose only remaining gap is
 * documentation.
 */
export function hasBackfillGap(
  record: CatalogRecord,
  gaps: readonly BackfillGap[] = BACKFILL_GAPS,
): boolean {
  return gaps.some((gap) => {
    if (gap === "maintainer") return !record.maintainer;
    if (gap === "license") return !record.license?.spdx;
    return !record.links?.documentation;
  });
}

/**
 * Select npm records with a backfill gap, ordered by perfect-record
 * popularity (`rankTargets`: priority_score desc, then collections /
 * playbooks / evals desc, tier asc, id asc), capped at `limit`.
 * Without a popularity map every score is 0, so order falls back to
 * tier asc then id asc.
 */
export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
  gaps: readonly BackfillGap[] = BACKFILL_GAPS,
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records
    .filter(
      (record) => record.spec?.["package_ecosystem"] === "npm" && packageName(record) !== null,
    )
    .filter((record) => hasBackfillGap(record, gaps));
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

function simpleSpdx(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text || text.length > 80) return null;
  if (/^SEE LICENSE/i.test(text)) return null;
  if (!/^[A-Za-z0-9.+()\- ]+$/.test(text) || !/[A-Za-z0-9]/.test(text)) return null;
  return text;
}

function stableTuple(version: string): [number, number, number] | null {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

function compareTuples(a: [number, number, number], b: [number, number, number]): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

/** Highest stable semver in the versions pool (or time map when no versions pool). */
function highestStableVersion(doc: Record<string, unknown>): string | null {
  const versions = doc["versions"];
  const pool =
    isRecord(versions) && Object.keys(versions).length > 0
      ? Object.keys(versions)
      : isRecord(doc["time"])
        ? Object.keys(doc["time"])
        : [];
  let best: { version: string; tuple: [number, number, number] } | null = null;
  for (const version of pool) {
    const tuple = stableTuple(version);
    if (!tuple) continue;
    if (!best || compareTuples(tuple, best.tuple) > 0) best = { version, tuple };
  }
  return best?.version ?? null;
}

function latestVersionObject(doc: Record<string, unknown>): Record<string, unknown> | null {
  const distTags = doc["dist-tags"];
  const latest = isRecord(distTags) ? nonEmptyString(distTags["latest"]) : null;
  const versions = doc["versions"];
  if (!latest || !isRecord(versions)) return null;
  const versionDoc = versions[latest];
  return isRecord(versionDoc) ? versionDoc : null;
}

function firstMaintainer(candidates: unknown[]): { name: string; url: string | null } | null {
  for (const candidate of candidates) {
    if (!Array.isArray(candidate) || candidate.length === 0) continue;
    const first: unknown = candidate[0];
    if (!isRecord(first)) continue;
    const name = nonEmptyString(first["name"]);
    if (!name) continue;
    return { name, url: httpUrl(first["url"] ?? first["profile"]) };
  }
  return null;
}

/**
 * Derive tracked majors: stable semver pool only, released_at = earliest
 * release date per major, latest_version = MAX semver per major (never the
 * last-published backport, e.g. 1.1.5 published after 1.2.0).
 *
 * When a versions pool is supplied, candidates are the intersection of the
 * time map with versions keys, so a time-only/unpublished major never
 * appears (and never becomes "current"). "current" is the major of a stable
 * dist-tags.latest present in that pool; a prerelease or missing dist-tag
 * marks no major "current". Legacy direct calls with no pool/dist-tags args
 * fall back to the time-map pool with max major "current".
 */
export function deriveTrackedMajors(
  timeRaw: unknown,
  versionsRaw?: unknown,
  distTagsRaw?: unknown,
): DraftTrackedMajor[] {
  if (!isRecord(timeRaw)) return [];
  const entries: { version: string; iso: string; tuple: [number, number, number] }[] = [];
  for (const [version, isoRaw] of Object.entries(timeRaw)) {
    const tuple = stableTuple(version);
    const iso = nonEmptyString(isoRaw);
    if (!tuple || !iso || !/^\d{4}-\d{2}-\d{2}T/.test(iso) || Number.isNaN(Date.parse(iso))) {
      continue;
    }
    entries.push({ version, iso, tuple });
  }

  const candidates = isRecord(versionsRaw)
    ? entries.filter((entry) => Object.hasOwn(versionsRaw, entry.version))
    : entries;

  const byMajor = new Map<
    number,
    {
      earliestIso: string;
      earliestMs: number;
      latestVersion: string;
      latestTuple: [number, number, number];
    }
  >();
  for (const entry of candidates) {
    const major = entry.tuple[0];
    const ms = Date.parse(entry.iso);
    const existing = byMajor.get(major);
    if (!existing) {
      byMajor.set(major, {
        earliestIso: entry.iso,
        earliestMs: ms,
        latestVersion: entry.version,
        latestTuple: entry.tuple,
      });
    } else {
      if (ms < existing.earliestMs) {
        existing.earliestIso = entry.iso;
        existing.earliestMs = ms;
      }
      if (compareTuples(entry.tuple, existing.latestTuple) > 0) {
        existing.latestVersion = entry.version;
        existing.latestTuple = entry.tuple;
      }
    }
  }
  if (byMajor.size === 0) return [];

  let currentMajor: number | undefined;
  if (distTagsRaw !== undefined) {
    const latestTag = isRecord(distTagsRaw) ? nonEmptyString(distTagsRaw["latest"]) : null;
    const tuple = latestTag ? stableTuple(latestTag) : null;
    if (latestTag && tuple && candidates.some((entry) => entry.version === latestTag)) {
      currentMajor = tuple[0];
    }
  } else {
    currentMajor = Math.max(...byMajor.keys());
  }

  return [...byMajor.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([major, info]) => ({
      major: String(major),
      status: major === currentMajor ? ("current" as const) : ("unknown" as const),
      released_at: info.earliestIso.slice(0, 10),
      latest_version: info.latestVersion,
    }));
}

/** Build one staging draft entry from a record and its npm registry document. */
export function buildDraft(record: CatalogRecord, docRaw: unknown, observedAt: string): DraftEntry {
  const name = packageName(record);
  if (!name) throw new Error("missing spec.package_name");
  if (!isRecord(docRaw)) throw new Error("registry response is not a JSON object");

  const versionDoc = latestVersionObject(docRaw);
  const fields: DraftFields = {};

  const spdx = simpleSpdx(docRaw["license"]) ?? simpleSpdx(versionDoc?.["license"]);
  if (spdx) {
    fields["license.spdx"] = {
      before: record.license?.spdx ?? null,
      draft_after: spdx,
      evidence_note: `npm registry license field: "${spdx}"`,
    };
  }

  const maintainer = firstMaintainer([docRaw["maintainers"], versionDoc?.["maintainers"]]);
  if (maintainer) {
    fields["maintainer"] = {
      before: record.maintainer ?? null,
      draft_after: {
        name: maintainer.name,
        type: "unknown",
        ...(maintainer.url ? { url: maintainer.url } : {}),
      },
      evidence_note: `npm registry maintainers[0].name: "${maintainer.name}"`,
    };
  }

  // links.documentation schema requires ^https:// — an http:// homepage is
  // not drafted as documentation (would fail catalog validation on apply).
  // Also skip when the homepage canonicalizes to the record's existing
  // repository/official_site URL: validate-references rejects the same
  // canonical URL under multiple link labels (54 failures on first apply).
  const rawHomepage = httpUrl(docRaw["homepage"]) ?? httpUrl(versionDoc?.["homepage"]);
  const canonical = (value: string | null | undefined): string | null => {
    if (!value) return null;
    try {
      const parsed = new URL(value);
      parsed.hash = "";
      return `${parsed.protocol}//${parsed.host}${parsed.pathname.replace(/\/+$/, "")}`.toLowerCase();
    } catch {
      return null;
    }
  };
  const homepageCanonical = canonical(rawHomepage);
  const duplicateLabel =
    homepageCanonical !== null &&
    (homepageCanonical === canonical(record.links?.repository ?? null) ||
      homepageCanonical === canonical(record.links?.official_site ?? null));
  const homepage = rawHomepage?.startsWith("https://") && !duplicateLabel ? rawHomepage : null;
  if (homepage) {
    fields["links.documentation"] = {
      before: record.links?.documentation ?? null,
      draft_after: homepage,
      evidence_note: `npm registry homepage: ${homepage}`,
    };
  }

  const trackedMajors = deriveTrackedMajors(
    docRaw["time"],
    docRaw["versions"],
    docRaw["dist-tags"] ?? null,
  );
  if (trackedMajors.length > 0) {
    fields["versions.tracked_majors"] = {
      before: record.versions?.tracked_majors ?? [],
      draft_after: trackedMajors,
      evidence_note:
        `npm registry time map: ${trackedMajors.length} stable major(s) intersected with versions pool when present; ` +
        `earliest release date and highest stable semver per major; ` +
        `"current" only for the stable dist-tags.latest major (all "unknown" when dist-tags.latest is not a stable published version)`,
    };
  }

  const distTags = docRaw["dist-tags"];
  const latestTag = isRecord(distTags) ? nonEmptyString(distTags["latest"]) : null;
  if (latestTag && stableTuple(latestTag)) {
    fields["versions.latest_stable"] = {
      before: record.versions?.latest_stable ?? null,
      draft_after: latestTag,
      evidence_note: `npm registry dist-tags.latest: "${latestTag}"`,
    };
  } else if (latestTag) {
    // Prerelease/unparseable dist-tag is never latest_stable; draft the
    // highest stable version overall for human review instead.
    const fallback = highestStableVersion(docRaw);
    if (fallback) {
      fields["versions.latest_stable"] = {
        before: record.versions?.latest_stable ?? null,
        draft_after: fallback,
        evidence_note:
          `review: npm registry dist-tags.latest "${latestTag}" is not a stable release ` +
          `and is not drafted as latest_stable; highest stable version "${fallback}" drafted for review`,
      };
    }
  }

  return {
    record_id: record.id,
    package_name: name,
    observed_at: observedAt,
    source_url: registryUrl(name),
    fields,
  };
}

function summarizeRun(
  observedAt: string,
  limit: number,
  selected: number,
  drafts: DraftEntry[],
  errors: DraftError[],
): RunSummary {
  const drafted: RunSummary["drafted"] = {
    license_spdx: 0,
    maintainer: 0,
    links_documentation: 0,
    versions_tracked_majors: 0,
    versions_latest_stable: 0,
  };
  for (const draft of drafts) {
    if (draft.fields["license.spdx"]) drafted.license_spdx += 1;
    if (draft.fields["maintainer"]) drafted.maintainer += 1;
    if (draft.fields["links.documentation"]) drafted.links_documentation += 1;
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

/**
 * Fetch registry documents sequentially (no parallel burst) and build drafts.
 * Per-record failures are collected in `errors` and never abort the run.
 */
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

export async function collectDrafts(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
    gaps?: readonly BackfillGap[];
  },
): Promise<{ drafts: DraftEntry[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, limit, options.popularity, options.gaps);
  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];

  for (const record of selected) {
    const name = packageName(record) as string;
    const sourceUrl = registryUrl(name);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": "toolchain-catalog-backfill/0.1",
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      drafts.push(buildDraft(record, doc, options.observedAt));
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

/**
 * Merge one run into an existing backfill file (drafts/errors keyed by record_id).
 *
 * Per-field merge: incoming draft fields overwrite only fields present;
 * omitted fields preserve the prior draft, and an empty incoming draft
 * (no fields) never replaces a prior draft.
 *
 * Draft/error exclusivity per record_id: a successful incoming draft clears
 * any error for that record. DECISION: an incoming error for a record with
 * a prior draft keeps the prior draft and drops the incoming error — the
 * draft is richer evidence than a transient fetch failure, and the failed
 * run is still recorded in `runs` history. An incoming error with no prior
 * draft is recorded.
 */
export function mergeRun(
  existing: BackfillFile | null,
  incoming: { summary: RunSummary; drafts: DraftEntry[]; errors: DraftError[] },
): BackfillFile {
  const draftsById = new Map<string, DraftEntry>(
    (existing?.drafts ?? []).map((draft) => [draft.record_id, draft]),
  );
  const errorsById = new Map<string, DraftError>(
    (existing?.errors ?? []).map((error) => [error.record_id, error]),
  );
  // Enforce exclusivity for any pre-existing record present in both maps.
  for (const recordId of errorsById.keys()) {
    if (draftsById.has(recordId)) errorsById.delete(recordId);
  }

  for (const draft of incoming.drafts) {
    const prior = draftsById.get(draft.record_id);
    const presentFields = Object.entries(draft.fields).filter(([, value]) => value !== undefined);
    if (prior && presentFields.length === 0) {
      // Empty draft: keep prior rich draft untouched.
    } else if (prior) {
      const mergedFields: DraftFields = { ...prior.fields };
      for (const [key, value] of presentFields) {
        mergedFields[key as DraftFieldKey] = value;
      }
      draftsById.set(draft.record_id, { ...draft, fields: mergedFields });
    } else {
      draftsById.set(draft.record_id, draft);
    }
    errorsById.delete(draft.record_id);
  }

  for (const error of incoming.errors) {
    if (draftsById.has(error.record_id)) {
      errorsById.delete(error.record_id);
    } else {
      errorsById.set(error.record_id, error);
    }
  }

  return {
    observed_at: incoming.summary.observed_at,
    source: "npm registry (registry.npmjs.org)",
    generated_by: "scripts/draft-registry-backfill.ts",
    summary: incoming.summary,
    runs: [...(existing?.runs ?? []), incoming.summary],
    drafts: [...draftsById.values()].sort((a, b) => compareStrings(a.record_id, b.record_id)),
    errors: [...errorsById.values()].sort((a, b) => compareStrings(a.record_id, b.record_id)),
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
  const args: CliArgs = {
    limit: DEFAULT_LIMIT,
    outDir: DEFAULT_OUT_DIR,
    help: false,
    gaps: [...BACKFILL_GAPS],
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
      case "--gaps": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const parsed: BackfillGap[] = [];
        for (const part of raw.split(",")) {
          const gap = part.trim() as BackfillGap;
          if (!(BACKFILL_GAPS as readonly string[]).includes(gap)) {
            throw new Error(`unknown --gaps value: ${gap} (expected: ${BACKFILL_GAPS.join(", ")})`);
          }
          if (!parsed.includes(gap)) parsed.push(gap);
        }
        if (parsed.length === 0) throw new Error("--gaps requires at least one gap");
        args.gaps = parsed;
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

const USAGE = `Usage: npx tsx scripts/draft-registry-backfill.ts [--limit N] [--out DIR] [--gaps LIST]

Reads ${CATALOG_PATH}, selects npm records missing any of the requested
gaps (default: maintainer, license, documentation; ordered by perfect
popularity, score-primary), fetches registry.npmjs.org sequentially,
and writes staging drafts to <out>/<observed_at>.json for human review.
Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.

Options:
  --limit <N>   Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>   Output directory (default ${DEFAULT_OUT_DIR})
  --gaps <LIST> Comma list from: maintainer, license, documentation
                (default: all). Use "maintainer,license" for follow-up
                batches so records whose only gap is documentation are
                not re-selected.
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
  const { drafts, errors, summary } = await collectDrafts(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    observedAt,
    popularity: loadPopularity(),
    gaps: args.gaps,
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${observedAt}.json`);
  let existing: BackfillFile | null = null;
  if (existsSync(outPath)) {
    const parsed: unknown = JSON.parse(readFileSync(outPath, "utf8"));
    if (!isRecord(parsed)) throw new Error(`${outPath} exists but is not a JSON object`);
    existing = parsed as BackfillFile;
  }
  const merged = mergeRun(existing, { summary, drafts, errors });
  writeFileSync(outPath, `${JSON.stringify(merged, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${observedAt}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `drafted license_spdx=${summary.drafted.license_spdx} maintainer=${summary.drafted.maintainer} links_documentation=${summary.drafted.links_documentation} versions_tracked_majors=${summary.drafted.versions_tracked_majors} versions_latest_stable=${summary.drafted.versions_latest_stable}`,
    `file        ${outPath}`,
  ];
  for (const error of errors) {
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
