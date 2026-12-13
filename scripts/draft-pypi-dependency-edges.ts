#!/usr/bin/env node
/**
 * PyPI dependency edge drafts (staging only).
 *
 * PyPI analogue of `scripts/draft-dependency-edges.ts` (npm lane).
 * Selects catalog records with a PyPI identity (`spec.package_name`
 * under a `PyPI`/`pypi` `spec.package_ecosystem`, or
 * `external_ids.pypi_package` — see `pypiPackageName` in
 * `draft-pypi-backfill.ts`), ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via catalog-core
 * `rankTargets`), fetches each package from `pypi.org` sequentially,
 * and drafts candidate `requires` edges from `info.requires_dist` of
 * the latest release, mapped to catalog records by PEP 503 normalized
 * PyPI package name.
 *
 * Mapping rules (nothing guessed):
 * - Ambiguous names (one normalized PyPI name owned by multiple
 *   catalog records) are skipped and counted, never guessed.
 * - Self edges and already-existing `requires` relationships
 *   (`record.relationships` with matching `target_id` + `requires`)
 *   are skipped and counted.
 * - Requirements carrying an environment marker (`; python_version
 *   < "3.12"` etc.) still count as `requires`: the raw requirement
 *   string is kept verbatim in `evidence_note`, so reviewers see the
 *   condition. Status stays `unknown`, never `conditional`.
 * - Edges per record are capped at MAX_EDGES_PER_RECORD (25) in
 *   `requires_dist` order; excess valid edges count as capped.
 *
 * Output mirrors the npm lane's flat edges file
 * (`staging/dependency-edges2/2026-12-13.json`) so
 * `scripts/apply-staging-drafts.ts` can apply it unchanged. This
 * script never writes to `knowledge/` or `generated/`; apply is a
 * separate, leader-run step.
 *
 * Usage: npx tsx scripts/draft-pypi-dependency-edges.ts [--limit N]
 *          [--offset N] [--out DIR] [--as-of DATE]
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
import { pypiApiUrl, pypiPackageName } from "./draft-pypi-backfill.js";

export const CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_LIMIT = 300;
export const MAX_LIMIT = 500;
export const MAX_EDGES_PER_RECORD = 25;
export const FETCH_TIMEOUT_MS = 30_000;
export const DEFAULT_OUT_DIR = "staging/pypi-dependency-edges";
export const USER_AGENT = "toolchain-catalog-pypi-dependency-edges/0.1";
export const RELATION_CANDIDATE = "requires" as const;
export const STATUS_CANDIDATE = "unknown" as const;
/** `Relation` values valid in types.ts and the v2 base schema enum. */
export const VALID_RELATIONS = [
  "requires",
  "works_with",
  "integrates_with",
  "alternative_to",
  "supersedes",
  "incompatible_with",
] as const;
export const VALID_STATUSES = ["verified", "conditional", "unknown", "stale", "disputed"] as const;

export type FetchResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<FetchResponse>;

export type DependencyEdge = {
  record_id: string;
  target_id: string;
  relation_candidate: typeof RELATION_CANDIDATE;
  status_candidate: typeof STATUS_CANDIDATE;
  evidence_note: string;
  source_url: string;
  package_name: string;
  dependency_name: string;
  /** Version specifier text (without env marker); omitted when bare. */
  dependency_range?: string;
};

export type DraftError = {
  record_id: string;
  package_name: string;
  source_url: string;
  reason: string;
};

export type EdgeStats = {
  dependencies_seen: number;
  ambiguous_skipped: number;
  unmatched_dependencies: number;
  invalid_skipped: number;
  self_skipped: number;
  existing_skipped: number;
  duplicate_skipped: number;
  capped_skipped: number;
};

export type TopHub = { target_id: string; edges: number };

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  records_with_edges: number;
  edges_total: number;
  dependencies_seen: number;
  ambiguous_skipped: number;
  unmatched_dependencies: number;
  invalid_skipped: number;
  self_skipped: number;
  existing_skipped: number;
  duplicate_skipped: number;
  capped_skipped: number;
  top_hubs: TopHub[];
};

