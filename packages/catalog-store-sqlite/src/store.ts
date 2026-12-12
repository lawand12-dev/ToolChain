/**
 * Read/query adapter over a generated catalog.sqlite (Node node:sqlite).
 */
import { createRequire } from "node:module";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";

import type { CatalogSearchResult, ScoredRecord, SearchFilters } from "@toolchain-run/catalog-core";
import {
  candidateRecords,
  computeFacets,
  filterResources,
  rankResources,
  recordEdges,
  tokenizeQuery,
  toSearchResult,
  zeroHitDiagnostics,
} from "@toolchain-run/catalog-core";
import type {
  BrandAssetEntry,
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  TaxonomyCategory,
} from "@toolchain-run/catalog-schema";

export type CatalogDb = {
  db: DatabaseSyncType;
  /** Per-handle caches. The snapshot is read-only, so cached parses stay valid. */
  cache?: {
    records?: CatalogRecord[];
    byId?: Map<string, CatalogRecord>;
    /** Parsed record objects by requested id, so repeat subset loads reuse
     *  identities (core WeakMap caches key on object identity). */
    parsedById?: Map<string, CatalogRecord>;
    /** FTS bm25 id lists by `${limit}\u0001${query}`; snapshot is immutable. */
    ftsByQuery?: Map<string, string[]>;
    /** Whole-JSON LIKE id lists by joined segments; snapshot is immutable. */
    likeBySegments?: Map<string, string[] | null>;
    stmts: Map<string, ReturnType<DatabaseSyncType["prepare"]>>;
    tables: Set<string>;
    compatNormalized?: boolean;
  };
};

function cacheOf(c: CatalogDb) {
  c.cache ??= { stmts: new Map(), tables: new Set() };
  c.cache.stmts ??= new Map();
  c.cache.tables ??= new Set();
  return c.cache;
}

/** Cached prepared statement factory: parsing SQL once per handle, not per call. */
function stmt(c: CatalogDb, sql: string): ReturnType<DatabaseSyncType["prepare"]> {
  const { stmts } = cacheOf(c);
  const existing = stmts.get(sql);
  if (existing) return existing;
  const prepared = c.db.prepare(sql);
  stmts.set(sql, prepared);
  return prepared;
}

export type CompatibilityEdgeRow = {
  direction: "outgoing" | "incoming";
  source_id: string;
  target_id: string;
  relation: string;
  status: string;
  version_constraint: string | null;
  source_version_range?: string | null;
  target_version_range?: string | null;
  conditions: string | null;
  evidence_ids?: string[];
};

export type VersionSnapshotRow = {
  resource_id: string;
  applies_to_major: string;
  status: string;
  migration_url: string | null;
  last_verified_at: string;
  body: string;
};

export function openCatalog(dbPath: string): CatalogDb {
  const nodeRequire = createRequire(`${process.cwd()}/`);
  const { DatabaseSync } = nodeRequire("node:sqlite") as {
    DatabaseSync: typeof DatabaseSyncType;
  };
  const db = new DatabaseSync(dbPath, { readOnly: true });
  return { db };
}

export function closeCatalog(c: CatalogDb): void {
  c.db.close();
}

function tableExists(c: CatalogDb, name: string): boolean {
  const { tables } = cacheOf(c);
  if (tables.has(name)) return true;
  const row = stmt(c, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").get(
    name,
  ) as { name: string } | undefined;
  if (row) tables.add(name);
  return Boolean(row);
}

/** Resolve an ID through the redirects table when present. */
export function resolveRedirectId(
  c: CatalogDb,
  id: string,
): { canonicalId: string; redirectedFrom: string | null } {
  if (!tableExists(c, "redirects")) return { canonicalId: id, redirectedFrom: null };
  const row = stmt(c, "SELECT to_id FROM redirects WHERE from_id = ? LIMIT 1").get(id) as
    | { to_id: string }
    | undefined;
  if (row && row.to_id !== id) return { canonicalId: row.to_id, redirectedFrom: id };
  return { canonicalId: id, redirectedFrom: null };
}

