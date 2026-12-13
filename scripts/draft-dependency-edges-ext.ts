#!/usr/bin/env node
/**
 * npm dependency edge drafts for external-only records (staging only).
 *
 * `draft-dependency-edges.ts` selects only records with an npm
 * `spec.package_name` (732 pool). Records that carry
 * `external_ids.npm_package` but NO `spec.package_name` (305) were never
 * sources. This script drafts candidate `requires` edges for those
 * records from the `dependencies` object of the latest stable published
 * version in the public npm registry, mapped to catalog records by npm
 * package name. It never writes to `knowledge/` or `generated/`; output
 * is a single staging JSON file for human review. No apply step.
 *
 * Mapping index is built over ALL records via the sibling
 * `buildNpmIndex`: npm dependency names resolve only against npm
 * identities (`spec.package_name` when ecosystem is npm, plus
 * `external_ids.npm_package` on any record). PyPI/other `package_name`
 * values never claim an npm name. Ambiguous names (multiple owners),
 * self, existing edges, duplicates, and edges past the sibling cap
 * (MAX_EDGES_PER_RECORD, applied after sorting by dependency name)
 * are skipped and counted, never guessed.
 *
 * Selection: records with `external_ids.npm_package` and no
 * `spec.package_name` (spec absent or a non-package spec), ordered by
 * perfect-record popularity (catalog-core `rankTargets`), capped at
 * `--limit` (default 300, max 500) after `--offset`. Fetches are
 * sequential; per-record failures are persisted in `errors` and never
 * abort the run.
 *
 * Usage: npx tsx scripts/draft-dependency-edges-ext.ts
 *   [--limit N] [--offset N] [--out DIR] [--as-of YYYY-MM-DD]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import {
  buildPopularity,
  classifyRecord,
  type PopularityCounts,
  rankTargets,
} from "../packages/catalog-core/src/perfect.js";
import {
  buildNpmIndex,
  type DependencyEdge,
  type DraftError,
  type EdgeStats,
  FETCH_TIMEOUT_MS,
  type FetchFn,
  LIBRARY_SCHEMA_PATH,
  MAX_EDGES_PER_RECORD,
  MAX_LIMIT,
  RELATION_CANDIDATE,
  type RunSummary,
  registryUrl,
  resolveLatestStableVersion,
  runExitDecision,
  STATUS_CANDIDATE,
  specDependenciesFieldExists,
  type TopHub,
  USER_AGENT,
} from "./draft-dependency-edges";

export const CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_LIMIT = 300;
export const DEFAULT_OUT_DIR = "staging/dependency-edges-ext";
export { MAX_EDGES_PER_RECORD, MAX_LIMIT };

export type ExtEdgeStats = EdgeStats;
export type ExtRunSummary = RunSummary;

export type CliArgs = {
  limit: number;
  offset: number;
  outDir: string;
  asOf: string | null;
  help: boolean;
};

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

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

/** Source npm package name from `external_ids.npm_package`; null when absent/blank. */
export function externalPackageName(record: CatalogRecord): string | null {
  return nonEmptyString(record.external_ids?.npm_package);
}

/** True when the record carries any `spec.package_name` (any ecosystem). */
export function hasSpecPackageName(record: CatalogRecord): boolean {
  return nonEmptyString(record.spec?.["package_name"]) !== null;
}

/**
 * Select records with `external_ids.npm_package` and no
 * `spec.package_name`, ordered by perfect-record popularity
 * (`rankTargets`: priority_score desc, then collections / playbooks /
 * evals desc, tier asc, id asc), skipping `offset` then capping at
 * `limit`. Without a popularity map order falls back to tier/id.
 */
export function selectExtRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
  offset = 0,
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const skip = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  const eligible = records.filter(
    (record) => externalPackageName(record) !== null && !hasSpecPackageName(record),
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
    .slice(skip, skip + capped);
}

