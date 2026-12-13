#!/usr/bin/env node
/**
 * PyPI documentation / maintainer backfill drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects PyPI records with at
 * least one gap among links.documentation / maintainer, ordered by
 * perfect-record popularity (collections*3 + playbooks*2 + evals, via
 * `catalog-core` `rankTargets`), fetches each package from the public
 * PyPI JSON API sequentially, and writes sourced draft fields to
 * `staging/pypi-docs/<date>.json` for human review. Never mutates
 * `knowledge/resources/` or `generated/`; a field with no PyPI evidence
 * is omitted, never guessed.
 *
 * Usage: npx tsx scripts/draft-pypi-docs.ts [--limit N] [--out DIR]
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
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
export const DEFAULT_LIMIT = 100;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/pypi-docs";
export const FETCH_TIMEOUT_MS = 15_000;

export type FetchResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<FetchResponse>;

export type DraftFieldKey = "maintainer" | "links.documentation";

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
    maintainer: number;
    links_documentation: number;
  };
  skipped_dupes: number;
};

export type PypiDocsFile = {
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
  outDir: string;
  help: boolean;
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

/**
 * Canonical form for duplicate-label detection: strip hash, lowercase
 * scheme/host, trim trailing slashes from the path. Path/query case is
 * preserved (only scheme/host are case-insensitive).
 */
export function canonicalizeUrl(value: unknown): string | null {
  const url = nonEmptyString(value);
  if (!url) return null;
  try {
    const parsed = new URL(url);
    parsed.username = "";
    parsed.password = "";
    parsed.hash = "";
    const pathname = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.protocol.toLowerCase()}//${parsed.host.toLowerCase()}${pathname}`;
  } catch {
    return null;
  }
}

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/**
 * Build the public PyPI JSON API URL for a package name. The name is used
 * exactly as stored in the record (no PEP 503 normalization); only URL
 * encoding is applied.
 */
export function pypiUrl(packageName: string): string {
  return `https://pypi.org/pypi/${encodeURIComponent(packageName)}/json`;
}

function packageName(record: CatalogRecord): string | null {
  return nonEmptyString(record.spec?.["package_name"]);
}

/** True when a PyPI record is missing links.documentation or maintainer. */
export function hasPypiGap(record: CatalogRecord): boolean {
  return !record.links?.documentation || !record.maintainer;
}

/**
 * Select PyPI records (package_ecosystem matched case-insensitively) with
 * a documentation/maintainer gap, ordered by perfect-record popularity
 * (`rankTargets`: priority_score desc, then collections / playbooks /
 * evals desc, tier asc, id asc), capped at `limit`.
 * Without a popularity map every score is 0, so order falls back to
 * tier asc then id asc.
 */
export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records
    .filter(
      (record) =>
        nonEmptyString(record.spec?.["package_ecosystem"])?.toLowerCase() === "pypi" &&
        packageName(record) !== null,
    )
    .filter(hasPypiGap);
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

type DocumentationCandidate = {
  url: string;
  source: string;
};

/**
 * Documentation candidates in priority order: `info.project_urls` keys
 * matching Documentation/docs/documentation (case-insensitive, in that
 * order), then `info.home_page`. URLs are userinfo-stripped via httpUrl;
 * the https-only and duplicate-label filters apply at draft time.
 */
function documentationCandidates(info: Record<string, unknown>): DocumentationCandidate[] {
  const candidates: DocumentationCandidate[] = [];
  const projectUrls = isRecord(info["project_urls"]) ? info["project_urls"] : null;
  if (projectUrls) {
    const entries = Object.entries(projectUrls);
    for (const wanted of ["documentation", "docs"]) {
      const entry = entries.find(([key]) => key.trim().toLowerCase() === wanted);
      if (!entry) continue;
      const url = httpUrl(entry[1]);
      if (url) {
        candidates.push({ url, source: `pypi info.project_urls.${entry[0].trim()}: ${url}` });
      }
    }
  }
  const homePage = httpUrl(info["home_page"]);
  if (homePage) {
    candidates.push({ url: homePage, source: `pypi info.home_page: ${homePage}` });
  }
  return candidates;
}

type BuiltDraft = {
  draft: DraftEntry;
  /**
   * True when the record was missing links.documentation, at least one
   * https documentation candidate existed, and every https candidate was
   * skipped because its canonical URL already appears as the record's
   * repository or official_site (validate-references rejects the same
   * canonical URL under multiple link labels).
   */
  skippedDupe: boolean;
};

