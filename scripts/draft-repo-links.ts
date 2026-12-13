#!/usr/bin/env node
/**
 * Repository-link drafts from `external_ids.github_repo` (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records missing
 * `links.repository` that carry a well-shaped `external_ids.github_repo`
 * (`owner/repo`), ordered by perfect-record popularity (collections*3 +
 * playbooks*2 + evals, via `catalog-core` `rankTargets`), and writes
 * deterministic drafts (`https://github.com/<owner/repo>`) to
 * `staging/repo-links/<asOf>.json` for review and
 * `scripts/apply-staging-drafts.ts`. Never mutates `knowledge/resources/`
 * or `generated/`; no network access.
 *
 * Guards (a record failing any guard is skipped, never guessed):
 * - `links.repository` already present (non-empty) — excluded.
 * - `external_ids.github_repo` malformed (not `owner/repo` shape per the
 *   `resource.base.schema.json` pattern, or a `.`/`..` segment) — skipped.
 * - Derived URL canonicalizes to the record's existing
 *   `links.official_site` or `links.documentation` — skipped
 *   (validate-references rejects one canonical URL under two link labels).
 *
 * Cross-record note: this script does not deduplicate against records
 * that already carry `links.repository`, but that is no longer a
 * blocker — validate-references now allows distinct packages/products
 * to share one repository URL (monorepos: warning only) and only
 * rejects duplicates that also share the same package identity
 * (`spec.package_name` / npm/pypi/crates external id), which stays in
 * validate as the same-package guard. Review the draft file (and
 * `npm run validate` output) before applying.
 *
 * Usage: npx tsx scripts/draft-repo-links.ts [--limit N] [--out DIR] [--as-of DATE]
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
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
export const MAX_LIMIT = 1000;
export const DEFAULT_OUT_DIR = "staging/repo-links";
/** `external_ids.github_repo` pattern from resource.base.schema.json. */
export const GITHUB_REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

export type DraftFieldKey = "links.repository";

export type DraftField = {
  before: unknown;
  draft_after: unknown;
  evidence_note: string;
};

export type DraftFields = Partial<Record<DraftFieldKey, DraftField>>;

export type DraftEntry = {
  record_id: string;
  observed_at: string;
  source_url: string;
  fields: DraftFields;
};

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  drafted: {
    links_repository: number;
  };
  skipped_malformed: number;
  skipped_dupes: number;
};

export type RepoLinksFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary | null;
  runs: RunSummary[];
  drafts: DraftEntry[];
  errors: [];
};

export type CliArgs = {
  limit: number;
  outDir: string;
  asOf: string;
  help: boolean;
};

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Canonical form for duplicate-label checks: strip hash and userinfo,
 * lowercase scheme/host, trim trailing slashes and a `.git` suffix from
 * the path. Path case is preserved (only scheme/host are
 * case-insensitive), matching `catalog-schema` `canonicalizeUrl`.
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
    return `${parsed.protocol.toLowerCase()}//${parsed.host.toLowerCase()}${pathname}`;
  } catch {
    return null;
  }
}

/**
 * Derive `https://github.com/<owner/repo>` from `external_ids.github_repo`.
 * Returns null when the value is not a well-formed `owner/repo` slug
 * (schema pattern, plus `.`/`..` segments rejected).
 */
export function deriveRepositoryUrl(githubRepo: unknown): string | null {
  const slug = nonEmptyString(githubRepo);
  if (!slug || !GITHUB_REPO_PATTERN.test(slug)) return null;
  const [owner, repo] = slug.split("/");
  if (!owner || !repo || owner === "." || owner === ".." || repo === "." || repo === "..") {
    return null;
  }
  return `https://github.com/${owner}/${repo}`;
}

/** True when a record is missing `links.repository`. */
export function hasRepoGap(record: CatalogRecord): boolean {
  return !record.links?.repository;
}

function isDuplicateCanonical(record: CatalogRecord, derivedUrl: string): boolean {
  const derived = canonicalizeUrl(derivedUrl);
  if (derived === null) return false;
  return [record.links?.official_site, record.links?.documentation].some(
    (value) => canonicalizeUrl(value) === derived,
  );
}

type Analyzed = {
  eligible: CatalogRecord[];
  skippedMalformed: number;
  skippedDupes: number;
};

