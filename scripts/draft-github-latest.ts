#!/usr/bin/env node
/**
 * GitHub latest-release `versions.latest_stable` drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records whose
 * `versions.latest_stable` is missing/null and that have a GitHub identity
 * (`links.repository` on github.com, or a well-shaped
 * `external_ids.github_repo`), ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via `catalog-core` `rankTargets`),
 * fetches `GET https://api.github.com/repos/{slug}/releases/latest`
 * sequentially, and writes sourced drafts to
 * `staging/github-latest/<asOf>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates
 * `knowledge/resources/` or `generated/`.
 *
 * Derivation rules (nothing guessed):
 * - The release `tag_name` is stripped of a single leading `v`/`V`, then
 *   accepted only when what remains is numeric-dotted stable
 *   (`^\d+(\.\d+)*$`). Anything with letters, dashes, or pluses
 *   (prereleases, build metadata, date-tags with separators) is rejected.
 *   Calendar-ish numeric tags such as `2024.01` match and are accepted.
 * - `before` is always null: records that already have a
 *   `latest_stable` are gated out in selection and in `buildDraft`.
 * - A 404 (repo has no releases) is an error entry and the run continues.
 *   A 403 with `x-ratelimit-remaining: 0` stops the run instead of
 *   burning the quota (same rule as `draft-github-backfill.ts`).
 * - Auth: `GITHUB_TOKEN` from the environment when present (never
 *   logged); unauthenticated runs still work at lower rate limits.
 *
 * Usage: npx tsx scripts/draft-github-latest.ts [--limit N] [--out DIR] [--as-of DATE]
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
export const DEFAULT_LIMIT = 300;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/github-latest";
export const TIMEOUT_MS = 10_000;

export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };

export type DraftEntry = {
  record_id: string;
  observed_at: string;
  source_url: string;
  fields: { "versions.latest_stable": DraftField };
};

export type DraftError = { record_id: string; source_url: string; reason: string };

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  stopped_early_rate_limit: boolean;
  drafted: { versions_latest_stable: number };
};

export type GithubLatestFile = {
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
 */
export function normalizeReleaseTag(value: unknown): string | null {
  const tag = nonEmptyString(value);
  if (!tag) return null;
  const stripped = tag.startsWith("v") || tag.startsWith("V") ? tag.slice(1) : tag;
  return /^\d+(\.\d+)*$/.test(stripped) ? stripped : null;
}

export function hasVersionGap(record: CatalogRecord): boolean {
  return nonEmptyString(record.versions?.latest_stable) === null;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter((record) => githubSlug(record) !== null && hasVersionGap(record));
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
 * Build one draft entry from a latest-release document. Returns null when
 * the record already has a `latest_stable`, has no GitHub slug, or the
 * release tag does not normalize to a numeric-dotted stable version.
 */
export function buildDraft(
  record: CatalogRecord,
  releaseDoc: unknown,
  observedAt: string,
): DraftEntry | null {
  if (!hasVersionGap(record)) return null;
  const slug = githubSlug(record);
  if (!slug || !isRecord(releaseDoc)) return null;
  const tagName = nonEmptyString(releaseDoc["tag_name"]);
  const version = normalizeReleaseTag(tagName);
  if (!tagName || !version) return null;
  const htmlUrl = nonEmptyString(releaseDoc["html_url"]);
  return {
    record_id: record.id,
    observed_at: observedAt,
    source_url:
      htmlUrl && /^https:\/\//.test(htmlUrl)
        ? htmlUrl
        : `https://github.com/${slug}/releases/latest`,
    fields: {
      "versions.latest_stable": {
        before: null,
        draft_after: version,
        evidence_note: `GitHub latest release tag for ${slug}: "${tagName}"`,
      },
    },
  };
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

class RateLimitError extends Error {}

/** Fetch latest releases sequentially and build drafts; failures never abort (except rate limit). */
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

  const fetchJson = async (url: string): Promise<unknown> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await options.fetchFn(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "toolchain-github-latest/0.1",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        },
        signal: controller.signal,
      });
      if (response.status === 403 && response.headers?.get("x-ratelimit-remaining") === "0") {
        throw new RateLimitError("GitHub API rate limit exhausted");
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  };

  for (const record of selected) {
    const slug = githubSlug(record) as string;
    const url = `https://api.github.com/repos/${slug}/releases/latest`;
    try {
      const releaseDoc = await fetchJson(url);
      const draft = buildDraft(record, releaseDoc, options.observedAt);
      if (draft) {
        drafts.push(draft);
      } else {
        const tag = isRecord(releaseDoc) ? nonEmptyString(releaseDoc["tag_name"]) : null;
        errors.push({
          record_id: record.id,
          source_url: url,
          reason: tag
            ? `latest release tag "${tag}" is not a numeric-dotted stable version`
            : "no tag_name in GitHub latest release response",
        });
      }
    } catch (err) {
      errors.push({
        record_id: record.id,
        source_url: url,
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
      drafted: { versions_latest_stable: drafts.length },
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

const USAGE = `Usage: npx tsx scripts/draft-github-latest.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with versions.latest_stable
missing/null and a GitHub identity (ordered by perfect popularity,
score-primary), fetches /repos/{slug}/releases/latest sequentially, and
writes staging drafts to <out>/<asOf>.json for human review. Only
numeric-dotted stable tags (single leading v/V stripped) are drafted.
Uses GITHUB_TOKEN when set in the environment. Never mutates
knowledge/resources/ or generated/.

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
    token: nonEmptyString(process.env["GITHUB_TOKEN"]),
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: GithubLatestFile = {
    observed_at: args.asOf,
    source: "GitHub API (api.github.com)",
    generated_by: "scripts/draft-github-latest.ts",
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
    `drafted versions_latest_stable=${summary.drafted.versions_latest_stable}`,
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