function emptyStats(): EdgeStats {
  return {
    dependencies_seen: 0,
    ambiguous_skipped: 0,
    unmatched_dependencies: 0,
    self_skipped: 0,
    existing_skipped: 0,
    duplicate_skipped: 0,
    capped_skipped: 0,
  };
}

/**
 * Candidate edges for one external-only record from its registry
 * document. Pure. Mirrors sibling `edgesForRecord` skip/cap semantics,
 * with `package_name` taken from `external_ids.npm_package`. Evidence
 * notes name both the dependency and its range:
 * `npm registry dependencies of {pkg}@{version}: {dep} {range}`.
 */
export function edgesForExtRecord(
  record: CatalogRecord,
  docRaw: unknown,
  npmIndex: ReadonlyMap<string, string[]>,
): { edges: DependencyEdge[]; stats: EdgeStats; resolvedVersion: string } {
  const packageName = externalPackageName(record);
  if (!packageName) throw new Error("missing external_ids.npm_package");
  const resolved = resolveLatestStableVersion(docRaw);
  if (!resolved) throw new Error("no stable version in registry response");

  const stats = emptyStats();
  stats.dependencies_seen = resolved.dependencies.length;
  const existing = new Set<string>([
    ...(record.relationships ?? []).map((edge) => edge.target_id),
    ...(record.profile?.compatibility ?? []).map((edge) => edge.target_id),
  ]);
  const seenTargets = new Set<string>();
  const edges: DependencyEdge[] = [];

  for (const dep of resolved.dependencies) {
    const owners = npmIndex.get(dep.name) ?? [];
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
    edges.push({
      record_id: record.id,
      target_id: targetId,
      relation_candidate: RELATION_CANDIDATE,
      status_candidate: STATUS_CANDIDATE,
      evidence_note: `npm registry dependencies of ${packageName}@${resolved.version}: ${dep.name} ${dep.range}`,
      source_url: registryUrl(packageName),
      package_name: packageName,
      dependency_name: dep.name,
      dependency_range: dep.range,
    });
  }

  edges.sort(
    (a, b) =>
      compareStrings(a.dependency_name, b.dependency_name) ||
      compareStrings(a.target_id, b.target_id),
  );
  if (edges.length > MAX_EDGES_PER_RECORD) {
    stats.capped_skipped = edges.length - MAX_EDGES_PER_RECORD;
    edges.length = MAX_EDGES_PER_RECORD;
  }
  return { edges, stats, resolvedVersion: resolved.version };
}

function summarizeRun(args: {
  observedAt: string;
  limit: number;
  offset: number;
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
    self_skipped: args.stats.self_skipped,
    existing_skipped: args.stats.existing_skipped,
    duplicate_skipped: args.stats.duplicate_skipped,
    capped_skipped: args.stats.capped_skipped,
    top_hubs,
  };
}

export type ExtDependencyEdgeFile = {
  _meta: {
    spec_dependencies_field_exists: boolean;
    library_spec_schema: string;
    notes: string[];
  };
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary;
  edges: DependencyEdge[];
  errors: DraftError[];
};

/** Popularity from generated indexes + evals (same inputs as sibling). */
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
 * Fetch registry documents sequentially in popularity order (no
 * parallel burst) and draft edges. Per-record failures are collected
 * in `errors` and never abort the run.
 */