function analyzeRecords(records: CatalogRecord[]): Analyzed {
  const eligible: CatalogRecord[] = [];
  let skippedMalformed = 0;
  let skippedDupes = 0;
  for (const record of records) {
    if (!hasRepoGap(record)) continue;
    const derived = deriveRepositoryUrl(record.external_ids?.github_repo);
    if (derived === null) {
      skippedMalformed += 1;
      continue;
    }
    if (isDuplicateCanonical(record, derived)) {
      skippedDupes += 1;
      continue;
    }
    eligible.push(record);
  }
  return { eligible, skippedMalformed, skippedDupes };
}

function rankRecords(
  eligible: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts>,
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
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
 * Select records missing `links.repository` with a derivable,
 * non-duplicate GitHub URL, ordered by perfect-record popularity
 * (`rankTargets`: priority_score desc, then collections / playbooks /
 * evals desc, tier asc, id asc), capped at `limit`.
 */
export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  return rankRecords(analyzeRecords(records).eligible, limit, popularity);
}

/**
 * Build one staging draft entry, or null when the record already has a
 * repository, its `github_repo` is malformed, or the derived URL
 * canonicalizes to its existing official_site/documentation.
 */
export function buildDraft(record: CatalogRecord, observedAt: string): DraftEntry | null {
  if (!hasRepoGap(record)) return null;
  const slug = record.external_ids?.github_repo;
  const derived = deriveRepositoryUrl(slug);
  if (derived === null) return null;
  if (isDuplicateCanonical(record, derived)) return null;
  return {
    record_id: record.id,
    observed_at: observedAt,
    source_url: derived,
    fields: {
      "links.repository": {
        before: record.links?.repository ?? null,
        draft_after: derived,
        evidence_note: `external_ids.github_repo: ${nonEmptyString(slug)}`,
      },
    },
  };
}

/**
 * Build drafts for the selected records in popularity-rank order.
 * Skip counts cover every record missing `links.repository` in the
 * input, regardless of `limit`.
 */
export function collectDrafts(
  records: CatalogRecord[],
  options: {
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
  },
): { drafts: DraftEntry[]; summary: RunSummary } {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const analyzed = analyzeRecords(records);
  const selected = rankRecords(analyzed.eligible, limit, options.popularity ?? new Map());
  const drafts = selected
    .map((record) => buildDraft(record, options.observedAt))
    .filter((draft): draft is DraftEntry => draft !== null);
  return {
    drafts,
    summary: {
      observed_at: options.observedAt,
      limit,
      selected: drafts.length,
      drafted: { links_repository: drafts.length },
      skipped_malformed: analyzed.skippedMalformed,
      skipped_dupes: analyzed.skippedDupes,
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
    const evalFiles = readdirSync("evals")
      .filter((file) => file.endsWith(".jsonl"))
      .sort(compareStrings);
    for (const file of evalFiles) {
      for (const line of readFileSync(join("evals", file), "utf8").split("\n")) {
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

const USAGE = `Usage: npx tsx scripts/draft-repo-links.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records missing links.repository with a
well-shaped external_ids.github_repo (ordered by perfect popularity,
score-primary), derives https://github.com/<owner/repo> deterministically,
and writes staging drafts to <out>/<asOf>.json for review/apply.
Skips malformed github_repo values and derived URLs that canonicalize to
the record's existing official_site/documentation. Never mutates
knowledge/resources/ or generated/.

Options:
  --limit <N>     Max records to draft (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>     Output directory (default ${DEFAULT_OUT_DIR})
  --as-of <DATE>  YYYY-MM-DD output date (default today, UTC)
  --help          Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

function main(argv: string[] = process.argv.slice(2)): void {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }

  const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
  const { drafts, summary } = collectDrafts(records, {
    limit: args.limit,
    observedAt: args.asOf,
    popularity: loadPopularity(),
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  const file: RepoLinksFile = {
    observed_at: args.asOf,
    source: "external_ids.github_repo (generated catalog)",
    generated_by: "scripts/draft-repo-links.ts",
    summary,
    runs: [summary],
    drafts,
    errors: [],
  };
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `selected    ${summary.selected}`,
    `drafted links_repository=${summary.drafted.links_repository}`,
    `skipped_malformed ${summary.skipped_malformed}`,
    `skipped_dupes ${summary.skipped_dupes}`,
    `file        ${outPath}`,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main();
}
