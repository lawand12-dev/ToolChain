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
    searchRecords?: CatalogRecord[];
    byId?: Map<string, CatalogRecord>;
    /** Parsed record objects by requested id, so repeat subset loads reuse
     *  identities (core WeakMap caches key on object identity). */
    parsedById?: Map<string, CatalogRecord>;
    /** Lightweight search-only records (no sections/snapshots/full evidence). */
    searchById?: Map<string, CatalogRecord>;
    /** FTS bm25 id lists by `${limit}\u0001${query}`; snapshot is immutable. */
    ftsByQuery?: Map<string, string[]>;
    /** Whole-JSON LIKE id lists by joined segments; snapshot is immutable. */
    likeBySegments?: Map<string, string[] | null>;
    stmts: Map<string, ReturnType<DatabaseSyncType["prepare"]>>;
    tables: Set<string>;
    compatNormalized?: boolean;
    ftsHasExtra?: boolean;
    hasSectionFile?: boolean;
    hasSnapshotExtras?: boolean;
    hasResourceMetaCols?: boolean;
    hasBodyCol?: boolean;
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

function hasBodyColumn(c: CatalogDb): boolean {
  const cache = cacheOf(c);
  if (cache.hasBodyCol === undefined) {
    const cols = stmt(c, "PRAGMA table_info(resources)").all() as { name: string }[];
    cache.hasBodyCol = cols.some((col) => col.name === "body");
  }
  return cache.hasBodyCol;
}

function hasResourceMetaColumns(c: CatalogDb): boolean {
  const cache = cacheOf(c);
  if (cache.hasResourceMetaCols === undefined) {
    const cols = stmt(c, "PRAGMA table_info(resources)").all() as { name: string }[];
    cache.hasResourceMetaCols = cols.some((col) => col.name === "record_revision");
  }
  return cache.hasResourceMetaCols;
}

function hasFtsExtraColumn(c: CatalogDb): boolean {
  const cache = cacheOf(c);
  if (cache.ftsHasExtra === undefined) {
    if (!tableExists(c, "resources_fts")) {
      cache.ftsHasExtra = false;
    } else {
      const cols = stmt(c, "PRAGMA table_info(resources_fts)").all() as { name: string }[];
      cache.ftsHasExtra = cols.some((col) => col.name === "extra");
    }
  }
  return cache.ftsHasExtra;
}

function hasSectionFileColumn(c: CatalogDb): boolean {
  const cache = cacheOf(c);
  if (cache.hasSectionFile === undefined) {
    const cols = stmt(c, "PRAGMA table_info(sections)").all() as { name: string }[];
    cache.hasSectionFile = cols.some((col) => col.name === "file");
  }
  return cache.hasSectionFile;
}

function hasSnapshotExtraColumns(c: CatalogDb): boolean {
  const cache = cacheOf(c);
  if (cache.hasSnapshotExtras === undefined) {
    if (!tableExists(c, "version_snapshots")) {
      cache.hasSnapshotExtras = false;
    } else {
      const cols = stmt(c, "PRAGMA table_info(version_snapshots)").all() as { name: string }[];
      cache.hasSnapshotExtras = cols.some((col) => col.name === "superseded_by_major");
    }
  }
  return cache.hasSnapshotExtras;
}

type EvidenceRow = {
  id: string;
  resource_id: string;
  claim: string;
  source_url: string;
  source_type: string;
  observed_at: string;
  verification: string;
  confidence: string;
  json: string;
};

function rowToEvidence(row: EvidenceRow): CatalogRecord["evidence"][number] {
  const extra = row.json ? (JSON.parse(row.json) as Record<string, unknown>) : {};
  // Legacy DBs stored the full EvidenceEntry in `evidence.json`.
  if (typeof extra["id"] === "string" && typeof extra["claim"] === "string") {
    return extra as unknown as CatalogRecord["evidence"][number];
  }
  const entry: Record<string, unknown> = {
    id: row.id,
    claim: row.claim,
    source_url: row.source_url,
    source_type: row.source_type,
  };
  if ("scope" in extra) entry["scope"] = extra["scope"];
  entry["observed_at"] = row.observed_at;
  entry["verification"] = row.verification;
  entry["confidence"] = row.confidence;
  for (const [k, v] of Object.entries(extra)) {
    if (k !== "scope") entry[k] = v;
  }
  return entry as unknown as CatalogRecord["evidence"][number];
}

type RawSectionRow = {
  resource_id: string;
  name: string;
  body: string;
  file?: string | null;
};

type RawSnapshotRow = {
  resource_id: string;
  applies_to_major: string;
  status: string;
  migration_url: string | null;
  last_verified_at: string;
  body: string;
  path?: string | null;
  superseded_by_major?: string | null;
};

