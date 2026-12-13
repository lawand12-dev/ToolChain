#!/usr/bin/env node
/**
 * crates.io documentation-link drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects Rust crates records
 * missing `links.documentation`, ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via `catalog-core` `rankTargets`),
 * fetches each crate from the public crates.io API sequentially, and writes
 * sourced draft fields to `staging/crates-docs/<date>.json` for human
 * review. Never mutates `knowledge/resources/` or `generated/`; a field with
 * no crates.io evidence is omitted, never guessed.
 *
 * Ecosystem strings in the generated catalog (verified 2026-12-13):
 * "crates.io" (7), "Cargo" (2), "cargo" (1). Selection normalizes case, so
 * all three spellings (plus a future "crates") match.
 *
 * `links.documentation` drafting: `crate.documentation` first (usually
 * https://docs.rs/<name>), else `crate.homepage` — only when https and not
 * a canonical duplicate of the record's repository/official_site or the
 * crate's repository URL (the docs schema requires https and
 * validate-references rejects one canonical URL under two link labels).
 *
 * Maintainer is skipped in v1: the crates.io crate document has no single
 * maintainer field (owners live on a separate endpoint). See `_meta` in the
 * output file.
 *
 * Usage: npx tsx scripts/draft-crates-docs.ts [--limit N] [--out DIR]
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
export const DEFAULT_LIMIT = 50;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/crates-docs";
export const FETCH_TIMEOUT_MS = 30_000;
/** crates.io requires a meaningful User-Agent; no real contact address is known. */
export const USER_AGENT = "toolchain-catalog-backfill (contact: user)";
export const MAINTAINER_SKIP_NOTE =
  "maintainer skipped in v1: the crates.io crate API document has no single " +
  "maintainer field (owners are on a separate /owners endpoint); not drafted";
/** Normalized (lowercased, trimmed) `spec.package_ecosystem` values for crates records. */
export const CRATES_ECOSYSTEMS: readonly string[] = ["crates.io", "cargo", "crates"];

export type FetchResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<FetchResponse>;

export type DraftFieldKey = "links.documentation";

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
    links_documentation: number;
  };
};

export type BackfillFile = {
  _meta: { notes: string[] };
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

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/** Canonical form for duplicate-label checks: scheme//host/path, no hash, no trailing slash. */
function canonical(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    parsed.hash = "";
    return `${parsed.protocol}//${parsed.host}${parsed.pathname.replace(/\/+$/, "")}`.toLowerCase();
  } catch {
    return null;
  }
}

/** Build the public crates.io API document URL for a crate name. */
export function cratesUrl(packageName: string): string {
  return `https://crates.io/api/v1/crates/${encodeURIComponent(packageName)}`;
}

function packageName(record: CatalogRecord): string | null {
  return nonEmptyString(record.spec?.["package_name"]);
}

function isCratesEcosystem(record: CatalogRecord): boolean {
  const ecosystem = nonEmptyString(record.spec?.["package_ecosystem"]);
  return ecosystem !== null && CRATES_ECOSYSTEMS.includes(ecosystem.toLowerCase());
}

/** True when a crates record is missing links.documentation. */
export function hasDocsGap(record: CatalogRecord): boolean {
  return !record.links?.documentation;
}

/**
 * Select crates records with a documentation gap, ordered by perfect-record
 * popularity (`rankTargets`: priority_score desc, then collections /
 * playbooks / evals desc, tier asc, id asc), capped at `limit`.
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
    .filter((record) => isCratesEcosystem(record) && packageName(record) !== null)
    .filter(hasDocsGap);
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
 * Pick the documentation URL to draft from a crates.io crate document:
 * `documentation` first (usually docs.rs), else `homepage`. Only https://
 * URLs qualify (docs schema requires ^https://), and the canonical form must
 * not duplicate the record's repository/official_site or the crate's own
 * repository URL.
 */
function documentationCandidate(
  record: CatalogRecord,
  crateDoc: Record<string, unknown>,
): { url: string; sourceField: "documentation" | "homepage" } | null {
  const taken = new Set(
    [
      canonical(record.links?.repository ?? null),
      canonical(record.links?.official_site ?? null),
      canonical(httpUrl(crateDoc["repository"])),
    ].filter((value): value is string => value !== null),
  );
  const candidates: { url: string | null; sourceField: "documentation" | "homepage" }[] = [
    { url: httpUrl(crateDoc["documentation"]), sourceField: "documentation" },
    { url: httpUrl(crateDoc["homepage"]), sourceField: "homepage" },
  ];
  for (const candidate of candidates) {
    if (!candidate.url?.startsWith("https://")) continue;
    if (taken.has(canonical(candidate.url) ?? "")) continue;
    return { url: candidate.url, sourceField: candidate.sourceField };
  }
  return null;
}

/** Build one staging draft entry from a record and its crates.io API document. */
export function buildDraft(record: CatalogRecord, docRaw: unknown, observedAt: string): DraftEntry {
  const name = packageName(record);
  if (!name) throw new Error("missing spec.package_name");
  if (!isRecord(docRaw)) throw new Error("crates.io response is not a JSON object");

  // crates.io wraps the crate fields: { crate: { documentation, homepage, repository, ... } }.
  const crateDoc = isRecord(docRaw["crate"]) ? docRaw["crate"] : docRaw;
  const fields: DraftFields = {};
  const candidate = documentationCandidate(record, crateDoc);
  if (candidate) {
    fields["links.documentation"] = {
      before: record.links?.documentation ?? null,
      draft_after: candidate.url,
      evidence_note: `crates.io crate.${candidate.sourceField}: ${candidate.url}`,
    };
  }

  return {
    record_id: record.id,
    package_name: name,
    observed_at: observedAt,
    source_url: cratesUrl(name),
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
  let linksDocumentation = 0;
  for (const draft of drafts) {
    if (draft.fields["links.documentation"]) linksDocumentation += 1;
  }
  return {
    observed_at: observedAt,
    limit,
    selected,
    succeeded: drafts.length,
    failed: errors.length,
    drafted: { links_documentation: linksDocumentation },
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

/**
 * Fetch crate documents sequentially (no parallel burst) and build drafts.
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

  for (const record of selected) {
    const name = packageName(record) as string;
    const sourceUrl = cratesUrl(name);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": USER_AGENT,
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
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
    _meta: { notes: [MAINTAINER_SKIP_NOTE] },
    observed_at: incoming.summary.observed_at,
    source: "crates.io API (crates.io/api/v1/crates)",
    generated_by: "scripts/draft-crates-docs.ts",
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

const USAGE = `Usage: npx tsx scripts/draft-crates-docs.ts [--limit N] [--out DIR]

Reads ${CATALOG_PATH}, selects crates records (ecosystems: crates.io, Cargo,
cargo) with a package_name and missing links.documentation (ordered by
perfect popularity, score-primary), fetches crates.io sequentially,
and writes staging drafts to <out>/<observed_at>.json for human review.
Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.
Maintainer is skipped in v1 (no single maintainer field in the crates.io
crate document); see _meta.notes in the output file.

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
    `drafted links_documentation=${summary.drafted.links_documentation}`,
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