/** Full canonical records (from the stored JSON), ordered by id. Cached per handle. */
export function allRecords(c: CatalogDb): CatalogRecord[] {
  const cache = cacheOf(c);
  if (!cache.records) {
    const rows = stmt(c, "SELECT json FROM resources ORDER BY id").all() as { json: string }[];
    cache.records = rows.map((r) => JSON.parse(r.json) as CatalogRecord);
    cache.byId = new Map(cache.records.map((r) => [r.id, r]));
    cache.parsedById = new Map(cache.byId);
  }
  return cache.records;
}

export function getResource(c: CatalogDb, id: string): CatalogRecord | null {
  const cache = cacheOf(c);
  cache.parsedById ??= new Map();
  const hit = cache.parsedById.get(id) ?? cache.byId?.get(id);
  if (hit) return hit;

  let record: CatalogRecord | null = null;
  const direct = stmt(c, "SELECT json FROM resources WHERE id = ?").get(id) as
    | { json: string }
    | undefined;
  if (direct) {
    record = JSON.parse(direct.json) as CatalogRecord;
  } else {
    const { canonicalId } = resolveRedirectId(c, id);
    if (canonicalId !== id) {
      const aliased = stmt(c, "SELECT json FROM resources WHERE id = ?").get(canonicalId) as
        | { json: string }
        | undefined;
      record = aliased ? (JSON.parse(aliased.json) as CatalogRecord) : null;
    }
  }
  if (record) cache.parsedById.set(id, record);
  return record;
}

export function getSections(c: CatalogDb, id: string): { name: string; body: string }[] {
  const { canonicalId } = resolveRedirectId(c, id);
  return stmt(c, "SELECT name, body FROM sections WHERE resource_id = ? ORDER BY name").all(
    canonicalId,
  ) as { name: string; body: string }[];
}

export function getVersionSnapshot(
  c: CatalogDb,
  id: string,
  major: string,
): VersionSnapshotRow | null {
  if (!tableExists(c, "version_snapshots")) return null;
  const { canonicalId } = resolveRedirectId(c, id);
  const row = stmt(
    c,
    "SELECT resource_id, applies_to_major, status, migration_url, last_verified_at, body FROM version_snapshots WHERE resource_id = ? AND applies_to_major = ?",
  ).get(canonicalId, major) as VersionSnapshotRow | undefined;
  return row ?? null;
}

function hasNormalizedCompatColumns(c: CatalogDb): boolean {
  const cache = cacheOf(c);
  if (cache.compatNormalized === undefined) {
    const cols = stmt(c, "PRAGMA table_info(compatibility)").all() as { name: string }[];
    cache.compatNormalized = cols.some((col) => col.name === "evidence_ids_json");
  }
  return cache.compatNormalized;
}

export function getBrandAsset(c: CatalogDb, id: string): BrandAssetEntry | null {
  if (!tableExists(c, "brand_assets")) return null;
  const { canonicalId } = resolveRedirectId(c, id);
  const row = stmt(c, "SELECT json FROM brand_assets WHERE resource_id = ?").get(canonicalId) as
    | { json: string }
    | undefined;
  return row ? (JSON.parse(row.json) as BrandAssetEntry) : null;
}

