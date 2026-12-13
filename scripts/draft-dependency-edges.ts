#!/usr/bin/env node
/**
 * npm dependency edge drafts (staging only).
 *
 * 965 catalog records have no `relationships` edges. This script drafts
 * candidate edges from a stronger source than the static catalog: the
 * `dependencies` object of the latest stable published version in the
 * public npm registry (`versions[<version>].dependencies` keys), mapped
 * to catalog records by npm package name (`external_ids.npm_package` or
 * npm `spec.package_name`). It never writes to `knowledge/` or
 * `generated/`; output is a single staging JSON file for human review.
 * No apply step: the apply script does not map relationships yet.
 *
 * Relation/status verification (2026-12-13):
 * - `Relation` in `packages/catalog-schema/src/types.ts` includes
 *   `requires` (not `depends_on`; `depends_on` is not a schema relation).
 * - The v2 `relationships` enum in
 *   `knowledge/schemas/resource.base.schema.json` includes `requires`
 *   with status enum verified/conditional/unknown/stale/disputed.
 * - Census of `generated/catalog.json` `relationships[].relation`:
 *   requires is already in use in the live catalog.
 * Candidates therefore use `relation_candidate: "requires"` and
 * `status_candidate: "unknown"`.
 *
 * `spec.dependencies` check: the library kind schema
 * (`knowledge/schemas/kinds/library.schema.json`) sets
 * `additionalProperties: false` and defines no `dependencies` property,
 * so a `spec.dependencies` draft would fail validation. The output
 * `_meta.spec_dependencies_field_exists` records the per-schema check;
 * spec dependency drafts are emitted (in the same single file) only
 * when a schema actually allows the field.
 *
 * Selection: npm records (`spec.package_ecosystem` = "npm" with a
 * `spec.package_name`), ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via catalog-core `rankTargets`).
 * Fetches are sequential with a timeout signal; per-record failures are
 * persisted in `errors` and never abort the run. Ambiguous npm names
 * (one package name owned by multiple catalog records) are skipped and
 * counted, never guessed.
 *
 * Usage: npx tsx scripts/draft-dependency-edges.ts [--limit N] [--out DIR]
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
export const LIBRARY_SCHEMA_PATH = "knowledge/schemas/kinds/library.schema.json";
export const DEFAULT_LIMIT = 100;
export const MAX_LIMIT = 500;
export const MAX_EDGES_PER_RECORD = 20;
export const FETCH_TIMEOUT_MS = 30_000;
export const DEFAULT_OUT_DIR = "staging/dependency-edges";
export const USER_AGENT = "toolchain-catalog-dependency-edges/0.1";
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
  dependency_range: string;
};

export type SpecDependencyDraft = {
  record_id: string;
  package_name: string;
  version: string;
  dependencies: Record<string, string>;
  source_url: string;
  evidence_note: string;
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
  self_skipped: number;
  existing_skipped: number;
  duplicate_skipped: number;
  capped_skipped: number;
  top_hubs: TopHub[];
};

export type DependencyEdgeFile = {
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
  spec_dependency_drafts?: SpecDependencyDraft[];
};

export type CliArgs = {
  limit: number;
  offset: number;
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

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/** Registry-supplied range strings are untrusted: keep verbatim but bounded. */
function sanitizeRange(value: unknown): string {
  const text = typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, 120) : "";
  return text.length > 0 ? text : "*";
}

