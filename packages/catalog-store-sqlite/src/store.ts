/**
 * Read/query adapter over a generated catalog.sqlite (Node node:sqlite).
 */
import { createRequire } from "node:module";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";

const nodeRequire = createRequire(`${process.cwd()}/`);
const { DatabaseSync } = nodeRequire("node:sqlite") as { DatabaseSync: typeof DatabaseSyncType };

import type { CatalogSearchResult, ScoredRecord, SearchFilters } from "@toolchain/catalog-core";
import {
  filterResources,
  rankResources,
  recordEdges,
  tokenizeQuery,
  toSearchResult,
} from "@toolchain/catalog-core";
import type {
  BrandAssetEntry,
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  TaxonomyCategory,
} from "@toolchain/catalog-schema";

export type CatalogDb = { db: DatabaseSyncType };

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
  const db = new DatabaseSync(dbPath, { readOnly: true });
  return { db };
}

export function closeCatalog(c: CatalogDb): void {
  c.db.close();
}

function tableExists(c: CatalogDb, name: string): boolean {
  const row = c.db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?")
    .get(name) as { name: string } | undefined;
  return Boolean(row);
}

/** Resolve an ID through the redirects table when present. */
export function resolveRedirectId(
  c: CatalogDb,
  id: string,
): { canonicalId: string; redirectedFrom: string | null } {
  if (!tableExists(c, "redirects")) return { canonicalId: id, redirectedFrom: null };
  const row = c.db.prepare("SELECT to_id FROM redirects WHERE from_id = ? LIMIT 1").get(id) as
    | { to_id: string }
    | undefined;
  if (row && row.to_id !== id) return { canonicalId: row.to_id, redirectedFrom: id };
  return { canonicalId: id, redirectedFrom: null };
}

/** Full canonical records (from the stored JSON), ordered by id. */
export function allRecords(c: CatalogDb): CatalogRecord[] {
  const rows = c.db.prepare("SELECT json FROM resources ORDER BY id").all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as CatalogRecord);
}

export function getResource(c: CatalogDb, id: string): CatalogRecord | null {
  const direct = c.db.prepare("SELECT json FROM resources WHERE id = ?").get(id) as
    | { json: string }
    | undefined;
  if (direct) return JSON.parse(direct.json) as CatalogRecord;

  const { canonicalId } = resolveRedirectId(c, id);
  if (canonicalId === id) return null;
  const aliased = c.db.prepare("SELECT json FROM resources WHERE id = ?").get(canonicalId) as
    | { json: string }
    | undefined;
  return aliased ? (JSON.parse(aliased.json) as CatalogRecord) : null;
}

export function getSections(c: CatalogDb, id: string): { name: string; body: string }[] {
  const { canonicalId } = resolveRedirectId(c, id);
  return c.db
    .prepare("SELECT name, body FROM sections WHERE resource_id = ? ORDER BY name")
    .all(canonicalId) as { name: string; body: string }[];
}

export function getVersionSnapshot(
  c: CatalogDb,
  id: string,
  major: string,
): VersionSnapshotRow | null {
  if (!tableExists(c, "version_snapshots")) return null;
  const { canonicalId } = resolveRedirectId(c, id);
  const row = c.db
    .prepare(
      "SELECT resource_id, applies_to_major, status, migration_url, last_verified_at, body FROM version_snapshots WHERE resource_id = ? AND applies_to_major = ?",
    )
    .get(canonicalId, major) as VersionSnapshotRow | undefined;
  return row ?? null;
}

function hasNormalizedCompatColumns(c: CatalogDb): boolean {
  const cols = c.db.prepare("PRAGMA table_info(compatibility)").all() as { name: string }[];
  return cols.some((col) => col.name === "evidence_ids_json");
}

