#!/usr/bin/env node
/**
 * Prototype: bounded OSV advisory-exposure snapshot for catalog npm/PyPI records.
 *
 * Competitor research #4 candidate: an optional offline OSV snapshot bundled
 * with the catalog SQLite. Reality check: the full OSV database is huge, so
 * this prototype does NOT bundle it and is NOT wired into the sqlite build.
 * It queries the OSV API (querybatch, no version) for a bounded slice of
 * records and writes a staging JSON snapshot for maintainer evaluation.
 *
 * Honest labeling: querybatch without a version returns every vuln ever
 * recorded for the package, not the vulns affecting a specific version.
 * Entries are an advisory-exposure draft, not a per-version verdict.
 * The slim querybatch entries carry only {id, modified} (no severity), so
 * max_severity stays "unknown" on real runs unless a fuller vuln shape
 * with CVSS scores is present; fetching per-vuln details is future work
 * and must stay bounded by vuln count.
 *
 * Selection: spec.package_ecosystem npm/PyPI (case-insensitive) with a
 * package name, prioritized by collection membership count, then id.
 * Identical ecosystem+package queries are deduplicated (PyPI compared
 * lowercased; npm exact). Batches of 25 queries run sequentially.
 *
 * Usage: npx tsx scripts/build-osv-snapshot.ts [--limit N] [--out DIR] [--as-of YYYY-MM-DD]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cvssBaseScore } from "./cvss-score";

export const OSV_QUERYBATCH_URL = "https://api.osv.dev/v1/querybatch";
export const DEFAULT_LIMIT = 50;
export const MAX_LIMIT = 1000;
export const BATCH_SIZE = 25;
export const REQUEST_TIMEOUT_MS = 15_000;

export type FetchInit = {
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  signal?: AbortSignal;
};

export type FetchLike = (
  url: string,
  init?: FetchInit,
) => Promise<{
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
}>;

export type OsvEcosystem = "npm" | "PyPI";

export type SelectableRecord = {
  id: string;
  spec?: Record<string, unknown> | null;
};

export type SelectedRecord = {
  record_id: string;
  ecosystem: OsvEcosystem;
  package_name: string;
  collection_count: number;
};

export type SnapshotEntry = {
  record_id: string;
  ecosystem: OsvEcosystem;
  package_name: string;
  vuln_ids: string[];
  vuln_count: number | null;
  max_severity: number | "unknown";
  query_time: string;
  error?: string;
};

export type SnapshotSummary = {
  records_selected: number;
  unique_queries: number;
  records_queried: number;
  records_failed: number;
  records_with_at_least_one_vuln: number;
  records_with_max_severity_gte_9: number;
  records_with_unknown_max_severity: number;
  total_vuln_ids: number;
};

export type CliArgs = { limit: number; outDir: string; asOf: string };

/** Canonical OSV ecosystem for npm/PyPI spellings in the catalog, else null. */
export function normalizeEcosystem(raw: unknown): OsvEcosystem | null {
  if (typeof raw !== "string") return null;
  const lower = raw.trim().toLowerCase();
  if (lower === "npm") return "npm";
  if (lower === "pypi") return "PyPI";
  return null;
}

/** Dedup/match key: exact for npm, lowercase compare for PyPI (per prototype scope). */
export function packageKey(ecosystem: OsvEcosystem, packageName: string): string {
  return ecosystem === "PyPI" ? `PyPI\n${packageName.toLowerCase()}` : `npm\n${packageName}`;
}

/** npm + PyPI records with a package name, collection count desc then id asc. */
export function selectCandidates(
  records: SelectableRecord[],
  collectionCounts: Map<string, number>,
  limit: number,
): SelectedRecord[] {
  const selected: SelectedRecord[] = [];
  for (const record of records) {
    const spec = record.spec ?? {};
    const ecosystem = normalizeEcosystem(spec["package_ecosystem"]);
    if (!ecosystem) continue;
    const packageName = spec["package_name"];
    if (typeof packageName !== "string" || packageName.trim() === "") continue;
    selected.push({
      record_id: record.id,
      ecosystem,
      package_name: packageName.trim(),
      collection_count: collectionCounts.get(record.id) ?? 0,
    });
  }
  selected.sort(
    (a, b) =>
      b.collection_count - a.collection_count ||
      (a.record_id < b.record_id ? -1 : a.record_id > b.record_id ? 1 : 0),
  );
  return selected.slice(0, limit);
}

export function parseArgs(
  argv: string[],
  defaultAsOf: string = new Date().toISOString().slice(0, 10),
): CliArgs {
  let limit = DEFAULT_LIMIT;
  let outDir = "staging/osv-snapshot";
  let asOf = defaultAsOf;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    const [flag, inline] = splitFlag(arg);
    const value = (): string => {
      if (inline !== undefined && inline !== "") return inline;
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) throw new Error(`${flag} requires a value`);
      i += 1;
      return next;
    };
    if (flag === "--limit") {
      const parsed = Number(value());
      if (!Number.isInteger(parsed) || parsed < 0)
        throw new Error(`--limit must be a non-negative integer (got ${argv[i] ?? ""})`);
      limit = Math.min(parsed, MAX_LIMIT);
    } else if (flag === "--out") outDir = value();
    else if (flag === "--as-of") asOf = value();
    else throw new Error(`unknown argument: ${arg}`);
  }
  return { limit, outDir, asOf };
}