function rowToSnapshot(
  row: RawSnapshotRow,
): NonNullable<CatalogRecord["_version_snapshots"]>[number] {
  const snap: Record<string, unknown> = {
    resource_id: row.resource_id,
    applies_to_major: row.applies_to_major,
    status: row.status,
  };
  if (row.superseded_by_major !== undefined && row.superseded_by_major !== null) {
    snap["superseded_by_major"] = row.superseded_by_major;
  }
  if (row.migration_url !== null) snap["migration_url"] = row.migration_url;
  else snap["migration_url"] = null;
  snap["last_verified_at"] = row.last_verified_at;
  snap["body"] = row.body;
  if (row.path !== undefined && row.path !== null) snap["path"] = row.path;
  return snap as unknown as NonNullable<CatalogRecord["_version_snapshots"]>[number];
}

function hydrateProfileCompatibility(parsed: Record<string, unknown>): void {
  const profile = parsed["profile"];
  if (!profile || typeof profile !== "object") return;
  const p = profile as Record<string, unknown>;
  const marker = p["compatibility"];
  if (typeof marker !== "string") return;
  const rels = Array.isArray(parsed["relationships"])
    ? (parsed["relationships"] as Record<string, unknown>[])
    : [];
  if (marker === "__rel_exact__") {
    p["compatibility"] = rels.map((e) => ({ ...e }));
  } else if (marker === "__rel_vc_null__") {
    p["compatibility"] = rels.map((e) =>
      "version_constraint" in e ? { ...e } : { ...e, version_constraint: null },
    );
  }
}

/**
 * Lightweight record parser for search/ranking/filtering: parses ONLY `resources.json`
 * and attaches `_body` + lightweight `evidence` ID stubs (`_ev_ids`), avoiding all
 * `evidence`/`sections`/`version_snapshots` table queries on hot search paths.
 */
function parseSearchRecord(rawJson: string, body: string | null): CatalogRecord {
  const parsed = JSON.parse(rawJson) as Record<string, unknown>;
  if (parsed["evidence"] === null) {
    const ids = Array.isArray(parsed["_ev_ids"]) ? (parsed["_ev_ids"] as string[]) : [];
    parsed["evidence"] = ids.map((id) => ({ id }));
  }
  if ("_ev_ids" in parsed) delete parsed["_ev_ids"];
  if ("_body" in parsed && parsed["_body"] === null) {
    parsed["_body"] = body ?? "";
  }
  hydrateProfileCompatibility(parsed);
  return parsed as unknown as CatalogRecord;
}

function allSearchRecords(c: CatalogDb): CatalogRecord[] {
  const cache = cacheOf(c);
  if (cache.records) return cache.records;
  if (!cache.searchRecords) {
    const sql = hasBodyColumn(c)
      ? "SELECT id, body, json FROM resources ORDER BY id"
      : "SELECT id, NULL AS body, json FROM resources ORDER BY id";
    const rows = stmt(c, sql).all() as { id: string; body: string | null; json: string }[];
    cache.searchById ??= new Map();
    cache.searchRecords = rows.map((r) => {
      const hit = cache.searchById?.get(r.id);
      if (hit) return hit;
      const rec = parseSearchRecord(r.json, r.body);
      cache.searchById?.set(r.id, rec);
      return rec;
    });
  }
  return cache.searchRecords;
}

/** Hydrate a single slim resource row from its normalized tables (backward-compatible with legacy DBs). */
function hydrateRecord(c: CatalogDb, rawJson: string, body: string | null): CatalogRecord {
  const parsed = JSON.parse(rawJson) as Record<string, unknown>;
  const id = String(parsed["id"] ?? "");
  if ("_ev_ids" in parsed) delete parsed["_ev_ids"];
  hydrateProfileCompatibility(parsed);

  if (parsed["evidence"] === null) {
    const evRows = stmt(
      c,
      "SELECT id, resource_id, claim, source_url, source_type, observed_at, verification, confidence, json FROM evidence WHERE resource_id = ? ORDER BY rowid",
    ).all(id) as EvidenceRow[];
    parsed["evidence"] = evRows.map(rowToEvidence);
  }
  if ("_body" in parsed && parsed["_body"] === null) {
    parsed["_body"] = body ?? "";
  }
  if ("_sections" in parsed && parsed["_sections"] === null) {
    const secSql = hasSectionFileColumn(c)
      ? "SELECT resource_id, name, body, file FROM sections WHERE resource_id = ? ORDER BY rowid"
      : "SELECT resource_id, name, body FROM sections WHERE resource_id = ? ORDER BY rowid";
    const secRows = stmt(c, secSql).all(id) as RawSectionRow[];
    parsed["_sections"] = secRows.map((s) =>
      s.file !== undefined && s.file !== null
        ? { name: s.name, file: s.file, body: s.body }
        : { name: s.name, body: s.body },
    );
  }
  if ("_version_snapshots" in parsed && parsed["_version_snapshots"] === null) {
    if (tableExists(c, "version_snapshots")) {
      const snapSql = hasSnapshotExtraColumns(c)
        ? "SELECT resource_id, applies_to_major, status, migration_url, last_verified_at, body, path, superseded_by_major FROM version_snapshots WHERE resource_id = ? ORDER BY rowid"
        : "SELECT resource_id, applies_to_major, status, migration_url, last_verified_at, body FROM version_snapshots WHERE resource_id = ? ORDER BY rowid";
      const snapRows = stmt(c, snapSql).all(id) as RawSnapshotRow[];
      parsed["_version_snapshots"] = snapRows.map(rowToSnapshot);
    } else {
      parsed["_version_snapshots"] = [];
    }
  }
  return parsed as unknown as CatalogRecord;
}

