#!/usr/bin/env node
/**
 * GitHub repository search drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records with no
 * GitHub identity at all (missing `links.repository` and no GitHub slug
 * from repository URL / `external_ids.github_repo`), ordered by
 * perfect-record popularity (collections*3 + playbooks*2 + evals, via
 * `catalog-core` `rankTargets`), runs exactly one GitHub repository
 * search per record (`q=<record slug or name> in:name`) sequentially,
 * and writes strictly-accepted drafts to
 * `staging/github-repo-search/<asOf>.json` for review. Never mutates
 * `knowledge/resources/` or `generated/`.
 *
 * STRICT acceptance (wrong-repo links are worse than none); all must
 * hold, else the record is skipped and counted in
 * `summary.skipped_by_reason`:
 * 1. Exactly one search result whose `full_name` repo segment
 *    case-insensitively equals the record id slug (last segment of
 *    the id) or the `spec.package_name` basename.
 * 2. Secondary evidence: description or homepage mentions the record
 *    name, OR repo homepage domain equals the record official_site
 *    domain, OR owner login matches the record maintainer
 *    name/url domain when present.
 * 3. Repo is not a fork and not archived.
 * Additionally the normalized repo URL must not canonicalize to the
 * record's official_site or documentation (duplicate-label guard).
 * Auth: `GITHUB_TOKEN` from the environment when present (never
 * logged); a rate-limit response stops the run.
 *
 * Usage: npx tsx scripts/draft-github-repo-search.ts [--limit N] [--offset N] [--out DIR] [--as-of DATE]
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
import { canonicalizeUrl, githubSlug } from "./draft-github-homepage-docs";

export { canonicalizeUrl, githubSlug };

export const CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_LIMIT = 100;
export const MAX_LIMIT = 200;
export const DEFAULT_OUT_DIR = "staging/github-repo-search";
export const TIMEOUT_MS = 10_000;

export type DraftFieldKey = "links.repository";
export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };
export type DraftFields = Partial<Record<DraftFieldKey, DraftField>>;

export type DraftEntry = {
  record_id: string;
  observed_at: string;
  source_url: string;
  fields: DraftFields;
};

export type DraftError = { record_id: string; source_url: string; reason: string };

export type SkipReason =
  | "no_exact_match"
  | "ambiguous_multiple_exact_matches"
  | "fork"
  | "archived"
  | "insufficient_evidence"
  | "duplicate_canonical"
  | "invalid_repo_url";

export type RunSummary = {
  observed_at: string;
  limit: number;
  offset: number;
  selected: number;
  succeeded: number;
  failed: number;
  stopped_early_rate_limit: boolean;
  drafted: { links_repository: number };
  skipped_dupes: number;
  skipped_by_reason: Partial<Record<SkipReason, number>>;
};

export type GithubRepoSearchFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary | null;
  runs: RunSummary[];
  drafts: DraftEntry[];
  errors: DraftError[];
};

export type CliArgs = {
  limit: number;
  offset: number;
  outDir: string;
  asOf: string;
  help: boolean;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<{
  ok: boolean;
  status: number;
  headers?: { get: (name: string) => string | null };
  json: () => Promise<unknown>;
}>;

export type Evaluated = {
  draft: DraftEntry | null;
  skipReason: SkipReason | null;
  errorReason: string | null;
};

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Last `:`/`/` segment of a record id, e.g. `tech:foo-bar` -> `foo-bar`. */
export function recordSlugFromId(id: string): string {
  const afterColon = id.split(":").pop() ?? id;
  const afterSlash = afterColon.split("/").pop() ?? afterColon;
  return afterSlash.trim();
}

/** Basename of `spec.package_name` (last `/` segment), else null. */
export function packageNameBasename(record: CatalogRecord): string | null {
  const spec = isRecord(record.spec) ? record.spec : null;
  const value = nonEmptyString(spec?.["package_name"]);
  if (!value) return null;
  const base = value
    .split("/")
    .filter((part) => part.trim().length > 0)
    .pop();
  return base ? base.trim() : null;
}

