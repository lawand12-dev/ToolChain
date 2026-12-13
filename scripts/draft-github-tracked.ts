#!/usr/bin/env node
/**
 * GitHub releases `versions.tracked_majors` drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records missing
 * `versions.tracked_majors` whose scheme is not `unversioned` (unversioned
 * records are structurally excluded — they never carry tracked majors)
 * and that have a GitHub identity (`links.repository` on github.com, or a
 * well-shaped `external_ids.github_repo`), ordered by perfect-record
 * popularity (collections*3 + playbooks*2 + evals, via `catalog-core`
 * `rankTargets`), fetches `GET /repos/{slug}/releases?per_page=100`
 * sequentially (following the `Link` header `next` page, at most 3 pages
 * = 300 releases), and writes sourced drafts to
 * `staging/github-tracked/<asOf>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates
 * `knowledge/resources/` or `generated/`.
 *
 * Derivation rules (nothing guessed):
 * - Each release `tag_name` has a single leading `v`/`V` stripped, then
 *   is accepted only when what remains is numeric-dotted stable
 *   (`^\d+(\.\d+)*$`). Prerelease/date/letter tags are rejected.
 *   Draft/prerelease flags on the release object itself are not filtered;
 *   only the tag rule decides.
 * - `tracked_majors` groups the accepted tags by major (first dotted
 *   component); `released_at` per major is the earliest `published_at`
 *   date among that major's accepted tags (null when none is dated).
 *   The major of the newest accepted tag by `published_at` is
 *   `current`; every other major is `unknown`. `before` is always `[]`:
 *   records that already have tracked majors are gated out.
 * - `versions.latest_stable` is drafted in the same entry only when the
 *   record is missing it AND the first fetched release (the repo's
 *   latest, first page first item) is itself a numeric-dotted stable tag.
 * - Auth: `GITHUB_TOKEN` from the environment when present (never
 *   logged); a rate-limit response (403 with `x-ratelimit-remaining: 0`)
 *   stops the run instead of burning the quota.
 *
 * Usage: npx tsx scripts/draft-github-tracked.ts [--limit N] [--out DIR] [--as-of DATE]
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
export const MAX_LIMIT = 400;
export const DEFAULT_OUT_DIR = "staging/github-tracked";
export const TIMEOUT_MS = 10_000;
export const PER_PAGE = 100;
export const MAX_PAGES = 3;

export type DraftFieldKey = "versions.latest_stable" | "versions.tracked_majors";
export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };
export type DraftFields = Partial<Record<DraftFieldKey, DraftField>>;

export type DraftEntry = {
  record_id: string;
  observed_at: string;
  source_url: string;
  fields: DraftFields;
};

export type DraftError = { record_id: string; source_url: string; reason: string };

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  stopped_early_rate_limit: boolean;
  drafted: { versions_latest_stable: number; versions_tracked_majors: number };
};

export type GithubTrackedFile = {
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
) => Promise<{
  ok: boolean;
  status: number;
  headers?: { get: (name: string) => string | null };
  json: () => Promise<unknown>;
}>;

export type TrackedMajorDraft = { major: string; status: string; released_at: string | null };

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * `owner/repo` slug for a record: from a github.com `links.repository`
 * URL first, else a well-shaped `external_ids.github_repo`. Returns null
 * when neither yields a clean slug. (Same rule as draft-github-backfill.)
 */
export function githubSlug(record: CatalogRecord): string | null {
  const repo = nonEmptyString(record.links?.repository);
  if (repo) {
    const match = /^https:\/\/github\.com\/([^/\s]+)\/([^/\s]+?)(?:\.git)?\/?$/.exec(repo);
    if (match?.[1] && match[2] && match[1] !== "." && match[2] !== "..") {
      return `${match[1]}/${match[2]}`;
    }
  }
  const slug = nonEmptyString(record.external_ids?.github_repo);
  if (slug && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(slug)) {
    const [owner, name] = slug.split("/");
    if (owner && name && owner !== "." && owner !== ".." && name !== "." && name !== "..") {
      return slug;
    }
  }
  return null;
}

/**
 * Version from a GitHub release `tag_name`: strip a single leading
 * `v`/`V`, then accept only numeric-dotted stable (`^\d+(\.\d+)*$`).
 * Returns null for anything else (letters, dashes, pluses, empty).
 * (Same rule as draft-github-latest.)
 */