function splitFlag(arg: string): [string, string | undefined] {
  const eq = arg.indexOf("=");
  return eq >= 0 ? [arg.slice(0, eq), arg.slice(eq + 1)] : [arg, undefined];
}

export type OsvQuery = { package: { name: string; ecosystem: string } };
export type OsvBatchResult = { vulns?: unknown[] } | null;

/**
 * One querybatch POST. Results align by index with queries (OSV contract).
 * Throws on HTTP error or malformed body so callers can continue per batch.
 */
export async function queryBatch(
  queries: OsvQuery[],
  fetchFn: FetchLike,
  timeoutMs: number = REQUEST_TIMEOUT_MS,
): Promise<OsvBatchResult[]> {
  const response = await fetchFn(OSV_QUERYBATCH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ queries }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`OSV querybatch HTTP ${response.status}`);
  const body: unknown = await response.json();
  const results =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)["results"]
      : undefined;
  if (!Array.isArray(results)) throw new Error("OSV querybatch response missing results[]");
  return results as OsvBatchResult[];
}

function severityScore(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (/^\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return cvssBaseScore(trimmed);
}

/**
 * Max numeric CVSS score derivable from a vuln entry, or null.
 * Handles a numeric cvss_score and severity[] entries whose score is a
 * number, a numeric string, or a CVSS v3 vector. Slim querybatch entries
 * ({id, modified}) yield null, reported as max_severity "unknown".
 */
export function maxSeverityOf(vuln: unknown): number | null {
  if (typeof vuln !== "object" || vuln === null) return null;
  const record = vuln as Record<string, unknown>;
  const scores: number[] = [];
  const direct = severityScore(record["cvss_score"]);
  if (direct !== null) scores.push(direct);
  const severity = record["severity"];
  if (Array.isArray(severity)) {
    for (const entry of severity) {
      if (typeof entry !== "object" || entry === null) continue;
      const item = entry as Record<string, unknown>;
      const score = severityScore(item["score"]) ?? severityScore(item["cvss_score"]);
      if (score !== null) scores.push(score);
    }
  }
  if (scores.length === 0) return null;
  const max = Math.max(...scores);
  return Math.min(10, Math.max(0, Math.round(max * 10) / 10));
}

function vulnIdsOf(result: OsvBatchResult): { ids: string[]; maxSeverity: number | null } {
  if (!result || !Array.isArray(result.vulns)) return { ids: [], maxSeverity: null };
  const ids = new Set<string>();
  let maxSeverity: number | null = null;
  for (const vuln of result.vulns) {
    if (typeof vuln !== "object" || vuln === null) continue;
    const id = (vuln as Record<string, unknown>)["id"];
    if (typeof id === "string" && id !== "") ids.add(id);
    const score = maxSeverityOf(vuln);
    if (score !== null) maxSeverity = maxSeverity === null ? score : Math.max(maxSeverity, score);
  }
  return { ids: [...ids].sort(), maxSeverity };
}

export function chunk<T>(items: T[], size: number): T[][] {
  const batches: T[][] = [];
  for (let i = 0; i < items.length; i += size) batches.push(items.slice(i, i + size));
  return batches;
}

export function summarize(entries: SnapshotEntry[], uniqueQueries: number): SnapshotSummary {
  const ok = entries.filter((e) => !e.error);
  return {
    records_selected: entries.length,
    unique_queries: uniqueQueries,
    records_queried: ok.length,
    records_failed: entries.length - ok.length,
    records_with_at_least_one_vuln: ok.filter((e) => (e.vuln_count ?? 0) >= 1).length,
    records_with_max_severity_gte_9: ok.filter(
      (e) => typeof e.max_severity === "number" && e.max_severity >= 9,
    ).length,
    records_with_unknown_max_severity: ok.filter((e) => e.max_severity === "unknown").length,
    total_vuln_ids: ok.reduce((sum, e) => sum + (e.vuln_count ?? 0), 0),
  };
}

/**
 * Query OSV for selected records in sequential batches of 25 unique
 * ecosystem+package queries. A failed batch (or a missing result slot)
 * marks only its records with error and the run continues.
 */
export async function buildSnapshot(
  selected: SelectedRecord[],
  fetchFn: FetchLike,
  options: {
    now?: () => string;
    timeoutMs?: number;
    batchSize?: number;
  } = {},
): Promise<{ entries: SnapshotEntry[]; summary: SnapshotSummary }> {
  const now = options.now ?? (() => new Date().toISOString());
  const batchSize = options.batchSize ?? BATCH_SIZE;

  const byKey = new Map<string, SelectedRecord[]>();
  for (const record of selected) {
    const key = packageKey(record.ecosystem, record.package_name);
    const group = byKey.get(key) ?? [];
    group.push(record);
    byKey.set(key, group);
  }
  const uniqueKeys = [...byKey.keys()];
  const entries: SnapshotEntry[] = [];
  const failure = (record: SelectedRecord, queryTime: string, error: string): SnapshotEntry => ({
    record_id: record.record_id,
    ecosystem: record.ecosystem,
    package_name: record.package_name,
    vuln_ids: [],
    vuln_count: null,
    max_severity: "unknown",
    query_time: queryTime,
    error,
  });

  for (const keyBatch of chunk(uniqueKeys, batchSize)) {
    const queries: OsvQuery[] = keyBatch.map((key) => {
      const first = byKey.get(key)?.[0] as SelectedRecord;
      return { package: { name: first.package_name, ecosystem: first.ecosystem } };
    });
    const queryTime = now();
    let results: OsvBatchResult[];
    try {
      results = await queryBatch(queries, fetchFn, options.timeoutMs);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      for (const key of keyBatch)
        for (const record of byKey.get(key) ?? [])
          entries.push(failure(record, queryTime, message));
      continue;
    }
    keyBatch.forEach((key, index) => {
      const group = byKey.get(key) ?? [];
      const result = results[index];
      if (result === undefined) {
        for (const record of group)
          entries.push(failure(record, queryTime, "missing OSV result for query"));
        return;
      }
      const { ids, maxSeverity } = vulnIdsOf(result ?? null);
      for (const record of group) {
        entries.push({
          record_id: record.record_id,
          ecosystem: record.ecosystem,
          package_name: record.package_name,
          vuln_ids: ids,
          vuln_count: ids.length,
          max_severity: maxSeverity ?? "unknown",
          query_time: queryTime,
        });
      }
    });
  }

  entries.sort((a, b) => (a.record_id < b.record_id ? -1 : a.record_id > b.record_id ? 1 : 0));
  return { entries, summary: summarize(entries, uniqueKeys.length) };
}

export const LIMITATIONS: string[] = [
  "Advisory-exposure draft, not a per-version verdict: querybatch is sent without version, so OSV returns every vuln ever recorded for the package name, including vulns fixed before any catalog-tracked version.",
  'querybatch slim results carry only vuln id + modified (no severity[]), so max_severity is "unknown" unless a fuller vuln shape with CVSS scores is present; per-vuln detail fetching is future work and must stay bounded by total vuln count.',
  "Full offline OSV database bundling is NOT in this prototype (database size); this writes a bounded staging snapshot only and is not wired into the catalog SQLite build.",
  "Selection is bounded (--limit, default 50, cap 1000 records) and prioritized by collection membership then id, so the snapshot is a sample, not full catalog coverage.",
  "Ecosystem+package dedup: npm compared exactly, PyPI compared lowercased (simple prototype normalization, not full PEP 503).",
];

export function buildPayload(input: {
  asOf: string;
  entries: SnapshotEntry[];
  summary: SnapshotSummary;
  now?: () => string;
}): Record<string, unknown> {
  return {
    _meta: {
      generated_at: input.now?.() ?? new Date().toISOString(),
      as_of: input.asOf,
      source: OSV_QUERYBATCH_URL,
      prototype: true,
      label: "advisory-exposure draft — not a per-version verdict",
      limitations: LIMITATIONS,
    },
    summary: input.summary,
    records: input.entries,
  };
}

/** Recursively sort object keys so output JSON is byte-deterministic. */
export function sortDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (typeof value === "object" && value !== null) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortDeep((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

export function stableStringify(value: unknown): string {
  return `${JSON.stringify(sortDeep(value), null, 2)}\n`;
}

function countCollectionMembers(path: string): Map<string, number> {
  const counts = new Map<string, number>();
  if (!existsSync(path)) return counts;
  const collections = JSON.parse(readFileSync(path, "utf8")) as {
    members?: { id: string }[];
  }[];
  if (!Array.isArray(collections)) return counts;
  for (const item of collections) {
    for (const id of new Set((item.members ?? []).map((m) => m.id))) {
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

export async function main(
  argv: string[] = process.argv.slice(2),
  fetchFn: FetchLike = fetch,
): Promise<void> {
  const args = parseArgs(argv);
  const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as SelectableRecord[];
  if (!Array.isArray(records)) throw new Error("generated/catalog.json is not a record array");
  const collectionCounts = countCollectionMembers("generated/indexes/collections.json");
  const selected = selectCandidates(records, collectionCounts, args.limit);
  const { entries, summary } = await buildSnapshot(selected, fetchFn);

  const payload = buildPayload({ asOf: args.asOf, entries, summary });
  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  writeFileSync(outPath, stableStringify(payload));
  process.stdout.write(
    `selected ${summary.records_selected} unique_queries=${summary.unique_queries} queried ${summary.records_queried} failed ${summary.records_failed} with_vulns ${summary.records_with_at_least_one_vuln} max_sev_gte_9 ${summary.records_with_max_severity_gte_9} -> ${outPath}\n`,
  );
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    process.stderr.write(`error: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