/** Lowercased exact-name targets for a record: id slug + package basename. */
export function exactNameTargets(record: CatalogRecord): Set<string> {
  const targets = new Set<string>();
  const slug = recordSlugFromId(record.id).toLowerCase();
  if (slug) targets.add(slug);
  const pkg = packageNameBasename(record)?.toLowerCase();
  if (pkg) targets.add(pkg);
  return targets;
}

/** True when a record has no repository link and no GitHub slug at all. */
export function hasRepoGap(record: CatalogRecord): boolean {
  return !nonEmptyString(record.links?.repository) && githubSlug(record) === null;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
  offset = 0,
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const skip = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  const eligible = records.filter(hasRepoGap);
  if (eligible.length === 0) return [];
  const ranked = rankTargets(eligible.map(classifyRecord), popularity, eligible.length);
  const rankById = new Map(ranked.map((target, index) => [target.id, index]));
  return [...eligible]
    .sort(
      (a, b) =>
        (rankById.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
          (rankById.get(b.id) ?? Number.MAX_SAFE_INTEGER) || compareStrings(a.id, b.id),
    )
    .slice(skip, skip + capped);
}

/** The single search term for a record: id slug, else the record name. */
export function searchTerm(record: CatalogRecord): string {
  return recordSlugFromId(record.id) || nonEmptyString(record.name) || record.id;
}

export function buildSearchUrl(record: CatalogRecord): string {
  return `https://api.github.com/search/repositories?q=${encodeURIComponent(
    `${searchTerm(record)} in:name`,
  )}`;
}

/** Parse `owner/repo` from a full_name; null when not exactly two clean segments. */
export function parseFullName(value: unknown): { owner: string; repo: string } | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  const parts = text.split("/");
  if (parts.length !== 2) return null;
  const [owner, repoRaw] = parts as [string, string];
  const repo = repoRaw.replace(/\.git$/i, "");
  if (!owner || !repo || owner === "." || owner === ".." || repo === "." || repo === "..") {
    return null;
  }
  if (/\s/.test(owner) || /\s/.test(repo)) return null;
  return { owner, repo };
}

/**
 * Normalized `https://github.com/owner/repo` from an html_url
 * (userinfo/query/hash collapsed, `.git`/trailing slash stripped),
 * falling back to the item full_name.
 */
export function normalizeRepoUrl(value: unknown, fullName?: unknown): string | null {
  const text = nonEmptyString(value);
  if (text) {
    try {
      const parsed = new URL(text);
      if (parsed.protocol === "https:" && parsed.hostname.toLowerCase() === "github.com") {
        const segments = parsed.pathname.split("/").filter((part) => part.length > 0);
        if (segments.length === 2) {
          const [owner, repoRaw] = segments as [string, string];
          const repo = decodeURIComponent(repoRaw).replace(/\.git$/i, "");
          const cleanOwner = decodeURIComponent(owner);
          if (
            cleanOwner &&
            repo &&
            cleanOwner !== "." &&
            cleanOwner !== ".." &&
            repo !== "." &&
            repo !== ".." &&
            !/\s/.test(cleanOwner) &&
            !/\s/.test(repo)
          ) {
            return `https://github.com/${cleanOwner}/${repo}`;
          }
        }
      }
    } catch {
      // fall through to full_name
    }
  }
  const parsedName = parseFullName(fullName);
  return parsedName ? `https://github.com/${parsedName.owner}/${parsedName.repo}` : null;
}

function domainOf(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  try {
    const host = new URL(text).hostname.toLowerCase().replace(/^www\./, "");
    return host.length > 0 ? host : null;
  } catch {
    return null;
  }
}