/** O(1) indexed record count without deserializing JSON blobs. */
export function recordCount(c: CatalogDb): number {
  const row = stmt(c, "SELECT COUNT(*) AS n FROM resources").get() as { n: number };
  return row.n;
}

/** Indexed resource IDs in canonical order without deserializing JSON blobs. */
export function listRecordIds(c: CatalogDb): string[] {
  const rows = stmt(c, "SELECT id FROM resources ORDER BY id").all() as { id: string }[];
  return rows.map((r) => r.id);
}

/** Indexed (id, record_revision) pairs for O(1) catalog version hashing without parsing records. */
export function listRecordRevisions(c: CatalogDb): { id: string; record_revision: number }[] {
  const sql = hasResourceMetaColumns(c)
    ? "SELECT id, record_revision FROM resources ORDER BY id"
    : "SELECT id, COALESCE(json_extract(json, '$.record_revision'), 1) AS record_revision FROM resources ORDER BY id";
  return stmt(c, sql).all() as { id: string; record_revision: number }[];
}

/** Subcategory record counts computed in SQL without deserializing JSON blobs. */
export function listSubcategoryCounts(c: CatalogDb): Map<string, number> {
  const sql = hasResourceMetaColumns(c)
    ? "SELECT subcategory, COUNT(*) AS n FROM resources WHERE subcategory IS NOT NULL GROUP BY subcategory"
    : "SELECT json_extract(json, '$.subcategory') AS subcategory, COUNT(*) AS n FROM resources WHERE json_extract(json, '$.subcategory') IS NOT NULL GROUP BY subcategory";
  const rows = stmt(c, sql).all() as { subcategory: string; n: number }[];
  return new Map(rows.map((r) => [r.subcategory, r.n]));
}

/** Latest lifecycle_checked_at date (YYYY-MM-DD) computed directly in SQL. */
export function latestCheckedAt(c: CatalogDb): string {
  const row = stmt(
    c,
    "SELECT MAX(substr(lifecycle_checked_at, 1, 10)) AS d FROM resources",
  ).get() as { d: string | null } | undefined;
  return row?.d || "1970-01-01";
}

