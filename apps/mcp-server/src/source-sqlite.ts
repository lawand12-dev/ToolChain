/** SQLite-backed `CatalogSource` used by the stdio transport. */
import type { RedirectEntry } from "@toolchain-run/catalog-schema/types";
import type { CatalogDb } from "@toolchain-run/catalog-store-sqlite";
import {
  allRecords,
  listCollections,
  listPlaybooks,
  listTaxonomy,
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
  return {
    records: allRecords(c),
    taxonomy: listTaxonomy(c),
    collections: listCollections(c),
    playbooks: listPlaybooks(c),
    redirects: { schema_version: "1.0.0", redirects: loadRedirectsFromDb(c) },
    skillMarkdown: loadSkillMarkdown(),
    resolveId(raw) {
      return resolveRedirectId(c, raw);
    },
    search(filters) {
      return searchCatalogWithMeta(c, filters);
    },
  };
}
