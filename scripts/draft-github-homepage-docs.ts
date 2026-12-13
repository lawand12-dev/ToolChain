#!/usr/bin/env node
/**
 * GitHub homepage documentation drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records missing
 * `links.documentation` that still have a GitHub identity
 * (`links.repository` on github.com, or a well-shaped
 * `external_ids.github_repo`), ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via `catalog-core`
 * `rankTargets`), fetches each repository from `api.github.com`
 * sequentially, and writes sourced drafts to
 * `staging/github-homepage-docs/<asOf>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates
 * `knowledge/resources/` or `generated/`.
 *
 * Derivation rule (nothing guessed): the repository homepage (the API
 * `homepage` field, with `homepage_url` accepted as a fallback) is
 * drafted as `links.documentation` only when it is an https URL whose
 * canonical form (userinfo/hash/trailing slash/`.git` stripped,
 * scheme+host lowercased) differs from the record's official_site,
 * repository, and existing documentation. Canonical duplicates are
 * counted in `summary.skipped_dupes`; missing/non-https homepages and
 * fetch failures are recorded in `errors`. Auth: `GITHUB_TOKEN` from
 * the environment when present (never logged); a rate-limit response
 * (403 with `x-ratelimit-remaining: 0`) stops the run.
 *
 * Usage: npx tsx scripts/draft-github-homepage-docs.ts [--limit N] [--out DIR] [--as-of DATE]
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
export const DEFAULT_LIMIT = 500;
export const MAX_LIMIT = 1000;
export const DEFAULT_OUT_DIR = "staging/github-homepage-docs";
export const TIMEOUT_MS = 10_000;

export type DraftFieldKey = "links.documentation";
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
  drafted: { links_documentation: number };
  skipped_dupes: number;
};

export type GithubHomepageDocsFile = {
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
 * Canonical form for duplicate-label detection: strip userinfo and hash,
 * lowercase scheme/host, trim trailing slashes and a `.git` suffix from
 * the path. Path/query case is preserved (only scheme/host are
 * case-insensitive).
 */
export function canonicalizeUrl(value: unknown): string | null {
  const url = nonEmptyString(value);
  if (!url) return null;
  try {
    const parsed = new URL(url);
    parsed.username = "";
    parsed.password = "";
    parsed.hash = "";
    const pathname = parsed.pathname.replace(/\/+$/, "").replace(/\.git$/i, "");
    return `${parsed.protocol.toLowerCase()}//${parsed.host.toLowerCase()}${pathname}${parsed.search}`;
  } catch {
    return null;
  }
}

/**
 * The repository homepage when it is a usable https URL, else null.
 * Userinfo credentials are stripped before anything is persisted; an
 * ordinary homepage is returned verbatim.
 */
function httpsHomepage(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  try {
    const parsed = new URL(text);
    if (parsed.protocol !== "https:" || !parsed.hostname) return null;
    if (parsed.username || parsed.password) {
      parsed.username = "";
      parsed.password = "";
      return parsed.href;
    }
    return text;
  } catch {
    return null;
  }
}