export async function collectExtEdges(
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
  const offset = options.offset ?? 0;
  const selected = selectExtRecords(records, limit, options.popularity, offset);
  const npmIndex = buildNpmIndex(records);
  const edges: DependencyEdge[] = [];
  const errors: DraftError[] = [];
  const stats = emptyStats();
  let succeeded = 0;

  for (const record of selected) {
    const packageName = externalPackageName(record) as string;
    const sourceUrl = registryUrl(packageName);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: { Accept: "application/json", "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      const result = edgesForExtRecord(record, doc, npmIndex);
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

  edges.sort(
    (a, b) =>
      compareStrings(a.record_id, b.record_id) ||
      compareStrings(a.dependency_name, b.dependency_name) ||
      compareStrings(a.target_id, b.target_id),
  );
  errors.sort((a, b) => compareStrings(a.record_id, b.record_id));
  return {
    edges,
    errors,
    summary: summarizeRun({
      observedAt: options.observedAt,
      limit,
      offset,
      selected: selected.length,
      succeeded,
      failed: errors.length,
      edges,
      stats,
    }),
  };
}

/** Assemble the single staging output file. Pure. Same shape as sibling. */
export function buildExtFile(args: {
  observedAt: string;
  summary: RunSummary;
  edges: DependencyEdge[];
  errors: DraftError[];
  specDependenciesFieldExists: boolean;
}): ExtDependencyEdgeFile {
  return {
    _meta: {
      spec_dependencies_field_exists: args.specDependenciesFieldExists,
      library_spec_schema: LIBRARY_SCHEMA_PATH,
      notes: [
        `relation_candidate "${RELATION_CANDIDATE}" and status_candidate "${STATUS_CANDIDATE}" verified against catalog-schema Relation/CompatibilityStatus enums and the v2 base schema relationships enum; "depends_on" is not a valid schema relation`,
        args.specDependenciesFieldExists
          ? "library spec schema allows a dependencies property"
          : "library spec schema has additionalProperties:false and no dependencies property; no spec.dependencies drafts emitted (would fail validation)",
        "staging only: no apply step maps relationships yet; needs human review before any edge is added",
        "sources are records with external_ids.npm_package and no spec.package_name (never selected by scripts/draft-dependency-edges.ts)",
      ],
    },
    observed_at: args.observedAt,
    source: "npm registry (registry.npmjs.org) latest stable version dependencies",
    generated_by: "scripts/draft-dependency-edges-ext.ts",
    summary: args.summary,
    edges: args.edges,
    errors: args.errors,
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

function isValidAsOf(raw: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return false;
  const parsed = new Date(`${raw}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === raw;
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    limit: DEFAULT_LIMIT,
    offset: 0,
    outDir: DEFAULT_OUT_DIR,
    asOf: null,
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
        if (!isValidAsOf(raw)) {
          throw new Error(`--as-of must be a valid YYYY-MM-DD date (got ${raw})`);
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

const USAGE = `Usage: npx tsx scripts/draft-dependency-edges-ext.ts [--limit N] [--offset N] [--out DIR] [--as-of YYYY-MM-DD]

Reads ${CATALOG_PATH}, selects records with external_ids.npm_package
and no spec.package_name (ordered by perfect popularity), fetches each
package from registry.npmjs.org sequentially, maps the latest stable
version's dependencies to catalog records by npm package name, and
writes candidate "requires" edges (status "unknown") to
<out>/<observed_at>.json for human review. Ambiguous npm names are
skipped and counted. Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.

Options:
  --limit <N>   Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --offset <N>  Skip the first N ranked records (default 0)
  --out <DIR>   Output directory (default ${DEFAULT_OUT_DIR})
  --as-of <D>   Observed date YYYY-MM-DD (default today, UTC)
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
  const observedAt = args.asOf ?? new Date().toISOString().slice(0, 10);
  const specAllowed = specDependenciesFieldExists();
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { edges, errors, summary } = await collectExtEdges(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    offset: args.offset,
    observedAt,
    popularity: loadPopularity(),
  });
  const file = buildExtFile({
    observedAt,
    summary,
    edges,
    errors,
    specDependenciesFieldExists: specAllowed,
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${observedAt}.json`);
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${observedAt}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `records_with_edges ${summary.records_with_edges}`,
    `edges_total ${summary.edges_total}`,
    `dependencies_seen=${summary.dependencies_seen} ambiguous_skipped=${summary.ambiguous_skipped} unmatched=${summary.unmatched_dependencies} self_skipped=${summary.self_skipped} existing_skipped=${summary.existing_skipped} duplicate_skipped=${summary.duplicate_skipped} capped_skipped=${summary.capped_skipped}`,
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
