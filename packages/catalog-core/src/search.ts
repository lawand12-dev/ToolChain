import { filterResources } from "./filter.js";
import { rankResources } from "./rank.js";
import type { CatalogRecord, ScoredRecord, SearchFilters } from "./types.js";

/** Search the catalog: HARD filters first, then deterministic ranking. */
export function searchResources(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): ScoredRecord[] {
  const filtered = filterResources(records, filters);
  const ranked = rankResources(filtered, filters.query);
  // A present query must produce an actual match. Without this guard, a typo or
  // a punctuation-only query (for example "C++" before symbol tokenization)
  // would fall back to returning unrelated records in catalog order.
  const hasQuery = Boolean(filters.query?.trim());
  const matched = hasQuery ? ranked.filter((item) => item.fit.matchedFields.length > 0) : ranked;
  const limit = filters.limit ?? 5;
  return matched.slice(0, Math.max(0, limit));
}