export function normalizeReleaseTag(value: unknown): string | null {
  const tag = nonEmptyString(value);
  if (!tag) return null;
  const stripped = tag.startsWith("v") || tag.startsWith("V") ? tag.slice(1) : tag;
  return /^\d+(\.\d+)*$/.test(stripped) ? stripped : null;
}

/** `YYYY-MM-DD` date part of an ISO timestamp, or null when not a real date. */
function datePart(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  const day = text.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(year, month - 1, Number(match[3])));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 ? day : null;
}

/**
 * True when a record still needs tracked majors: no tracked majors
 * recorded and the scheme is not `unversioned` (unversioned records
 * are structurally excluded and never selected).
 */
export function hasTrackedGap(record: CatalogRecord): boolean {
  if (record.versions?.scheme === "unversioned") return false;
  return !record.versions?.tracked_majors?.length;
}

/** True when a record has no `versions.latest_stable` yet. */
export function hasLatestGap(record: CatalogRecord): boolean {
  return nonEmptyString(record.versions?.latest_stable) === null;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter((record) => githubSlug(record) !== null && hasTrackedGap(record));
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

export type DerivedMajors = {
  majors: TrackedMajorDraft[];
  /** Total releases examined in the fetched window (all tags, accepted or not). */
  total: number;
  /** Accepted numeric-dotted stable tags. */
  stableCount: number;
  /** Newest accepted tag by `published_at` (first listed wins ties). */
  newest: { tag_name: string; version: string; published_at: string | null } | null;
};

/**
 * Group numeric-dotted stable release tags by major. `released_at` per
 * major is its earliest `published_at` date; the major of the newest
 * accepted tag by `published_at` is `current`, the rest `unknown`.
 */
export function deriveTrackedMajors(releases: unknown[]): DerivedMajors {
  const earliestByMajor = new Map<string, string | null>();
  let newest: DerivedMajors["newest"] = null;
  let stableCount = 0;
  for (const release of releases) {
    if (!isRecord(release)) continue;
    const tagName = nonEmptyString(release["tag_name"]);
    const version = normalizeReleaseTag(tagName);
    if (!tagName || !version) continue;
    stableCount += 1;
    const publishedAt = nonEmptyString(release["published_at"]);
    const day = datePart(publishedAt);
    const major = version.split(".")[0] as string;
    const currentEarliest = earliestByMajor.get(major);
    if (
      !earliestByMajor.has(major) ||
      (day !== null && (currentEarliest == null || day < currentEarliest))
    ) {
      earliestByMajor.set(major, day);
    }
    if (
      newest === null ||
      (publishedAt !== null && (newest.published_at === null || publishedAt > newest.published_at))
    ) {
      newest = { tag_name: tagName, version, published_at: publishedAt };
    }
  }
  const currentMajor = newest ? (newest.version.split(".")[0] as string) : null;
  const majors: TrackedMajorDraft[] = [...earliestByMajor.entries()]
    .map(([major, releasedAt]) => ({
      major,
      status: major === currentMajor ? "current" : "unknown",
      released_at: releasedAt,
    }))
    .sort((a, b) => Number(a.major) - Number(b.major) || compareStrings(a.major, b.major));
  return { majors, total: releases.length, stableCount, newest };
}

/** The `rel="next"` URL from a GitHub `Link` header, or null. */
export function parseNextLink(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  for (const part of linkHeader.split(",")) {
    const match = /<([^>]+)>\s*;\s*rel="next"/.exec(part.trim());
    if (match?.[1]) return match[1];
  }
  return null;
}

/**
 * Build one draft entry from a fetched releases window. Returns null
 * when nothing is draftable (no GitHub slug, already tracked/unversioned,
 * or no numeric-dotted stable tags in the window).
 */
export function buildDraft(
  record: CatalogRecord,
  releases: unknown,
  observedAt: string,
): DraftEntry | null {
  const slug = githubSlug(record);
  if (!slug || !hasTrackedGap(record) || !Array.isArray(releases)) return null;
  const derived = deriveTrackedMajors(releases);
  if (derived.majors.length === 0) return null;
  const fields: DraftFields = {
    "versions.tracked_majors": {
      before: [],
      draft_after: derived.majors,
      evidence_note: `GitHub releases of ${slug}: ${derived.total} releases, ${derived.majors.length} majors (tag window)`,
    },
  };
  // Draft latest_stable only when missing and the repo's latest release
  // (first page first item) is itself a numeric-dotted stable tag.
  if (hasLatestGap(record)) {
    const first = releases[0];
    if (isRecord(first)) {
      const firstTag = nonEmptyString(first["tag_name"]);
      const firstVersion = normalizeReleaseTag(firstTag);
      if (firstTag && firstVersion) {
        fields["versions.latest_stable"] = {
          before: null,
          draft_after: firstVersion,
          evidence_note: `GitHub latest release tag for ${slug}: "${firstTag}"`,
        };
      }
    }
  }
  return {
    record_id: record.id,
    observed_at: observedAt,
    source_url: `https://github.com/${slug}/releases`,
    fields,
  };
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

class RateLimitError extends Error {}

/** Fetch release pages sequentially and build drafts; failures never abort (except rate limit). */
export async function collectDrafts(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
    token?: string | null;
  },
): Promise<{ drafts: DraftEntry[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, limit, options.popularity);
  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];
  let stoppedEarlyRateLimit = false;

  const fetchPage = async (url: string): Promise<{ items: unknown[]; next: string | null }> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await options.fetchFn(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "toolchain-github-tracked/0.1",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        },
        signal: controller.signal,
      });
      if (response.status === 403 && response.headers?.get("x-ratelimit-remaining") === "0") {
        throw new RateLimitError("GitHub API rate limit exhausted");
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const body = await response.json();
      if (!Array.isArray(body)) throw new Error("GitHub releases response is not a JSON array");
      return { items: body, next: parseNextLink(response.headers?.get("link") ?? null) };
    } finally {
      clearTimeout(timer);
    }
  };

  for (const record of selected) {
    const slug = githubSlug(record) as string;
    const firstUrl = `https://api.github.com/repos/${slug}/releases?per_page=${PER_PAGE}`;
    try {
      const releases: unknown[] = [];
      let nextUrl: string | null = firstUrl;
      for (let page = 0; page < MAX_PAGES && nextUrl !== null; page += 1) {
        const fetched = await fetchPage(nextUrl);
        releases.push(...fetched.items);
        nextUrl = fetched.next;
      }
      const draft = buildDraft(record, releases, options.observedAt);
      if (draft) {
        drafts.push(draft);
      } else {
        errors.push({
          record_id: record.id,
          source_url: firstUrl,
          reason:
            releases.length === 0
              ? "GitHub releases list is empty"
              : "no numeric-dotted stable release tags in GitHub releases window",
        });
      }
    } catch (err) {
      errors.push({
        record_id: record.id,
        source_url: firstUrl,
        reason: persistedErrorReason(err),
      });
      if (err instanceof RateLimitError) {
        stoppedEarlyRateLimit = true;
        break;
      }
    }
  }
  drafts.sort((a, b) => compareStrings(a.record_id, b.record_id));
  errors.sort((a, b) => compareStrings(a.record_id, b.record_id));
  const drafted = { versions_latest_stable: 0, versions_tracked_majors: 0 };
  for (const draft of drafts) {
    if (draft.fields["versions.latest_stable"]) drafted.versions_latest_stable += 1;
    if (draft.fields["versions.tracked_majors"]) drafted.versions_tracked_majors += 1;
  }
  return {
    drafts,
    errors,
    summary: {
      observed_at: options.observedAt,
      limit,
      selected: selected.length,
      succeeded: drafts.length,
      failed: errors.length,
      stopped_early_rate_limit: stoppedEarlyRateLimit,
      drafted,
    },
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

const USAGE = `Usage: npx tsx scripts/draft-github-tracked.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records missing versions.tracked_majors
(scheme not unversioned) with a GitHub identity (ordered by perfect
popularity, score-primary), fetches /repos/{slug}/releases sequentially
(up to ${MAX_PAGES} pages of ${PER_PAGE}), and writes staging drafts to
<out>/<asOf>.json for human review. Only numeric-dotted stable tags
(single leading v/V stripped) contribute majors. Uses GITHUB_TOKEN
when set in the environment. Never mutates knowledge/resources/ or
generated/.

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
    token: nonEmptyString(process.env["GITHUB_TOKEN"]),
  });

  mkdirSync(args.outDir, { recursive: true });
  const file: GithubTrackedFile = {
    observed_at: args.asOf,
    source: "GitHub API (api.github.com)",
    generated_by: "scripts/draft-github-tracked.ts",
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
    `drafted versions_latest_stable=${summary.drafted.versions_latest_stable} versions_tracked_majors=${summary.drafted.versions_tracked_majors}`,
    `stopped_early_rate_limit ${summary.stopped_early_rate_limit}`,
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
