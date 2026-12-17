/** SQLite-backed `CatalogSource` used by the stdio transport. */
import type { RedirectEntry } from "@toolchain-run/catalog-schema/types";
import type { CatalogDb } from "@toolchain-run/catalog-store-sqlite";
import {
  allRecords,
  getRecordsByKind,
  getResource,
  latestCheckedAt,
  listCollections,
  listPlaybooks,
  listRecordIds,
  listRecordRevisions,
  listSubcategoryCounts,
  listTaxonomy,
  recordCount,
  resolveRecordsByKeys,
  resolveRedirectId,
  searchCatalogWithMeta,
} from "@toolchain-run/catalog-store-sqlite";
import { loadSkillMarkdown } from "./skill";
import type { CatalogSource } from "./source";

function loadRedirectsFromDb(c: CatalogDb): RedirectEntry[] {
  const exists = c.db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'redirects'")
    .get() as { name: string } | undefined;
  if (!exists) return [];
  return c.db
    .prepare(
      "SELECT from_id, from_path, to_id, to_path, type, moved_at, reason FROM redirects ORDER BY rowid",
    )
    .all() as RedirectEntry[];
}

export function sqliteSource(c: CatalogDb): CatalogSource {
  let cachedTaxonomy: ReturnType<typeof listTaxonomy> | undefined;
  let cachedCollections: ReturnType<typeof listCollections> | undefined;
  let cachedPlaybooks: ReturnType<typeof listPlaybooks> | undefined;
  let cachedRedirects: { schema_version: "1.0.0"; redirects: RedirectEntry[] } | undefined;
  let cachedSkill: string | undefined;

  return {
    get records() {
      return allRecords(c);
    },
    get taxonomy() {
      cachedTaxonomy ??= listTaxonomy(c);
      return cachedTaxonomy;
    },
    get collections() {
      cachedCollections ??= listCollections(c);
      return cachedCollections;
    },
    get playbooks() {
      cachedPlaybooks ??= listPlaybooks(c);
      return cachedPlaybooks;
    },
    get redirects() {
      cachedRedirects ??= { schema_version: "1.0.0", redirects: loadRedirectsFromDb(c) };
      return cachedRedirects;
    },
    get skillMarkdown() {
      cachedSkill ??= loadSkillMarkdown();
      return cachedSkill;
    },
    resolveId(raw) {
      return resolveRedirectId(c, raw);
    },
    search(filters) {
      return searchCatalogWithMeta(c, filters);
    },
    getRecord(id) {
      return getResource(c, id) ?? undefined;
    },
    resolveByKeys(keys) {
      return resolveRecordsByKeys(c, keys);
    },
    recordsByKind(kind) {
      return getRecordsByKind(c, kind);
    },
    recordCount() {
      return recordCount(c);
    },
    recordIds() {
      return listRecordIds(c);
    },
    recordRevisions() {
      return listRecordRevisions(c);
    },
    subcategoryCounts() {
      return listSubcategoryCounts(c);
    },
    latestCheckedAt() {
      return latestCheckedAt(c);
    },
  };
}