export function getCompatibilityEdges(
  c: CatalogDb,
  id: string,
  opts: { targetId?: string; relation?: string[] } = {},
): CompatibilityEdgeRow[] {
  const { canonicalId } = resolveRedirectId(c, id);
  let edges: CompatibilityEdgeRow[] = [];

  if (hasNormalizedCompatColumns(c)) {
    type RawCompatRow = {
      resource_id: string;
      target_id: string;
      relation: string;
      status: string;
      version_constraint: string | null;
      source_version_range: string | null;
      target_version_range: string | null;
      conditions: string | null;
      evidence_ids_json: string | null;
    };
    const toEdge = (
      row: RawCompatRow,
      direction: "outgoing" | "incoming",
    ): CompatibilityEdgeRow => ({
      direction,
      source_id: row.resource_id,
      target_id: row.target_id,
      relation: row.relation,
      status: row.status,
      version_constraint: row.version_constraint ?? null,
      source_version_range: row.source_version_range ?? null,
      target_version_range: row.target_version_range ?? null,
      conditions: row.conditions ?? null,
      evidence_ids: row.evidence_ids_json ? (JSON.parse(row.evidence_ids_json) as string[]) : [],
    });
    const outRows = stmt(
      c,
      "SELECT resource_id, target_id, relation, status, version_constraint, source_version_range, target_version_range, conditions, evidence_ids_json FROM compatibility WHERE resource_id = ? ORDER BY rowid",
    ).all(canonicalId) as RawCompatRow[];
    const inRows = stmt(
      c,
      "SELECT resource_id, target_id, relation, status, version_constraint, source_version_range, target_version_range, conditions, evidence_ids_json FROM compatibility WHERE target_id = ? ORDER BY rowid",
    ).all(canonicalId) as RawCompatRow[];
    edges = [
      ...outRows.map((r) => toEdge(r, "outgoing")),
      ...inRows.map((r) => toEdge(r, "incoming")),
    ];
  } else {
    const records = allRecords(c);
    const outgoing: CompatibilityEdgeRow[] = [];
    const incoming: CompatibilityEdgeRow[] = [];
    for (const record of records) {
      for (const edge of recordEdges(record)) {
        const row: Omit<CompatibilityEdgeRow, "direction"> = {
          source_id: record.id,
          target_id: edge.target_id,
          relation: edge.relation,
          status: edge.status,
          version_constraint: edge.version_constraint ?? null,
          source_version_range: edge.source_version_range ?? null,
          target_version_range: edge.target_version_range ?? null,
          conditions: edge.conditions ?? null,
          evidence_ids: edge.evidence_ids ?? [],
        };
        if (record.id === canonicalId) outgoing.push({ ...row, direction: "outgoing" });
        if (edge.target_id === canonicalId) incoming.push({ ...row, direction: "incoming" });
      }
    }
    edges = [...outgoing, ...incoming];
  }

  if (opts.targetId) {
    const resolvedTarget = resolveRedirectId(c, opts.targetId).canonicalId;
    edges = edges.filter(
      (e) =>
        (e.direction === "outgoing" && e.target_id === resolvedTarget) ||
        (e.direction === "incoming" && e.source_id === resolvedTarget),
    );
  }
  if (opts.relation && opts.relation.length > 0) {
    const allowed = new Set(opts.relation);
    edges = edges.filter((e) => allowed.has(e.relation));
  }
  return edges;
}

export function listTaxonomy(c: CatalogDb): TaxonomyCategory[] {
  if (!tableExists(c, "taxonomy")) return [];
  // rowid preserves the curated taxonomy order from categories.yaml, which is
  // also the order written to generated/indexes/categories.json.
  const rows = stmt(c, "SELECT json FROM taxonomy ORDER BY rowid").all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as TaxonomyCategory);
}

export function listCollections(c: CatalogDb): CollectionManifest[] {
  if (!tableExists(c, "collections")) return [];
  // rowid preserves the curated collection order written to collections.json.
  const rows = stmt(c, "SELECT json FROM collections ORDER BY rowid").all() as {
    json: string;
  }[];
  return rows.map((r) => JSON.parse(r.json) as CollectionManifest);
}

export function getCollection(c: CatalogDb, slug: string): CollectionManifest | null {
  if (!tableExists(c, "collections")) return null;
  const row = stmt(c, "SELECT json FROM collections WHERE slug = ?").get(slug) as
    | { json: string }
    | undefined;
  return row ? (JSON.parse(row.json) as CollectionManifest) : null;
}

export function listPlaybooks(c: CatalogDb): PlaybookRecord[] {
  if (!tableExists(c, "playbooks")) return [];
  // rowid preserves the curated playbook order written to playbooks.json.
  const rows = stmt(c, "SELECT json FROM playbooks ORDER BY rowid").all() as {
    json: string;
  }[];
  return rows.map((r) => JSON.parse(r.json) as PlaybookRecord);
}

export function getPlaybook(c: CatalogDb, slug: string): PlaybookRecord | null {
  if (!tableExists(c, "playbooks")) return null;
  const row = stmt(c, "SELECT json FROM playbooks WHERE slug = ?").get(slug) as
    | { json: string }
    | undefined;
  return row ? (JSON.parse(row.json) as PlaybookRecord) : null;
}