function ownerMatchesMaintainer(owner: string, record: CatalogRecord): boolean {
  const maintainer = isRecord(record.maintainer) ? record.maintainer : null;
  if (!maintainer) return false;
  const ownerLower = owner.toLowerCase();
  const name = nonEmptyString(maintainer["name"]);
  if (name) {
    if (ownerLower === name.trim().toLowerCase()) return true;
    const slugified = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (slugified && ownerLower === slugified) return true;
  }
  const domain = domainOf(maintainer["url"]);
  if (domain) {
    if (ownerLower === domain) return true;
    const labels = domain.split(".").filter((label) => label.length > 0);
    if (labels.length > 0 && ownerLower === labels[0]) return true;
    if (labels.length > 1 && ownerLower === labels[labels.length - 2]) return true;
  }
  return false;
}

/** Acceptance rule 2: name mention, homepage-domain match, or owner/maintainer match. */
export function hasSecondaryEvidence(
  record: CatalogRecord,
  item: Record<string, unknown>,
  owner: string,
): boolean {
  const name = nonEmptyString(record.name)?.toLowerCase();
  const description = nonEmptyString(item["description"]);
  const homepage = nonEmptyString(item["homepage"]) ?? nonEmptyString(item["homepage_url"]);
  if (name) {
    if (description?.toLowerCase().includes(name)) return true;
    if (homepage?.toLowerCase().includes(name)) return true;
  }
  const homepageDomain = domainOf(homepage);
  const officialDomain = domainOf(record.links?.official_site);
  if (homepageDomain && officialDomain && homepageDomain === officialDomain) return true;
  return ownerMatchesMaintainer(owner, record);
}

function evaluateSearchResults(
  record: CatalogRecord,
  searchDoc: unknown,
  observedAt: string,
): Evaluated {
  if (!hasRepoGap(record)) {
    return { draft: null, skipReason: null, errorReason: "record already has a GitHub identity" };
  }
  if (!isRecord(searchDoc) || !Array.isArray(searchDoc["items"])) {
    return {
      draft: null,
      skipReason: null,
      errorReason: "GitHub search response is not an object with items array",
    };
  }
  const items = searchDoc["items"] as unknown[];
  const targets = exactNameTargets(record);
  const exact: { item: Record<string, unknown>; position: number; owner: string; repo: string }[] =
    [];
  items.forEach((raw, index) => {
    if (!isRecord(raw)) return;
    const parsed = parseFullName(raw["full_name"]);
    if (!parsed) return;
    if (targets.has(parsed.repo.toLowerCase())) {
      exact.push({ item: raw, position: index + 1, owner: parsed.owner, repo: parsed.repo });
    }
  });
  if (exact.length === 0) {
    return { draft: null, skipReason: "no_exact_match", errorReason: null };
  }
  if (exact.length > 1) {
    return { draft: null, skipReason: "ambiguous_multiple_exact_matches", errorReason: null };
  }
  const match = exact[0] as (typeof exact)[number];
  const { item } = match;
  if (item["fork"] === true) {
    return { draft: null, skipReason: "fork", errorReason: null };
  }
  if (item["archived"] === true) {
    return { draft: null, skipReason: "archived", errorReason: null };
  }
  const repoUrl = normalizeRepoUrl(item["html_url"], item["full_name"]);
  if (!repoUrl) {
    return { draft: null, skipReason: "invalid_repo_url", errorReason: null };
  }
  const canonical = canonicalizeUrl(repoUrl);
  const existingCanonicals = new Set(
    [record.links?.official_site, record.links?.documentation]
      .map((value) => canonicalizeUrl(value))
      .filter((value): value is string => value !== null),
  );
  if (canonical !== null && existingCanonicals.has(canonical)) {
    return { draft: null, skipReason: "duplicate_canonical", errorReason: null };
  }
  if (!hasSecondaryEvidence(record, item, match.owner)) {
    return { draft: null, skipReason: "insufficient_evidence", errorReason: null };
  }
  const fullName = nonEmptyString(item["full_name"]) ?? `${match.owner}/${match.repo}`;
  const description = nonEmptyString(item["description"]) ?? "";
  return {
    skipReason: null,
    errorReason: null,
    draft: {
      record_id: record.id,
      observed_at: observedAt,
      source_url: repoUrl,
      fields: {
        "links.repository": {
          before: null,
          draft_after: repoUrl,
          evidence_note: `GitHub search exact-name match for ${record.id}: ${fullName} — "${description}" (search rank ${match.position}, acceptance rules v1)`,
        },
      },
    },
  };
}

