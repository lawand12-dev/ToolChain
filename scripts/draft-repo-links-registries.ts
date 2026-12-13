#!/usr/bin/env node
/**
 * Repository-link drafts from registry metadata (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects records missing
 * `links.repository` that carry an npm/PyPI/crates identity (from
 * `external_ids` or a matching `spec`), ordered by perfect-record
 * popularity (collections*3 + playbooks*2 + evals, via `catalog-core`
 * `rankTargets`), fetches each package sequentially from its registry,
 * and writes deterministic drafts to `staging/repo-links-registries/
 * <asOf>.json` for review and `scripts/apply-staging-drafts.ts`. Never
 * mutates `knowledge/resources/` or `generated/`.
 *
 * Sources, in order:
 * - npm: packument `repository` (string or `{url}`), then the latest
 *   version document's `repository`.
 * - PyPI: `info.project_urls` by label priority (Source > Source Code >
 *   Code > Repository/Repo, case-insensitive); `info.home_page` only when
 *   it is a github.com URL.
 * - crates.io: `crate.repository`.
 *
 * Normalization: `git+https://`, `git://`, `ssh://git@…`, and scp-style
 * `git@host:owner/repo` become `https://…`; userinfo is stripped, a
 * trailing `.git` and slashes are removed, and plain `http://` is
 * upgraded only for known code hosts (github.com, gitlab.com,
 * bitbucket.org). Anything that does not canonicalize to an `https://`
 * URL with a dotted host, or that canonicalizes to the record's existing
 * `links.official_site` / `links.documentation`, is skipped — never
 * guessed.
 *
 * Usage: npx tsx scripts/draft-repo-links-registries.ts [--limit N] [--out DIR] [--as-of DATE]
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
export const MAX_LIMIT = 1000;
export const DEFAULT_OUT_DIR = "staging/repo-links-registries";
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

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  drafted: number;
  skipped_no_repository: number;
  skipped_dupes: number;
  by_ecosystem: { npm: number; pypi: number; crates: number };
};

export type RepoLinksRegistriesFile = {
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

export type RegistryEcosystem = "npm" | "pypi" | "crates";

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
 * Canonical form for duplicate-label checks: strip hash and userinfo,
 * lowercase scheme/host, trim trailing slashes and a `.git` suffix.
 * Matches `canonicalizeUrl` in scripts/draft-repo-links.ts.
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

const CODE_HOSTS = new Set(["github.com", "gitlab.com", "bitbucket.org"]);

/**
 * Normalize a registry repository field to a clean `https://` URL, or null
 * when it cannot be made one honestly. Handles `git+https://`, `git://`,
 * `ssh://git@host/…`, and scp-style `git@host:owner/repo`.
 */
export function normalizeRepositoryUrl(raw: unknown): string | null {
  const text = nonEmptyString(raw);
  if (!text) return null;
  let candidate = text;
  const scp = /^git@([^:/]+):(.+)$/.exec(candidate);
  if (scp?.[1] && scp?.[2]) candidate = `https://${scp[1]}/${scp[2]}`;
  candidate = candidate.replace(/^git\+/, "");
  if (candidate.startsWith("git://")) candidate = `https://${candidate.slice("git://".length)}`;
  if (candidate.startsWith("ssh://")) {
    candidate = candidate.replace(/^ssh:\/\/(?:[^@/]+@)?/, "https://");
  }
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }
  const host = parsed.host.toLowerCase();
  if (!host.includes(".")) return null;
  if (parsed.protocol === "http:") {
    if (!CODE_HOSTS.has(host)) return null;
    parsed.protocol = "https:";
  }
  if (parsed.protocol !== "https:") return null;
  parsed.username = "";
  parsed.password = "";
  parsed.hash = "";
  const pathname = parsed.pathname.replace(/\/+$/, "").replace(/\.git$/i, "");
  if (!pathname || pathname === "/") return null;
  return `https://${host}${pathname}${parsed.search}`;
}

const PYPI_ECOSYSTEMS = new Set(["pypi", "PyPI"]);
const CRATES_ECOSYSTEMS = new Set(["crates.io", "cargo", "Cargo", "crates"]);

/**
 * Registry identity for a record: npm first, then PyPI, then crates, from
 * `external_ids` or a matching `spec.package_ecosystem`/`package_name`.
 */
export function registryIdentity(
  record: CatalogRecord,
): { ecosystem: RegistryEcosystem; packageName: string } | null {
  const npmName =
    nonEmptyString(record.external_ids?.npm_package) ??
    (record.spec?.["package_ecosystem"] === "npm"
      ? nonEmptyString(record.spec?.["package_name"])
      : null);
  if (npmName) return { ecosystem: "npm", packageName: npmName };
  const eco = record.spec?.["package_ecosystem"];
  const pypiName =
    nonEmptyString(record.external_ids?.pypi_package) ??
    (typeof eco === "string" && PYPI_ECOSYSTEMS.has(eco)
      ? nonEmptyString(record.spec?.["package_name"])
      : null);
  if (pypiName) return { ecosystem: "pypi", packageName: pypiName };
  const cratesName =
    nonEmptyString(record.external_ids?.crates_crate) ??
    (typeof eco === "string" && CRATES_ECOSYSTEMS.has(eco)
      ? nonEmptyString(record.spec?.["package_name"])
      : null);
  if (cratesName) return { ecosystem: "crates", packageName: cratesName };
  return null;
}

export function registryApiUrl(ecosystem: RegistryEcosystem, packageName: string): string {
  const encoded = encodeURIComponent(packageName);
  if (ecosystem === "npm") return `https://registry.npmjs.org/${encoded}`;
  if (ecosystem === "pypi") return `https://pypi.org/pypi/${encoded}/json`;
  return `https://crates.io/api/v1/crates/${encoded}`;
}