/** FTS5 bm25 candidate ids for a query, best first. */
export function searchFts(c: CatalogDb, query: string, limit = 50): string[] {
  const q = toFtsQuery(query);
  if (!q) return [];
  const cache = cacheOf(c);
  cache.ftsByQuery ??= new Map();
  const cacheKey = `${limit}\u0001${query}`;
  const cached = cache.ftsByQuery.get(cacheKey);
  if (cached) return cached;
  const rows = stmt(
    c,
    "SELECT r.id AS id FROM resources r JOIN (SELECT rowid AS rid, bm25(resources_fts) AS rank FROM resources_fts WHERE resources_fts MATCH ? ORDER BY rank LIMIT ?) f ON f.rid = r.rowid ORDER BY f.rank",
  ).all(q, limit) as { id: string }[];
  const ids = rows.map((r) => r.id);
  cache.ftsByQuery.set(cacheKey, ids);
  return ids;
}

/** Convert free text into a safe FTS5 MATCH query (OR of quoted tokens). */
export function toFtsQuery(query: string): string {
  const tokens = tokenizeQuery(query)
    // FTS5 indexes alphanumeric words, so split compound tokens such as
    // "node.js" and "react-router" into their searchable segments.
    .flatMap((t) => t.replace(/^\./, "").split(/[^a-z0-9]+/))
    .filter((t) => t.length > 1);
  return [...new Set(tokens)].map((t) => `"${t.replace(/"/g, "")}"`).join(" OR ");
}

export type { CatalogSearchResult } from "@toolchain-run/catalog-core";

/**
 * FTS5 segments for a plain-token query, or null when the query cannot be
 * represented safely in FTS5. Mirrors the candidate token rules in
 * catalog-core (`candidateTokens`): lowercase `tokenizeQuery` tokens split
 * on non-alphanumerics, segments of one character dropped. Tokens carrying
 * symbols (`C++`, `C#`) or a raw `/`/`@`/`\` (scoped names such as
 * `@angular/core`) are rejected so those queries keep the full-scan path,
 * where substring ranking sees the symbols / slash intact.
 */