export type PypiDependencyEdgeFile = {
  _meta: { notes: string[] };
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary;
  edges: DependencyEdge[];
  errors: DraftError[];
};

export type CliArgs = {
  limit: number;
  offset: number;
  outDir: string;
  asOf: string;
  help: boolean;
};

/** Parse result for one `info.requires_dist` entry. */
export type ParsedRequirement = {
  /** Bare package name as written (extras/specifier/marker stripped). */
  name: string;
  /** PEP 503 normalized name: lowercase, runs of [-_.] collapsed to -. */
  normalized: string;
  /** Specifier text before any env marker (e.g. ">=2.0,<3"); null when bare. */
  range: string | null;
  /** Environment marker text after ";", or null when absent. */
  marker: string | null;
  /** Raw requirement, whitespace-collapsed single line. */
  raw: string;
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

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/** Registry-supplied range strings are untrusted: keep verbatim but bounded. */
function sanitizeRange(value: string): string {
  return value.replace(/\s+/g, " ").trim().slice(0, 120);
}

/** PEP 503 normalization: lowercase, runs of [-_.] collapsed to a single -. */
export function normalizePyPackageName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[-_.]+/g, "-");
}

const PYPI_ECOSYSTEMS = new Set(["pypi", "PyPI"]);

/**
 * All PyPI identity names for a record: `spec.package_name` when the
 * ecosystem is PyPI/pypi, plus `external_ids.pypi_package`. A record
 * may carry both (possibly different); the dependency index must see
 * every name. Selection/source naming uses the single
 * `pypiPackageName` from draft-pypi-backfill.ts instead.
 */
export function pypiIdentityNames(record: CatalogRecord): string[] {
  const names: string[] = [];
  const seen = new Set<string>();
  const add = (value: unknown): void => {
    const cleaned = nonEmptyString(value);
    if (!cleaned) return;
    const key = normalizePyPackageName(cleaned);
    if (seen.has(key)) return;
    seen.add(key);
    names.push(cleaned);
  };
  const eco = record.spec?.["package_ecosystem"];
  if (typeof eco === "string" && PYPI_ECOSYSTEMS.has(eco)) add(record.spec?.["package_name"]);
  add(record.external_ids?.pypi_package);
  return names;
}

/**
 * Normalized PyPI name -> sorted owning record ids, over ALL records'
 * PyPI identity names (spec + external). Multiple owners for one
 * normalized name make that name ambiguous (skipped at edge time).
 */
export function buildPypiIndex(records: readonly CatalogRecord[]): Map<string, string[]> {
  const index = new Map<string, Set<string>>();
  for (const record of records) {
    for (const name of pypiIdentityNames(record)) {
      const key = normalizePyPackageName(name);
      const owners = index.get(key) ?? new Set<string>();
      owners.add(record.id);
      index.set(key, owners);
    }
  }
  return new Map(
    [...index.entries()].map(([name, owners]) => [name, [...owners].sort(compareStrings)]),
  );
}

/**
 * Select records with a PyPI identity (`pypiPackageName`), ordered by
 * perfect-record popularity (`rankTargets`: priority_score desc, then
 * collections / playbooks / evals desc, tier asc, id asc), capped at
 * `limit` after skipping `offset`. Without a popularity map order
 * falls back to tier/id.
 */
export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
  offset = 0,
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const skip = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  const eligible = records.filter((record) => pypiPackageName(record) !== null);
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

/** Split a requirement at the first ";" outside quotes (env marker may quote ";"). */
function splitMarker(text: string): { head: string; marker: string | null } {
  let quote: string | null = null;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i] as string;
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === ";") {
      return { head: text.slice(0, i), marker: text.slice(i + 1).trim() };
    }
  }
  return { head: text, marker: null };
}

