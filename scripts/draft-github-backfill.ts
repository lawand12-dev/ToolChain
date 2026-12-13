#!/usr/bin/env node
/**
 * GitHub-API backfill drafts: maintainer (repo owner) and license (SPDX).
 *
 * Reads `generated/catalog.json` read-only, selects records that have a
 * GitHub identity (`links.repository` on github.com, or a well-shaped
 * `external_ids.github_repo`) and still miss `maintainer` and/or
 * `license.spdx`, ordered by perfect-record popularity (collections*3 +
 * playbooks*2 + evals, via `catalog-core` `rankTargets`), fetches each
 * repository from `api.github.com` sequentially
 * (`GET /repos/{owner}/{repo}` plus `GET /repos/{owner}/{repo}/license`
 * when license is missing), and writes sourced drafts to
 * `staging/github-backfill/<asOf>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates
 * `knowledge/resources/` or `generated/`.
 *
 * Derivation rules (nothing guessed):
 * - Maintainer comes from the repository `owner`: `login` as name,
 *   `company` when GitHub reports type `Organization`, else `unknown`;
 *   `url` is the owner's `html_url`. The evidence note states the owner
 *   provenance explicitly.
 * - License comes from the repo license endpoint's `license.spdx_id`,
 *   accepted verbatim unless it is `NOASSERTION`, `OTHER`, a
 *   `LicenseRef-*`, or not a plain SPDX-style token.
 * - Auth: `GITHUB_TOKEN` from the environment when present (never
 *   logged); unauthenticated runs still work at lower rate limits. A
 *   rate-limit response stops the run instead of burning the quota.
 *
 * Usage: npx tsx scripts/draft-github-backfill.ts [--limit N] [--out DIR] [--as-of DATE]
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
export const DEFAULT_LIMIT = 400;
export const MAX_LIMIT = 1000;
export const DEFAULT_OUT_DIR = "staging/github-backfill";
export const TIMEOUT_MS = 10_000;

export type GithubFieldKey = "license.spdx" | "maintainer";
export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };
export type DraftFields = Partial<Record<GithubFieldKey, DraftField>>;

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
  drafted: { license_spdx: number; maintainer: number };
};

export type GithubBackfillFile = {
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
 * when neither yields a clean slug.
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

/** Acceptable GitHub `spdx_id` verbatim (rejects NOASSERTION/OTHER/LicenseRef). */
export function acceptableSpdxId(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  if (text === "NOASSERTION" || text === "OTHER") return null;
  if (text.startsWith("LicenseRef-")) return null;
  if (!/^[A-Za-z0-9][A-Za-z0-9.-]*$/.test(text) || text.length > 60) return null;
  return text;
}

export function hasGithubGap(record: CatalogRecord): boolean {
  return !record.license?.spdx || !record.maintainer;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter((record) => githubSlug(record) !== null && hasGithubGap(record));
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

type MaintainerDraft = { name: string; type: string; url?: string };

/**
 * Build one draft entry from repo + license documents, including only
 * fields the record still misses. Returns null when nothing draftable.
 */
export function buildDraft(
  record: CatalogRecord,
  repoDoc: unknown,
  licenseDoc: unknown,
  observedAt: string,
): DraftEntry | null {
  const slug = githubSlug(record);
  if (!slug || !isRecord(repoDoc)) return null;
  const fields: DraftFields = {};

  if (!record.license?.spdx && isRecord(licenseDoc) && isRecord(licenseDoc["license"])) {
    const spdx = acceptableSpdxId(licenseDoc["license"]["spdx_id"]);
    if (spdx) {
      fields["license.spdx"] = {
        before: record.license?.spdx ?? null,
        draft_after: spdx,
        evidence_note: `GitHub repo license for ${slug}: spdx_id "${spdx}"`,
      };
    }
  }
  if (!record.maintainer && isRecord(repoDoc["owner"])) {
    const owner = repoDoc["owner"];
    const login = nonEmptyString(owner["login"]);
    if (login) {
      const type = owner["type"] === "Organization" ? "company" : "unknown";
      const url = nonEmptyString(owner["html_url"]);
      const maintainer: MaintainerDraft = {
        name: login,
        type,
        ...(url && /^https:\/\//.test(url) ? { url } : {}),
      };
      fields["maintainer"] = {
        before: record.maintainer ?? null,
        draft_after: maintainer,
        evidence_note: `GitHub repository owner for ${slug}: ${login} (${nonEmptyString(owner["type"]) ?? "unknown type"})`,
      };
    }
  }
  if (Object.keys(fields).length === 0) return null;
  const htmlUrl = nonEmptyString(repoDoc["html_url"]);
  return {
    record_id: record.id,
    observed_at: observedAt,
    source_url: htmlUrl && /^https:\/\//.test(htmlUrl) ? htmlUrl : `https://github.com/${slug}`,
    fields,
  };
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
  let stoppedEarlyRateLimit = false;

  const fetchJson = async (url: string): Promise<unknown> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await options.fetchFn(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "toolchain-github-backfill/0.1",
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
      let licenseDoc: unknown = null;
      if (!record.license?.spdx) {
        try {
          licenseDoc = await fetchJson(`${repoUrl}/license`);
        } catch (err) {
          if (err instanceof RateLimitError) throw err;
          licenseDoc = null; // no license file found: license field simply not drafted
        }
      }
      const draft = buildDraft(record, repoDoc, licenseDoc, options.observedAt);
      if (draft) drafts.push(draft);
      else {
        errors.push({
          record_id: record.id,
          source_url: repoUrl,
          reason: "no draftable fields in GitHub response (all gaps underivable)",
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
  const drafted = { license_spdx: 0, maintainer: 0 };
  for (const draft of drafts) {
    if (draft.fields["license.spdx"]) drafted.license_spdx += 1;
    if (draft.fields["maintainer"]) drafted.maintainer += 1;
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

const USAGE = `Usage: npx tsx scripts/draft-github-backfill.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with a GitHub identity still
missing maintainer and/or license.spdx (ordered by perfect popularity,
score-primary), fetches api.github.com sequentially, and writes staging
drafts to <out>/<asOf>.json for human review. Uses GITHUB_TOKEN when
set in the environment. Never mutates knowledge/resources/ or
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
  const file: GithubBackfillFile = {
    observed_at: args.asOf,
    source: "GitHub API (api.github.com)",
    generated_by: "scripts/draft-github-backfill.ts",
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
    `drafted license_spdx=${summary.drafted.license_spdx} maintainer=${summary.drafted.maintainer}`,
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
