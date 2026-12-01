import { filterResources } from "./filter.js";
import { rankResources } from "./rank.js";
import type { CatalogRecord, ScoredRecord, SearchFilters } from "./types.js";

/** Search results plus pagination metadata shared by every transport. */
export type CatalogSearchResult = {
  items: ScoredRecord[];
  /** Number of records that matched before the limit was applied. */
  total: number;
  returned: number;
  has_more: boolean;
  query: string | null;
};

/**
 * Apply the query-match guard and limit to an already-ranked list.
 *
 * A present query must produce an actual match. Without this guard, a typo or a
 * punctuation-only query (for example "C++" before symbol tokenization) would
 * fall back to returning unrelated records in catalog order.
 */
export function toSearchResult(
  ranked: ScoredRecord[],
  filters: SearchFilters = {},
): CatalogSearchResult {
  const hasQuery = Boolean(filters.query?.trim());
  const matched = hasQuery ? ranked.filter((item) => item.fit.matchedFields.length > 0) : ranked;
  const limit = Math.max(0, filters.limit ?? 5);
  const items = matched.slice(0, limit);
  return {
    items,
    total: matched.length,
    returned: items.length,
    has_more: matched.length > items.length,
    query: filters.query?.trim() || null,
  };
}

/** Search the catalog with accurate pagination metadata. */
export function searchResourcesWithMeta(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): CatalogSearchResult {
  const filtered = filterResources(records, filters);
  return toSearchResult(rankResources(filtered, filters.query), filters);
}

/** Search the catalog: HARD filters first, then deterministic ranking. */
export function searchResources(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): ScoredRecord[] {
  return searchResourcesWithMeta(records, filters).items;
}