const NAME_PATTERN = /^(?:[A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9._-]*[A-Za-z0-9])$/i;
// name, optional [extras], then the remainder (specifier / "@ url" / "(spec)").
// Long-name alternative first: the single-char alternative would otherwise
// win the match and leave the rest of a multi-char name in the remainder.
const REQUIREMENT_HEAD =
  /^([A-Za-z0-9][A-Za-z0-9._-]*[A-Za-z0-9]|[A-Za-z0-9])\s*(?:\[([^\]]*)\])?\s*([\s\S]*)$/;

/**
 * Parse one `info.requires_dist` entry into bare name + specifier +
 * marker. Returns null for invalid entries: non-strings, empty,
 * over-long (>500 chars), bad package name, malformed/empty extras,
 * or a remainder that is not a version specifier (starts with
 * `<>=!~`, `@`, or legacy parenthesized `(...)`, after whitespace).
 */
export function parseRequirement(value: unknown): ParsedRequirement | null {
  if (typeof value !== "string") return null;
  const raw = value.replace(/\s+/g, " ").trim();
  if (!raw || raw.length > 500) return null;
  const { head, marker } = splitMarker(raw);
  const match = REQUIREMENT_HEAD.exec(head.trim());
  if (!match) return null;
  const name = match[1] as string;
  if (!NAME_PATTERN.test(name)) return null;
  const extras = match[2] as string | undefined;
  if (extras !== undefined) {
    const parts = extras.split(",").map((part) => part.trim());
    if (parts.some((part) => !NAME_PATTERN.test(part))) return null;
  }
  let rest = (match[3] ?? "").trim();
  if (rest.startsWith("(")) {
    if (!rest.endsWith(")")) return null;
    rest = rest.slice(1, -1).trim();
  }
  let range: string | null = null;
  if (rest.length > 0) {
    if (!/^(?:===|==|!=|<=|>=|<|>|~=|@)/.test(rest)) return null;
    const cleaned = sanitizeRange(rest);
    if (!cleaned) return null;
    range = cleaned;
  }
  return {
    name,
    normalized: normalizePyPackageName(name),
    range,
    marker: marker ? sanitizeRange(marker) : null,
    raw,
  };
}

/**
 * `info.version` + parsed `info.requires_dist` entries. `requires_dist`
 * null/absent is a valid zero-dependency package, not an error.
 * Returns the raw entries too so callers can count invalid ones.
 */
export function resolvePypiRequirements(docRaw: unknown): {
  version: string;
  rawEntries: unknown[];
} {
  if (!isRecord(docRaw) || !isRecord(docRaw["info"])) {
    throw new Error("no info in PyPI response");
  }
  const info = docRaw["info"];
  const version = nonEmptyString(info["version"]);
  if (!version) throw new Error("no info.version in PyPI response");
  const requiresDist = info["requires_dist"];
  if (requiresDist === null || requiresDist === undefined) {
    return { version, rawEntries: [] };
  }
  if (!Array.isArray(requiresDist)) {
    throw new Error("info.requires_dist is not an array");
  }
  return { version, rawEntries: requiresDist };
}

function emptyStats(): EdgeStats {
  return {
    dependencies_seen: 0,
    ambiguous_skipped: 0,
    unmatched_dependencies: 0,
    invalid_skipped: 0,
    self_skipped: 0,
    existing_skipped: 0,
    duplicate_skipped: 0,
    capped_skipped: 0,
  };
}

/**
 * Candidate edges for one record from its PyPI document. Pure.
 * Entries are processed in `requires_dist` order (markers included);
 * invalid, unmatched, ambiguous, self, already-existing (`requires`
 * relationship to the target), and duplicate targets are skipped and
 * counted. Valid edges keep `requires_dist` order and are capped at
 * MAX_EDGES_PER_RECORD (25); the excess counts as capped.
 */