function ftsSegments(query: string | undefined): string[] | null {
  if (!query?.trim() || /[/@\\]/.test(query)) return null;
  const tokens = tokenizeQuery(query);
  if (tokens.length === 0) return null;
  if (!tokens.every((t) => /^\.?[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(t))) return null;
  const segments = [
    ...new Set(
      tokens.flatMap((t) => t.replace(/^\./, "").split(/[^a-z0-9]+/)).filter((t) => t.length > 1),
    ),
  ];
  return segments.length > 0 ? segments : null;
}

/**
 * Ids whose stored JSON contains any segment as a substring. Core
 * `candidateRecords` accepts a record when a whole `[a-z0-9]+` word in any
 * candidate field equals a segment; such a word necessarily appears as a
 * substring of the JSON text, so this is a superset of the core candidate
 * set for plain-token queries (false positives from non-candidate fields
 * such as evidence are removed by the candidate gate after loading).
 * Segments are `[a-z0-9]+`, so LIKE wildcards cannot occur; SQLite LIKE is
 * ASCII case-insensitive, matching the lowercased segments. Returns null
 * when the query cannot run (e.g. no `json` column), forcing a full scan.
 */
function jsonSubstringIds(c: CatalogDb, segments: string[]): string[] | null {
  const cache = cacheOf(c);
  cache.likeBySegments ??= new Map();
  const cacheKey = segments.join("\u0001");
  if (cache.likeBySegments.has(cacheKey)) return cache.likeBySegments.get(cacheKey) ?? null;
  const condition = segments.map(() => "json LIKE ?").join(" OR ");
  let result: string[] | null;
  try {
    const rows = stmt(c, `SELECT id FROM resources WHERE ${condition}`).all(
      ...segments.map((s) => `%${s}%`),
    ) as { id: string }[];
    result = rows.map((r) => r.id);
  } catch {
    result = null;
  }
  cache.likeBySegments.set(cacheKey, result);
  return result;
}

/**
 * Records for a plain-token query subset, or null to fall back to a full scan.
 * Cold-search fast path: FTS5 bm25 ids (at most `max(limit * 20, 1000)`)
 * unioned with `jsonSubstringIds` — FTS alone misses records whose whole
 * token appears only in non-FTS candidate fields (aliases, tags,
 * subcategory, fit, external_ids), which core candidates include. The
 * union is a superset of the core candidate set, so running the shared
 * candidate/filter/rank pipeline over the loaded subset reproduces core
 * results exactly. Only the subset records are JSON-parsed/tokenized.
 * Null (full scan) when the query is not a plain-token query, the FTS
 * table is absent (legacy DBs), FTS returns no ids, the subset exceeds the
 * cap, or exact full-candidate semantics are required: facets count over
 * the full candidate set, and `compatibleWith`/`notCompatibleWith` filters
 * look the needle record up inside the candidate set.
 */
function ftsSubsetRecords(c: CatalogDb, filters: SearchFilters): CatalogRecord[] | null {
  if (filters.facets || filters.compatibleWith || filters.notCompatibleWith) return null;
  const segments = ftsSegments(filters.query);
  if (!segments || !tableExists(c, "resources_fts")) return null;
  const cap = Math.max((filters.limit ?? 5) * 20, 1000);
  let ftsIds: string[];
  try {
    // Fetch one past the cap so truncation is detectable.
    ftsIds = searchFts(c, filters.query ?? "", cap + 1);
  } catch {
    return null;
  }
  if (ftsIds.length === 0 || ftsIds.length > cap) return null;
  const supplementIds = jsonSubstringIds(c, segments);
  if (!supplementIds) return null;
  const ids = [...new Set([...ftsIds, ...supplementIds])];
  if (ids.length > cap) return null;
  const subset = ids.flatMap((id) => {
    const record = getResource(c, id);
    return record ? [record] : [];
  });
  if (subset.length === 0) return null;
  // Match `allRecords` ordering so the shared pipeline sees the same shape.
  return subset.sort((a, b) => a.id.localeCompare(b.id));
}

/**
 * Full search with pagination metadata: shared candidate retrieval + hard
 * filters + deterministic ranking. A present query must produce an actual
 * match; otherwise unrelated records would be returned in catalog order.
 *
 * Plain-token queries take the FTS5 candidate path: bm25 ids unioned with
 * JSON-substring ids load only a superset of the core candidates, then the
 * same candidate gate/filter/rank pipeline as the JSON transport runs on
 * that subset (hard filters included), reproducing core results exactly.
 * Both paths finish in the shared `toSearchResult`, which derives the
 * `match` labels and `match_summary` from the same helper as catalog-core.
 * Symbol,
 * scoped, filter-only, and zero-FTS-hit queries fall back to the full scan
 * over all records, preserving JSON-source parity and zero-hit diagnostics.
 */
export function searchCatalogWithMeta(
  c: CatalogDb,
  filters: SearchFilters = {},
): CatalogSearchResult {
  const { query, ...rest } = filters;
  const subset = ftsSubsetRecords(c, filters);
  if (subset) {
    const candidates = candidateRecords(subset, query);
    const ranked = rankResources(filterResources(candidates, rest), query);
    const result = toSearchResult(ranked, filters);
    // Zero-hit diagnostics are defined over the full candidate set; this
    // recompute runs only on zero hits, never on the hot path.
    if (result.total === 0) {
      result.diagnostics = zeroHitDiagnostics(candidateRecords(allRecords(c), query), filters);
    }
    return result;
  }
  const all = allRecords(c);
  const candidates = candidateRecords(all, query);
  const hardFiltered = filterResources(candidates, rest);
  const ranked = rankResources(hardFiltered, query);
  const result = toSearchResult(ranked, filters);
  if (result.total === 0) result.diagnostics = zeroHitDiagnostics(candidates, filters);
  if (filters.facets) result.facets = computeFacets(candidates);
  return result;
}

/** Full search: FTS5 candidate retrieval + shared hard filters + deterministic ranking. */
export function searchCatalog(c: CatalogDb, filters: SearchFilters = {}): ScoredRecord[] {
  return searchCatalogWithMeta(c, filters).items;
}
