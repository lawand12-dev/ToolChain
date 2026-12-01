/** SQLite-backed `CatalogSource` used by the stdio transport. */
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
import {
  allRecords,
  listCollections,
  listPlaybooks,
  listTaxonomy,
  resolveRedirectId,
  searchCatalogWithMeta,
} from "@toolchain/catalog-store-sqlite";
import type { CatalogSource } from "./source";

export function sqliteSource(c: CatalogDb): CatalogSource {
  return {
    records: allRecords(c),
    taxonomy: listTaxonomy(c),
    collections: listCollections(c),
    playbooks: listPlaybooks(c),
    resolveId(raw) {
      return resolveRedirectId(c, raw);
    },
    search(filters) {
      return searchCatalogWithMeta(c, filters);
    },
  };
}