export function edgesForRecord(
  record: CatalogRecord,
  docRaw: unknown,
  pypiIndex: ReadonlyMap<string, string[]>,
): { edges: DependencyEdge[]; stats: EdgeStats; version: string } {
  const packageName = pypiPackageName(record);
  if (!packageName)
    throw new Error("missing PyPI identity (spec.package_name / external_ids.pypi_package)");
  const { version, rawEntries } = resolvePypiRequirements(docRaw);

  const stats = emptyStats();
  stats.dependencies_seen = rawEntries.length;
  const existing = new Set<string>(
    (record.relationships ?? [])
      .filter((edge) => edge.relation === RELATION_CANDIDATE)
      .map((edge) => edge.target_id),
  );
  const seenTargets = new Set<string>();
  const edges: DependencyEdge[] = [];

  for (const entry of rawEntries) {
    const parsed = parseRequirement(entry);
    if (!parsed) {
      stats.invalid_skipped += 1;
      continue;
    }
    const owners = pypiIndex.get(parsed.normalized) ?? [];
    if (owners.length === 0) {
      stats.unmatched_dependencies += 1;
      continue;
    }
    if (owners.length > 1) {
      stats.ambiguous_skipped += 1;
      continue;
    }
    const targetId = owners[0] as string;
    if (targetId === record.id) {
      stats.self_skipped += 1;
      continue;
    }
    if (existing.has(targetId)) {
      stats.existing_skipped += 1;
      continue;
    }
    if (seenTargets.has(targetId)) {
      stats.duplicate_skipped += 1;
      continue;
    }
    seenTargets.add(targetId);
    const edge: DependencyEdge = {
      record_id: record.id,
      target_id: targetId,
      relation_candidate: RELATION_CANDIDATE,
      status_candidate: STATUS_CANDIDATE,
      evidence_note: `PyPI requires_dist of ${packageName}@${version}: ${parsed.raw}`,
      source_url: pypiApiUrl(packageName),
      package_name: packageName,
      dependency_name: parsed.name,
    };
    if (parsed.range !== null) edge.dependency_range = parsed.range;
    edges.push(edge);
  }

  if (edges.length > MAX_EDGES_PER_RECORD) {
    stats.capped_skipped = edges.length - MAX_EDGES_PER_RECORD;
    edges.length = MAX_EDGES_PER_RECORD;
  }
  return { edges, stats, version };
}