/** Raw repository candidate from an npm packument (top-level, then latest). */
export function npmRepositoryCandidate(doc: unknown): string | null {
  if (!isRecord(doc)) return null;
  const pick = (value: unknown): string | null => {
    if (typeof value === "string") return nonEmptyString(value);
    if (isRecord(value)) return nonEmptyString(value["url"]);
    return null;
  };
  const top = pick(doc["repository"]);
  if (top) return top;
  const versions = doc["versions"];
  const latest = isRecord(doc["dist-tags"]) ? nonEmptyString(doc["dist-tags"]["latest"]) : null;
  if (latest && isRecord(versions) && isRecord(versions[latest])) {
    return pick(versions[latest]["repository"]);
  }
  return null;
}

const PYPI_LABEL_PRIORITY = ["source", "source code", "code", "repository", "repo"];

/** Raw repository candidate from a PyPI document, by project-url label. */
export function pypiRepositoryCandidate(doc: unknown): string | null {
  if (!isRecord(doc) || !isRecord(doc["info"])) return null;
  const info = doc["info"];
  const urls = isRecord(info["project_urls"]) ? info["project_urls"] : null;
  if (urls) {
    const entries = Object.entries(urls)
      .map(([label, value]) => ({
        label: label.toLowerCase().trim(),
        value: nonEmptyString(value),
      }))
      .filter((e): e is { label: string; value: string } => e.value !== null);
    for (const wanted of PYPI_LABEL_PRIORITY) {
      const hit = entries.find((e) => e.label === wanted);
      if (hit) return hit.value;
    }
    const sourceish = entries.find((e) => e.label.includes("source"));
    if (sourceish) return sourceish.value;
  }
  const home = nonEmptyString(info["home_page"]);
  if (home && /^https?:\/\/github\.com\//i.test(home)) return home;
  return null;
}

/** Raw repository candidate from a crates.io API document. */
export function cratesRepositoryCandidate(doc: unknown): string | null {
  if (!isRecord(doc) || !isRecord(doc["crate"])) return null;
  return nonEmptyString(doc["crate"]["repository"]);
}

export function repositoryCandidate(ecosystem: RegistryEcosystem, doc: unknown): string | null {
  if (ecosystem === "npm") return npmRepositoryCandidate(doc);
  if (ecosystem === "pypi") return pypiRepositoryCandidate(doc);
  return cratesRepositoryCandidate(doc);
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter(
    (record) => !record.links?.repository && registryIdentity(record) !== null,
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

function isDuplicateCanonical(record: CatalogRecord, url: string): boolean {
  const canonical = canonicalizeUrl(url);
  if (canonical === null) return false;
  return [record.links?.official_site, record.links?.documentation].some(
    (value) => canonicalizeUrl(value) === canonical,
  );
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/** Fetch registries sequentially and build drafts; failures never abort. */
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
  const byEcosystem = { npm: 0, pypi: 0, crates: 0 };
  let skippedNoRepository = 0;
  let skippedDupes = 0;
  for (const record of selected) {
    const identity = registryIdentity(record) as {
      ecosystem: RegistryEcosystem;
      packageName: string;
    };
    const sourceUrl = registryApiUrl(identity.ecosystem, identity.packageName);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      let doc: unknown;
      try {
        const response = await options.fetchFn(sourceUrl, {
          headers: {
            Accept: "application/json",
            "User-Agent": "toolchain-repo-links/0.1",
          },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        doc = await response.json();
      } finally {
        clearTimeout(timer);
      }
      const rawCandidate = repositoryCandidate(identity.ecosystem, doc);
      const normalized = normalizeRepositoryUrl(rawCandidate);
      if (!normalized) {
        skippedNoRepository += 1;
        continue;
      }
      if (isDuplicateCanonical(record, normalized)) {
        skippedDupes += 1;
        continue;
      }
      byEcosystem[identity.ecosystem] += 1;
      drafts.push({
        record_id: record.id,
        observed_at: options.observedAt,
        source_url: sourceUrl,
        fields: {
          "links.repository": {
            before: record.links?.repository ?? null,
            draft_after: normalized,
            evidence_note: `${identity.ecosystem} registry repository field for ${identity.packageName}: "${rawCandidate}"`,
          },
        },
      });
    } catch (err) {
      errors.push({
        record_id: record.id,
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
    summary: {
      observed_at: options.observedAt,
      limit,
      selected: selected.length,
      succeeded: drafts.length,
      failed: errors.length,
      drafted: drafts.length,
      skipped_no_repository: skippedNoRepository,
      skipped_dupes: skippedDupes,
      by_ecosystem: byEcosystem,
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

const USAGE = `Usage: npx tsx scripts/draft-repo-links-registries.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records missing links.repository with an
npm/PyPI/crates identity (ordered by perfect popularity, score-primary),
fetches each registry sequentially, and writes staging drafts to
<out>/<asOf>.json for review/apply. Skips packages whose registry has no
repository field and URLs that canonicalize to the record's existing
official_site/documentation. Never mutates knowledge/resources/ or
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
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: RepoLinksRegistriesFile = {
    observed_at: args.asOf,
    source: "npm/PyPI/crates.io registry repository fields (generated catalog selection)",
    generated_by: "scripts/draft-repo-links-registries.ts",
    summary,
    runs: [summary],
    drafts,
    errors,
  };
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `selected    ${summary.selected}`,
    `drafted     ${summary.drafted} (npm=${summary.by_ecosystem.npm} pypi=${summary.by_ecosystem.pypi} crates=${summary.by_ecosystem.crates})`,
    `skipped_no_repository ${summary.skipped_no_repository}`,
    `skipped_dupes ${summary.skipped_dupes}`,
    `failed      ${summary.failed}`,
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