/** Full canonical records (hydrated in bulk with 0 N+1 queries), ordered by id. Cached per handle. */
export function allRecords(c: CatalogDb): CatalogRecord[] {
  const cache = cacheOf(c);
  if (!cache.records) {
    const selectSql = hasBodyColumn(c)
      ? "SELECT id, body, json FROM resources ORDER BY id"
      : "SELECT id, NULL AS body, json FROM resources ORDER BY id";
    const rows = stmt(c, selectSql).all() as {
      id: string;
      body: string | null;
      json: string;
    }[];
    const parsedList = rows.map((r) => {
      const rec = JSON.parse(r.json) as Record<string, unknown>;
      if ("_ev_ids" in rec) delete rec["_ev_ids"];
      hydrateProfileCompatibility(rec);
      return { body: r.body, rec };
    });
    const needsEvidence = parsedList.some((p) => p.rec["evidence"] === null);
    const needsSections = parsedList.some(
      (p) => "_sections" in p.rec && p.rec["_sections"] === null,
    );
    const needsSnapshots = parsedList.some(
      (p) => "_version_snapshots" in p.rec && p.rec["_version_snapshots"] === null,
    );

    const evByRes = new Map<string, CatalogRecord["evidence"]>();
    if (needsEvidence) {
      const evRows = stmt(
        c,
        "SELECT id, resource_id, claim, source_url, source_type, observed_at, verification, confidence, json FROM evidence ORDER BY rowid",
      ).all() as EvidenceRow[];
      for (const row of evRows) {
        const list = evByRes.get(row.resource_id);
        const ev = rowToEvidence(row);
        if (list) list.push(ev);
        else evByRes.set(row.resource_id, [ev]);
      }
    }

    const secByRes = new Map<string, NonNullable<CatalogRecord["_sections"]>>();
    if (needsSections) {
      const secSql = hasSectionFileColumn(c)
        ? "SELECT resource_id, name, body, file FROM sections ORDER BY rowid"
        : "SELECT resource_id, name, body FROM sections ORDER BY rowid";
      const secRows = stmt(c, secSql).all() as RawSectionRow[];
      for (const s of secRows) {
        const item =
          s.file !== undefined && s.file !== null
            ? { name: s.name, file: s.file, body: s.body }
            : { name: s.name, body: s.body };
        const list = secByRes.get(s.resource_id);
        if (list) list.push(item as NonNullable<CatalogRecord["_sections"]>[number]);
        else secByRes.set(s.resource_id, [item as NonNullable<CatalogRecord["_sections"]>[number]]);
      }
    }

    const snapByRes = new Map<string, NonNullable<CatalogRecord["_version_snapshots"]>>();
    if (needsSnapshots && tableExists(c, "version_snapshots")) {
      const snapSql = hasSnapshotExtraColumns(c)
        ? "SELECT resource_id, applies_to_major, status, migration_url, last_verified_at, body, path, superseded_by_major FROM version_snapshots ORDER BY rowid"
        : "SELECT resource_id, applies_to_major, status, migration_url, last_verified_at, body FROM version_snapshots ORDER BY rowid";
      const snapRows = stmt(c, snapSql).all() as RawSnapshotRow[];
      for (const s of snapRows) {
        const snap = rowToSnapshot(s);
        const list = snapByRes.get(s.resource_id);
        if (list) list.push(snap);
        else snapByRes.set(s.resource_id, [snap]);
      }
    }

    cache.records = parsedList.map(({ rec, body }) => {
      const id = String(rec["id"] ?? "");
      if (rec["evidence"] === null) rec["evidence"] = evByRes.get(id) ?? [];
      if ("_body" in rec && rec["_body"] === null) rec["_body"] = body ?? "";
      if ("_sections" in rec && rec["_sections"] === null)
        rec["_sections"] = secByRes.get(id) ?? [];
      if ("_version_snapshots" in rec && rec["_version_snapshots"] === null) {
        rec["_version_snapshots"] = snapByRes.get(id) ?? [];
      }
      return rec as unknown as CatalogRecord;
    });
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

  const selectOneSql = hasBodyColumn(c)
    ? "SELECT body, json FROM resources WHERE id = ?"
    : "SELECT NULL AS body, json FROM resources WHERE id = ?";
  let record: CatalogRecord | null = null;
  const direct = stmt(c, selectOneSql).get(id) as { body: string | null; json: string } | undefined;
  if (direct) {
    record = hydrateRecord(c, direct.json, direct.body);
  } else {
    const { canonicalId } = resolveRedirectId(c, id);
    if (canonicalId !== id) {
      const aliased = stmt(c, selectOneSql).get(canonicalId) as
        | { body: string | null; json: string }
        | undefined;
      record = aliased ? hydrateRecord(c, aliased.json, aliased.body) : null;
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
  // When resources_fts has the `extra` column (migration 006+), FTS5 indexes
  // every candidate field (aliases, tags, subcategory, fit, external_ids), so
  // one JOIN fetches lightweight search records with zero evidence/section queries.
  if (hasFtsExtraColumn(c)) {
    const q = toFtsQuery(filters.query ?? "");
    if (!q) return null;
    const cache = cacheOf(c);
    cache.searchById ??= new Map();
    const bodyExpr = hasBodyColumn(c) ? "r.body" : "NULL AS body";
    let rows: { id: string; body: string | null; json: string }[];
    try {
      rows = stmt(
        c,
        `SELECT r.id AS id, ${bodyExpr}, r.json AS json FROM resources r JOIN (SELECT rowid AS rid FROM resources_fts WHERE resources_fts MATCH ? ORDER BY bm25(resources_fts) LIMIT ?) f ON f.rid = r.rowid ORDER BY r.id`,
      ).all(q, cap + 1) as { id: string; body: string | null; json: string }[];
    } catch {
      return null;
    }
    if (rows.length > cap) return null;
    if (rows.length === 0) return [];
    return rows.map((row) => {
      const cached = cache.records ? cache.byId?.get(row.id) : cache.searchById?.get(row.id);
      if (cached) return cached;
      const rec = parseSearchRecord(row.json, row.body);
      cache.searchById?.set(row.id, rec);
      return rec;
    });
  }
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
      result.diagnostics = zeroHitDiagnostics(
        candidateRecords(allSearchRecords(c), query),
        filters,
      );
    }
    return result;
  }
  const all = allSearchRecords(c);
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