function buildDraftInternal(
  record: CatalogRecord,
  docRaw: unknown,
  observedAt: string,
): BuiltDraft {
  const name = packageName(record);
  if (!name) throw new Error("missing spec.package_name");
  if (!isRecord(docRaw)) throw new Error("pypi response is not a JSON object");
  const info = docRaw["info"];
  if (!isRecord(info)) throw new Error("pypi response info is not a JSON object");

  const fields: DraftFields = {};
  let skippedDupe = false;

  // links.documentation schema requires ^https:// — an http:// URL is
  // never drafted as documentation (would fail catalog validation on
  // apply). A candidate whose canonical URL equals the record's existing
  // repository/official_site is also skipped (duplicate link labels are
  // rejected); the next candidate is tried, and the record is counted in
  // summary.skipped_dupes only when every https candidate was a dupe.
  if (!record.links?.documentation) {
    const existingCanonicals = new Set(
      [record.links?.repository, record.links?.official_site]
        .map((value) => canonicalizeUrl(value))
        .filter((value): value is string => value !== null),
    );
    let sawHttpsCandidate = false;
    let picked: DocumentationCandidate | null = null;
    for (const candidate of documentationCandidates(info)) {
      if (!candidate.url.startsWith("https://")) continue;
      sawHttpsCandidate = true;
      const canonical = canonicalizeUrl(candidate.url);
      if (canonical !== null && existingCanonicals.has(canonical)) continue;
      picked = candidate;
      break;
    }
    if (picked) {
      fields["links.documentation"] = {
        before: record.links?.documentation ?? null,
        draft_after: picked.url,
        evidence_note: picked.source,
      };
    } else if (sawHttpsCandidate) {
      skippedDupe = true;
    }
  }

  // maintainer: name only. author_email / maintainer_email are email
  // addresses, not URLs, so no url is ever drafted from them.
  if (!record.maintainer) {
    const author = nonEmptyString(info["author"]);
    const maintainerName = nonEmptyString(info["maintainer"]);
    const nameValue = author ?? maintainerName;
    if (nameValue) {
      fields["maintainer"] = {
        before: record.maintainer ?? null,
        draft_after: { name: nameValue, type: "unknown" },
        evidence_note: `pypi info.${author ? "author" : "maintainer"}: "${nameValue}"`,
      };
    }
  }

  return {
    skippedDupe,
    draft: {
      record_id: record.id,
      package_name: name,
      observed_at: observedAt,
      source_url: pypiUrl(name),
      fields,
    },
  };
}

/** Build one staging draft entry from a record and its PyPI JSON document. */
export function buildDraft(record: CatalogRecord, docRaw: unknown, observedAt: string): DraftEntry {
  return buildDraftInternal(record, docRaw, observedAt).draft;
}

function summarizeRun(
  observedAt: string,
  limit: number,
  selected: number,
  drafts: DraftEntry[],
  errors: DraftError[],
  skippedDupes: number,
): RunSummary {
  const drafted: RunSummary["drafted"] = {
    maintainer: 0,
    links_documentation: 0,
  };
  for (const draft of drafts) {
    if (draft.fields["maintainer"]) drafted.maintainer += 1;
    if (draft.fields["links.documentation"]) drafted.links_documentation += 1;
  }
  return {
    observed_at: observedAt,
    limit,
    selected,
    succeeded: drafts.length,
    failed: errors.length,
    drafted,
    skipped_dupes: skippedDupes,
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

/**
 * Fetch PyPI documents sequentially (no parallel burst) and build drafts.
 * Per-record failures are collected in `errors` and never abort the run.
 */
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
  let skippedDupes = 0;

  for (const record of selected) {
    const name = packageName(record) as string;
    const sourceUrl = pypiUrl(name);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": "toolchain-catalog-backfill/0.1",
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      const built = buildDraftInternal(record, doc, options.observedAt);
      if (built.skippedDupe) skippedDupes += 1;
      drafts.push(built.draft);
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
    summary: summarizeRun(options.observedAt, limit, selected.length, drafts, errors, skippedDupes),
  };
}

/**
 * Merge one run into an existing pypi-docs file (drafts/errors keyed by
 * record_id).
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
  existing: PypiDocsFile | null,
  incoming: { summary: RunSummary; drafts: DraftEntry[]; errors: DraftError[] },
): PypiDocsFile {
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
    source: "PyPI JSON API (pypi.org)",
    generated_by: "scripts/draft-pypi-docs.ts",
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
  const args: CliArgs = { limit: DEFAULT_LIMIT, outDir: DEFAULT_OUT_DIR, help: false };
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

const USAGE = `Usage: npx tsx scripts/draft-pypi-docs.ts [--limit N] [--out DIR]

Reads ${CATALOG_PATH}, selects PyPI records missing links.documentation
or maintainer (ordered by perfect popularity, score-primary),
fetches pypi.org JSON API sequentially,
and writes staging drafts to <out>/<observed_at>.json for human review.
Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.

Options:
  --limit <N>   Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>   Output directory (default ${DEFAULT_OUT_DIR})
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
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${observedAt}.json`);
  let existing: PypiDocsFile | null = null;
  if (existsSync(outPath)) {
    const parsed: unknown = JSON.parse(readFileSync(outPath, "utf8"));
    if (!isRecord(parsed)) throw new Error(`${outPath} exists but is not a JSON object`);
    existing = parsed as PypiDocsFile;
  }
  const merged = mergeRun(existing, { summary, drafts, errors });
  writeFileSync(outPath, `${JSON.stringify(merged, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${observedAt}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `drafted maintainer=${summary.drafted.maintainer} links_documentation=${summary.drafted.links_documentation}`,
    `skipped_dupes ${summary.skipped_dupes}`,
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