export function getBrandAsset(c: CatalogDb, id: string): BrandAssetEntry | null {
  if (!tableExists(c, "brand_assets")) return null;
  const { canonicalId } = resolveRedirectId(c, id);
  const row = c.db
    .prepare("SELECT json FROM brand_assets WHERE resource_id = ?")
    .get(canonicalId) as { json: string } | undefined;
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
    const outRows = c.db
      .prepare(
        "SELECT resource_id, target_id, relation, status, version_constraint, source_version_range, target_version_range, conditions, evidence_ids_json FROM compatibility WHERE resource_id = ? ORDER BY rowid",
      )
      .all(canonicalId) as RawCompatRow[];
    const inRows = c.db
      .prepare(
        "SELECT resource_id, target_id, relation, status, version_constraint, source_version_range, target_version_range, conditions, evidence_ids_json FROM compatibility WHERE target_id = ? ORDER BY rowid",
      )
      .all(canonicalId) as RawCompatRow[];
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
  const rows = c.db.prepare("SELECT json FROM taxonomy ORDER BY rowid").all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as TaxonomyCategory);
}

export function listCollections(c: CatalogDb): CollectionManifest[] {
  if (!tableExists(c, "collections")) return [];
  // rowid preserves the curated collection order written to collections.json.
  const rows = c.db.prepare("SELECT json FROM collections ORDER BY rowid").all() as {
    json: string;
  }[];
  return rows.map((r) => JSON.parse(r.json) as CollectionManifest);
}

export function getCollection(c: CatalogDb, slug: string): CollectionManifest | null {
  if (!tableExists(c, "collections")) return null;
  const row = c.db.prepare("SELECT json FROM collections WHERE slug = ?").get(slug) as
    | { json: string }
    | undefined;
  return row ? (JSON.parse(row.json) as CollectionManifest) : null;
}

export function listPlaybooks(c: CatalogDb): PlaybookRecord[] {
  if (!tableExists(c, "playbooks")) return [];
  // rowid preserves the curated playbook order written to playbooks.json.
  const rows = c.db.prepare("SELECT json FROM playbooks ORDER BY rowid").all() as {
    json: string;
  }[];
  return rows.map((r) => JSON.parse(r.json) as PlaybookRecord);
}

export function getPlaybook(c: CatalogDb, slug: string): PlaybookRecord | null {
  if (!tableExists(c, "playbooks")) return null;
  const row = c.db.prepare("SELECT json FROM playbooks WHERE slug = ?").get(slug) as
    | { json: string }
    | undefined;
  return row ? (JSON.parse(row.json) as PlaybookRecord) : null;
}

/** FTS5 bm25 candidate ids for a query, best first. */
export function searchFts(c: CatalogDb, query: string, limit = 50): string[] {
  const q = toFtsQuery(query);
  if (!q) return [];
  const rows = c.db
    .prepare(
      "SELECT rowid AS rid, bm25(resources_fts) AS rank FROM resources_fts WHERE resources_fts MATCH ? ORDER BY rank LIMIT ?",
    )
    .all(q, limit) as { rid: number; rank: number }[];
  const ids = c.db.prepare("SELECT id FROM resources WHERE rowid = ?");
  return rows
    .map((r) => (ids.get(r.rid) as { id: string } | undefined)?.id)
    .filter((x): x is string => Boolean(x));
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

export type { CatalogSearchResult } from "@toolchain/catalog-core";

/**
 * Full search with pagination metadata: FTS5 candidate retrieval + shared hard
 * filters + deterministic ranking. A present query must produce an actual
 * match; otherwise unrelated records would be returned in catalog order.
 */
export function searchCatalogWithMeta(
  c: CatalogDb,
  filters: SearchFilters = {},
): CatalogSearchResult {
  const all = allRecords(c);
  const { query, ...rest } = filters;
  let candidates = all;
  if (query?.trim()) {
    const ids = new Set(searchFts(c, query, 200));
    const filtered = all.filter((r) => ids.has(r.id));
    // Fall back to substring ranking for symbol queries such as "C++" that the
    // FTS tokenizer cannot represent.
    candidates = filtered.length ? filtered : all;
  }
  const hardFiltered = filterResources(candidates, rest);
  const ranked = rankResources(hardFiltered, query);
  return toSearchResult(ranked, filters);
}

/** Full search: FTS5 candidate retrieval + shared hard filters + deterministic ranking. */
export function searchCatalog(c: CatalogDb, filters: SearchFilters = {}): ScoredRecord[] {
  return searchCatalogWithMeta(c, filters).items;
}
