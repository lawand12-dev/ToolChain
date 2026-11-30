import { filterResources } from "./filter";
import { rankResources } from "./rank";
import type { CatalogRecord, ScoredRecord, SearchFilters } from "./types";

/** Search the catalog: HARD filters first, then deterministic ranking. */
export function searchResources(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): ScoredRecord[] {
  const filtered = filterResources(records, filters);
  const ranked = rankResources(filtered, filters.query);
  const limit = filters.limit ?? 5;
  return ranked.slice(0, Math.max(0, limit));
}
