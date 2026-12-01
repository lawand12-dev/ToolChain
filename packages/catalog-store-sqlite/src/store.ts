/**
 * Read/query adapter over a generated catalog.sqlite (Node node:sqlite).
 */
import { createRequire } from "node:module";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";

const nodeRequire = createRequire(`${process.cwd()}/`);
const { DatabaseSync } = nodeRequire("node:sqlite") as { DatabaseSync: typeof DatabaseSyncType };

import type { ScoredRecord, SearchFilters } from "@toolchain/catalog-core";
import { filterResources, rankResources } from "@toolchain/catalog-core";
import type { CatalogRecord } from "@toolchain/catalog-schema";

export type CatalogDb = { db: DatabaseSyncType };

export function openCatalog(dbPath: string): CatalogDb {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  return { db };
}

export function closeCatalog(c: CatalogDb): void {
  c.db.close();
}

/** Full canonical records (from the stored JSON), ordered by id. */
export function allRecords(c: CatalogDb): CatalogRecord[] {
  const rows = c.db.prepare("SELECT json FROM resources ORDER BY id").all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as CatalogRecord);
}

export function getResource(c: CatalogDb, id: string): CatalogRecord | null {
  const row = c.db.prepare("SELECT json FROM resources WHERE id = ?").get(id) as
    | { json: string }
    | undefined;
  return row ? (JSON.parse(row.json) as CatalogRecord) : null;
}

export function getSections(c: CatalogDb, id: string): { name: string; body: string }[] {
  return c.db
    .prepare("SELECT name, body FROM sections WHERE resource_id = ? ORDER BY name")
    .all(id) as { name: string; body: string }[];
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
  // map rowid -> id
  const ids = c.db.prepare("SELECT id FROM resources WHERE rowid = ?");
  return rows
    .map((r) => (ids.get(r.rid) as { id: string } | undefined)?.id)
    .filter((x): x is string => Boolean(x));
}

/** Convert free text into a safe FTS5 MATCH query (OR of quoted tokens). */
export function toFtsQuery(query: string): string {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
  return tokens.map((t) => `"${t.replace(/"/g, "")}"`).join(" OR ");
}

/** Full search: FTS5 candidate retrieval + shared hard filters + deterministic ranking. */
export function searchCatalog(c: CatalogDb, filters: SearchFilters = {}): ScoredRecord[] {
  const all = allRecords(c);
  const { query, ...rest } = filters;
  let candidates = all;
  if (query?.trim()) {
    const ids = new Set(searchFts(c, query, 200));
    const filtered = all.filter((r) => ids.has(r.id));
    candidates = filtered.length ? filtered : all; // fall back to in-memory if FTS misses
  }
  const hardFiltered = filterResources(candidates, rest);
  const ranked = rankResources(hardFiltered, query);
  const limit = filters.limit ?? 5;
  return ranked.slice(0, Math.max(0, limit));
}