export { evaluateSearchResults };

/** Build one draft from a search response document, or null when skipped/errored. */
export function buildDraft(
  record: CatalogRecord,
  searchDoc: unknown,
  observedAt: string,
): DraftEntry | null {
  return evaluateSearchResults(record, searchDoc, observedAt).draft;
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

class RateLimitError extends Error {}

/** Search sequentially (one search per record) and build drafts. */
export async function collectDrafts(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    offset?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
    token?: string | null;
  },
): Promise<{ drafts: DraftEntry[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const offset = options.offset ?? 0;
  const selected = selectRecords(records, limit, options.popularity, offset);
  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];
  const skippedByReason: Partial<Record<SkipReason, number>> = {};
  let skippedDupes = 0;
  let stoppedEarlyRateLimit = false;

  const fetchJson = async (url: string): Promise<unknown> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await options.fetchFn(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "toolchain-github-repo-search/0.1",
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
    const searchUrl = buildSearchUrl(record);
    try {
      const searchDoc = await fetchJson(searchUrl);
      const evaluated = evaluateSearchResults(record, searchDoc, options.observedAt);
      if (evaluated.draft) {
        drafts.push(evaluated.draft);
      } else if (evaluated.skipReason) {
        skippedByReason[evaluated.skipReason] = (skippedByReason[evaluated.skipReason] ?? 0) + 1;
        if (evaluated.skipReason === "duplicate_canonical") skippedDupes += 1;
      } else {
        errors.push({
          record_id: record.id,
          source_url: searchUrl,
          reason: evaluated.errorReason ?? "no draftable repository in search response",
        });
      }
    } catch (err) {
      errors.push({
        record_id: record.id,
        source_url: searchUrl,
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
  let draftedRepos = 0;
  for (const draft of drafts) {
    if (draft.fields["links.repository"]) draftedRepos += 1;
  }
  return {
    drafts,
    errors,
    summary: {
      observed_at: options.observedAt,
      limit,
      offset: Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0,
      selected: selected.length,
      succeeded: drafts.length,
      failed: errors.length,
      stopped_early_rate_limit: stoppedEarlyRateLimit,
      drafted: { links_repository: draftedRepos },
      skipped_dupes: skippedDupes,
      skipped_by_reason: skippedByReason,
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
    offset: 0,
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
      case "--offset": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 0) {
          throw new Error(`--offset must be a non-negative integer (got ${raw})`);
        }
        args.offset = value;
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

const USAGE = `Usage: npx tsx scripts/draft-github-repo-search.ts [--limit N] [--offset N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with no GitHub identity at all
(missing links.repository and no external github_repo, ordered by
perfect popularity, score-primary), runs exactly one GitHub search per
record (q=<record slug in:name>) sequentially, and writes staging
drafts to <out>/<asOf>.json for human review. A repository is drafted
only under strict acceptance: exactly one exact-name match, secondary
name/domain/maintainer evidence, not a fork or archived, and not a
canonical duplicate of official_site/documentation. Uses GITHUB_TOKEN
when set in the environment. Never mutates knowledge/resources/ or
generated/.

Options:
  --limit <N>     Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --offset <N>    Skip the first N ranked records (default 0; use with
                  --limit for follow-up batches beyond the popularity top)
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
    offset: args.offset,
    observedAt: args.asOf,
    popularity: loadPopularity(),
    token: nonEmptyString(process.env["GITHUB_TOKEN"]),
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: GithubRepoSearchFile = {
    observed_at: args.asOf,
    source: "GitHub API (api.github.com)",
    generated_by: "scripts/draft-github-repo-search.ts",
    summary,
    runs: [summary],
    drafts,
    errors,
  };
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `offset      ${summary.offset}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `drafted links_repository=${summary.drafted.links_repository}`,
    `skipped_dupes ${summary.skipped_dupes}`,
    `skipped_by_reason ${JSON.stringify(summary.skipped_by_reason)}`,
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