function summarizeRun(args: {
  observedAt: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  edges: DependencyEdge[];
  stats: EdgeStats;
}): RunSummary {
  const hubCounts = new Map<string, number>();
  for (const edge of args.edges)
    hubCounts.set(edge.target_id, (hubCounts.get(edge.target_id) ?? 0) + 1);
  const top_hubs: TopHub[] = [...hubCounts.entries()]
    .map(([target_id, edges]) => ({ target_id, edges }))
    .sort((a, b) => b.edges - a.edges || compareStrings(a.target_id, b.target_id))
    .slice(0, 10);
  return {
    observed_at: args.observedAt,
    limit: args.limit,
    selected: args.selected,
    succeeded: args.succeeded,
    failed: args.failed,
    records_with_edges: new Set(args.edges.map((edge) => edge.record_id)).size,
    edges_total: args.edges.length,
    dependencies_seen: args.stats.dependencies_seen,
    ambiguous_skipped: args.stats.ambiguous_skipped,
    unmatched_dependencies: args.stats.unmatched_dependencies,
    invalid_skipped: args.stats.invalid_skipped,
    self_skipped: args.stats.self_skipped,
    existing_skipped: args.stats.existing_skipped,
    duplicate_skipped: args.stats.duplicate_skipped,
    capped_skipped: args.stats.capped_skipped,
    top_hubs,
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
 * Fetch PyPI documents sequentially in popularity order (no parallel
 * burst) and draft edges. Per-record failures are collected in
 * `errors` and never abort the run. Output edges are grouped by
 * record_id; within a record, `requires_dist` order is preserved.
 */
export async function collectEdges(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
    offset?: number;
  },
): Promise<{ edges: DependencyEdge[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, limit, options.popularity, options.offset);
  const pypiIndex = buildPypiIndex(records);
  const edges: DependencyEdge[] = [];
  const errors: DraftError[] = [];
  const stats = emptyStats();
  let succeeded = 0;

  for (const record of selected) {
    const packageName = pypiPackageName(record) as string;
    const sourceUrl = pypiApiUrl(packageName);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: { Accept: "application/json", "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      const result = edgesForRecord(record, doc, pypiIndex);
      succeeded += 1;
      edges.push(...result.edges);
      for (const key of Object.keys(stats) as (keyof EdgeStats)[]) stats[key] += result.stats[key];
    } catch (err) {
      errors.push({
        record_id: record.id,
        package_name: packageName,
        source_url: sourceUrl,
        reason: persistedErrorReason(err),
      });
    }
  }

  // Stable sort: groups by record while keeping requires_dist order within.
  edges.sort((a, b) => compareStrings(a.record_id, b.record_id));
  errors.sort((a, b) => compareStrings(a.record_id, b.record_id));
  return {
    edges,
    errors,
    summary: summarizeRun({
      observedAt: options.observedAt,
      limit,
      selected: selected.length,
      succeeded,
      failed: errors.length,
      edges,
      stats,
    }),
  };
}

/** Assemble the single staging output file. Pure. */
export function buildFile(args: {
  observedAt: string;
  summary: RunSummary;
  edges: DependencyEdge[];
  errors: DraftError[];
}): PypiDependencyEdgeFile {
  return {
    _meta: {
      notes: [
        `relation_candidate "${RELATION_CANDIDATE}" and status_candidate "${STATUS_CANDIDATE}" verified against catalog-schema Relation/CompatibilityStatus enums and the v2 base schema relationships enum; "depends_on" is not a valid schema relation`,
        "source is PyPI info.requires_dist (latest release) mapped by PEP 503 normalized package name; ambiguous normalized names are skipped, never guessed",
        "requirements with an environment marker (e.g. python_version) still draft as requires edges; the raw requirement string is preserved in evidence_note and status stays unknown",
        `edges per record capped at ${MAX_EDGES_PER_RECORD} in requires_dist order`,
        "staging only: no knowledge edits here; leader applies via scripts/apply-staging-drafts.ts after review",
      ],
    },
    observed_at: args.observedAt,
    source: "PyPI (pypi.org) info.requires_dist of latest release",
    generated_by: "scripts/draft-pypi-dependency-edges.ts",
    summary: args.summary,
    edges: args.edges,
    errors: args.errors,
  };
}

export type RunExitDecision = { exitCode: 0 | 1; partial: boolean; message: string | null };

/** Exit 1 only when every fetch failed; partial success warns and exits 0. */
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
      case "--out": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--out requires a non-empty directory");
        args.outDir = raw;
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

const USAGE = `Usage: npx tsx scripts/draft-pypi-dependency-edges.ts [--limit N] [--offset N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with a PyPI identity (ordered
by perfect popularity, score-primary), fetches each package from
pypi.org sequentially, maps info.requires_dist (latest release) to
catalog records by PEP 503 normalized PyPI package name, and writes
candidate "requires" edges (status "unknown") to <out>/<as-of>.json
for human review. Ambiguous normalized names are skipped and counted.
Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.

Options:
  --limit <N>   Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --offset <N>  Skip the first N ranked records (default 0; use with
                --limit for follow-up batches beyond the popularity top)
  --out <DIR>   Output directory (default ${DEFAULT_OUT_DIR})
  --as-of <DATE> YYYY-MM-DD output date (default today, UTC)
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
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { edges, errors, summary } = await collectEdges(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    offset: args.offset,
    observedAt: args.asOf,
    popularity: loadPopularity(),
  });
  const file = buildFile({ observedAt: args.asOf, summary, edges, errors });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `records_with_edges ${summary.records_with_edges}`,
    `edges_total ${summary.edges_total}`,
    `dependencies_seen=${summary.dependencies_seen} ambiguous_skipped=${summary.ambiguous_skipped} unmatched=${summary.unmatched_dependencies} invalid_skipped=${summary.invalid_skipped} self_skipped=${summary.self_skipped} existing_skipped=${summary.existing_skipped} duplicate_skipped=${summary.duplicate_skipped} capped_skipped=${summary.capped_skipped}`,
    ...summary.top_hubs.map((hub) => `hub ${hub.target_id} edges=${hub.edges}`),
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