/** Build the public npm registry document URL for a package name (scoped names encoded). */
export function registryUrl(packageName: string): string {
  return `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
}

function isNpmEcosystem(record: CatalogRecord): boolean {
  return nonEmptyString(record.spec?.["package_ecosystem"])?.toLowerCase() === "npm";
}

/** Source `spec.package_name` for npm records; null for other ecosystems / missing. */
export function sourcePackageName(record: CatalogRecord): string | null {
  if (!isNpmEcosystem(record)) return null;
  return nonEmptyString(record.spec?.["package_name"]);
}

/**
 * npm package name -> sorted owning record ids. Indexes
 * `external_ids.npm_package` on any record plus `spec.package_name`
 * only when the record's ecosystem is npm (a PyPI/other `package_name`
 * must never claim an npm dependency name).
 */
export function buildNpmIndex(records: readonly CatalogRecord[]): Map<string, string[]> {
  const index = new Map<string, Set<string>>();
  const add = (name: string | null | undefined, id: string): void => {
    const cleaned = nonEmptyString(name);
    if (!cleaned) return;
    const owners = index.get(cleaned) ?? new Set<string>();
    owners.add(id);
    index.set(cleaned, owners);
  };
  for (const record of records) {
    add(record.external_ids?.npm_package, record.id);
    add(sourcePackageName(record), record.id);
  }
  return new Map(
    [...index.entries()].map(([name, owners]) => [name, [...owners].sort(compareStrings)]),
  );
}

/**
 * Select npm records with a `spec.package_name`, ordered by
 * perfect-record popularity (`rankTargets`: priority_score desc, then
 * collections / playbooks / evals desc, tier asc, id asc), capped at
 * `limit`. Without a popularity map order falls back to tier/id.
 */
export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
  offset = 0,
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const skip = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  const eligible = records.filter((record) => sourcePackageName(record) !== null);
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

function stableTuple(version: string): [number, number, number] | null {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

function compareTuples(a: [number, number, number], b: [number, number, number]): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

export type ResolvedVersion = {
  version: string;
  versionDoc: Record<string, unknown>;
  dependencies: { name: string; range: string }[];
};

/**
 * Resolve the latest stable published version of a registry document:
 * `dist-tags.latest` when it is a stable semver present in `versions`,
 * otherwise the highest stable semver in the `versions` pool. Returns
 * null when no stable version object exists. A version without a
 * `dependencies` object yields an empty list (zero-dependency package),
 * not an error.
 */
export function resolveLatestStableVersion(docRaw: unknown): ResolvedVersion | null {
  if (!isRecord(docRaw)) return null;
  const versions = docRaw["versions"];
  if (!isRecord(versions)) return null;

  const distTags = docRaw["dist-tags"];
  const latestTag = isRecord(distTags) ? nonEmptyString(distTags["latest"]) : null;
  let version: string | null = null;
  if (latestTag && stableTuple(latestTag) && isRecord(versions[latestTag])) {
    version = latestTag;
  } else {
    let best: { version: string; tuple: [number, number, number] } | null = null;
    for (const candidate of Object.keys(versions)) {
      if (!isRecord(versions[candidate])) continue;
      const tuple = stableTuple(candidate);
      if (!tuple) continue;
      if (!best || compareTuples(tuple, best.tuple) > 0) best = { version: candidate, tuple };
    }
    version = best?.version ?? null;
  }
  if (!version) return null;
  const versionDoc = versions[version] as Record<string, unknown>;
  const rawDeps = versionDoc["dependencies"];
  const dependencies = isRecord(rawDeps)
    ? Object.keys(rawDeps)
        .map((name) => name.trim())
        .filter((name) => name.length > 0)
        .sort(compareStrings)
        .map((name) => ({ name, range: sanitizeRange(rawDeps[name]) }))
    : [];
  return { version, versionDoc, dependencies };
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
 * Candidate edges for one record from its registry document. Pure.
 * Deps are processed in name order; ambiguous names (multiple owners),
 * self, existing edges (any relation, incl. profile compatibility),
 * and duplicate targets are skipped and counted. Capped at
 * MAX_EDGES_PER_RECORD after sorting by dependency name, then target.
 */
export function edgesForRecord(
  record: CatalogRecord,
  docRaw: unknown,
  npmIndex: ReadonlyMap<string, string[]>,
): { edges: DependencyEdge[]; stats: EdgeStats; resolved: ResolvedVersion } {
  const packageName = sourcePackageName(record);
  if (!packageName) throw new Error("missing npm spec.package_name");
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
      evidence_note: `npm registry dependencies of ${packageName}@${resolved.version}: ${dep.range}`,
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
  return { edges, stats, resolved };
}

/**
 * True when a kind spec schema allows a `dependencies` property:
 * either the property is defined, or `additionalProperties` is not
 * `false` (arbitrary extra properties allowed).
 */
export function librarySpecAllowsDependencies(schemaRaw: unknown): boolean {
  if (!isRecord(schemaRaw)) return false;
  const properties = schemaRaw["properties"];
  if (isRecord(properties) && Object.hasOwn(properties, "dependencies")) return true;
  return schemaRaw["additionalProperties"] !== false;
}

/** Per-schema check against the library kind schema on disk. */
export function specDependenciesFieldExists(path: string = LIBRARY_SCHEMA_PATH): boolean {
  try {
    if (!existsSync(path)) return false;
    return librarySpecAllowsDependencies(JSON.parse(readFileSync(path, "utf8")) as unknown);
  } catch {
    return false;
  }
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
 * Fetch registry documents sequentially in popularity order (no
 * parallel burst) and draft edges. Per-record failures are collected
 * in `errors` and never abort the run.
 */
export async function collectEdges(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
    offset?: number;
    specDependenciesAllowed?: boolean;
  },
): Promise<{
  edges: DependencyEdge[];
  errors: DraftError[];
  summary: RunSummary;
  specDependencyDrafts: SpecDependencyDraft[];
}> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, limit, options.popularity, options.offset);
  const npmIndex = buildNpmIndex(records);
  const edges: DependencyEdge[] = [];
  const errors: DraftError[] = [];
  const specDependencyDrafts: SpecDependencyDraft[] = [];
  const stats = emptyStats();
  let succeeded = 0;

  for (const record of selected) {
    const packageName = sourcePackageName(record) as string;
    const sourceUrl = registryUrl(packageName);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: { Accept: "application/json", "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      const result = edgesForRecord(record, doc, npmIndex);
      succeeded += 1;
      edges.push(...result.edges);
      for (const key of Object.keys(stats) as (keyof EdgeStats)[]) stats[key] += result.stats[key];
      if (options.specDependenciesAllowed) {
        specDependencyDrafts.push({
          record_id: record.id,
          package_name: packageName,
          version: result.resolved.version,
          dependencies: Object.fromEntries(
            result.resolved.dependencies.map((dep) => [dep.name, dep.range]),
          ),
          source_url: sourceUrl,
          evidence_note: `npm registry dependencies of ${packageName}@${result.resolved.version}`,
        });
      }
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
  specDependencyDrafts.sort((a, b) => compareStrings(a.record_id, b.record_id));
  return {
    edges,
    errors,
    specDependencyDrafts,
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
  specDependenciesFieldExists: boolean;
  specDependencyDrafts?: SpecDependencyDraft[];
}): DependencyEdgeFile {
  const file: DependencyEdgeFile = {
    _meta: {
      spec_dependencies_field_exists: args.specDependenciesFieldExists,
      library_spec_schema: LIBRARY_SCHEMA_PATH,
      notes: [
        `relation_candidate "${RELATION_CANDIDATE}" and status_candidate "${STATUS_CANDIDATE}" verified against catalog-schema Relation/CompatibilityStatus enums and the v2 base schema relationships enum; "depends_on" is not a valid schema relation`,
        args.specDependenciesFieldExists
          ? "library spec schema allows a dependencies property; spec_dependency_drafts emitted in this same file"
          : "library spec schema has additionalProperties:false and no dependencies property; no spec.dependencies drafts emitted (would fail validation)",
        "staging only: no apply step maps relationships yet; needs human review before any edge is added",
      ],
    },
    observed_at: args.observedAt,
    source: "npm registry (registry.npmjs.org) latest stable version dependencies",
    generated_by: "scripts/draft-dependency-edges.ts",
    summary: args.summary,
    edges: args.edges,
    errors: args.errors,
  };
  if (args.specDependenciesFieldExists)
    file.spec_dependency_drafts = args.specDependencyDrafts ?? [];
  return file;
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

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = { limit: DEFAULT_LIMIT, offset: 0, outDir: DEFAULT_OUT_DIR, help: false };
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

const USAGE = `Usage: npx tsx scripts/draft-dependency-edges.ts [--limit N] [--offset N] [--out DIR]

Reads ${CATALOG_PATH}, selects npm records with a spec.package_name
(ordered by perfect popularity, score-primary), fetches each package
from registry.npmjs.org sequentially, maps the latest stable version's
dependencies to catalog records by npm package name, and writes
candidate "requires" edges (status "unknown") to
<out>/<observed_at>.json for human review. Ambiguous npm names are
skipped and counted. Never mutates knowledge/resources/ or generated/.
Exit code is 1 when every fetch fails; partial failures warn and exit 0.

Options:
  --limit <N>   Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --offset <N>  Skip the first N ranked records (default 0; use with
                --limit for follow-up batches beyond the popularity top)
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
  const specAllowed = specDependenciesFieldExists();
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { edges, errors, summary, specDependencyDrafts } = await collectEdges(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    offset: args.offset,
    observedAt,
    popularity: loadPopularity(),
    specDependenciesAllowed: specAllowed,
  });
  const file = buildFile({
    observedAt,
    summary,
    edges,
    errors,
    specDependenciesFieldExists: specAllowed,
    specDependencyDrafts,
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
    `spec_dependencies_field_exists ${specAllowed}`,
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