/** True when a record is missing `links.documentation`. */
export function hasDocsGap(record: CatalogRecord): boolean {
  return !record.links?.documentation;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter((record) => githubSlug(record) !== null && hasDocsGap(record));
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

type Evaluated = {
  draft: DraftEntry | null;
  /** True when an https homepage existed but canonicalized to an existing link label. */
  skippedDupe: boolean;
  /** Failure reason when neither a draft nor a dupe skip applies. */
  errorReason: string | null;
};

function evaluateDraft(record: CatalogRecord, repoDoc: unknown, observedAt: string): Evaluated {
  const slug = githubSlug(record);
  if (!slug) return { draft: null, skippedDupe: false, errorReason: "record has no GitHub slug" };
  if (!isRecord(repoDoc)) {
    return { draft: null, skippedDupe: false, errorReason: "GitHub response is not a JSON object" };
  }
  if (!hasDocsGap(record)) {
    return {
      draft: null,
      skippedDupe: false,
      errorReason: "record already has links.documentation",
    };
  }
  // The GitHub API names this field `homepage`; accept `homepage_url` too.
  const rawHomepage =
    nonEmptyString(repoDoc["homepage"]) ?? nonEmptyString(repoDoc["homepage_url"]);
  const homepage = httpsHomepage(rawHomepage);
  if (!homepage) {
    return {
      draft: null,
      skippedDupe: false,
      errorReason: rawHomepage
        ? "homepage_url is not an https URL"
        : "missing homepage_url in GitHub response",
    };
  }
  const canonical = canonicalizeUrl(homepage);
  const existingCanonicals = new Set(
    [record.links?.official_site, record.links?.repository, record.links?.documentation]
      .map((value) => canonicalizeUrl(value))
      .filter((value): value is string => value !== null),
  );
  if (canonical !== null && existingCanonicals.has(canonical)) {
    return { draft: null, skippedDupe: true, errorReason: null };
  }
  const htmlUrl = nonEmptyString(repoDoc["html_url"]);
  return {
    skippedDupe: false,
    errorReason: null,
    draft: {
      record_id: record.id,
      observed_at: observedAt,
      source_url: htmlUrl && /^https:\/\//.test(htmlUrl) ? htmlUrl : `https://github.com/${slug}`,
      fields: {
        "links.documentation": {
          before: null,
          draft_after: homepage,
          evidence_note: `GitHub repository homepage_url for ${slug}: "${homepage}"`,
        },
      },
    },
  };
}

/**
 * Build one draft entry from a repository document: the https
 * homepage as `links.documentation`, unless it canonicalizes to
 * the record's official_site/repository/documentation. Returns null
 * when nothing is draftable.
 */
export function buildDraft(
  record: CatalogRecord,
  repoDoc: unknown,
  observedAt: string,
): DraftEntry | null {
  return evaluateDraft(record, repoDoc, observedAt).draft;
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

class RateLimitError extends Error {}

/** Fetch repos sequentially and build drafts; failures never abort (except rate limit). */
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
  let skippedDupes = 0;
  let stoppedEarlyRateLimit = false;

  const fetchJson = async (url: string): Promise<unknown> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await options.fetchFn(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "toolchain-github-homepage-docs/0.1",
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
    const repoUrl = `https://api.github.com/repos/${slug}`;
    try {
      const repoDoc = await fetchJson(repoUrl);
      const evaluated = evaluateDraft(record, repoDoc, options.observedAt);
      if (evaluated.draft) {
        drafts.push(evaluated.draft);
      } else if (evaluated.skippedDupe) {
        skippedDupes += 1;
      } else {
        errors.push({
          record_id: record.id,
          source_url: repoUrl,
          reason: evaluated.errorReason ?? "no draftable homepage in GitHub response",
        });
      }
    } catch (err) {
      errors.push({
        record_id: record.id,
        source_url: repoUrl,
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
  let draftedDocs = 0;
  for (const draft of drafts) {
    if (draft.fields["links.documentation"]) draftedDocs += 1;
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
      drafted: { links_documentation: draftedDocs },
      skipped_dupes: skippedDupes,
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

const USAGE = `Usage: npx tsx scripts/draft-github-homepage-docs.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with a GitHub identity still
missing links.documentation (ordered by perfect popularity,
score-primary), fetches api.github.com sequentially, and writes staging
drafts to <out>/<asOf>.json for human review. The repository
homepage is drafted only when it is https and does not
canonicalize to the record's official_site, repository, or existing
documentation. Uses GITHUB_TOKEN when set in the environment.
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
    token: nonEmptyString(process.env["GITHUB_TOKEN"]),
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: GithubHomepageDocsFile = {
    observed_at: args.asOf,
    source: "GitHub API (api.github.com)",
    generated_by: "scripts/draft-github-homepage-docs.ts",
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
    `drafted links_documentation=${summary.drafted.links_documentation}`,
    `skipped_dupes ${summary.skipped_dupes}`,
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
