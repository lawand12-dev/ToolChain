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
  const hasQueryTokens = (filters.query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .some((t) => t.length > 1);
  const matched = hasQueryTokens
    ? ranked.filter((item) => item.fit.matchedFields.length > 0)
    : ranked;
  const limit = filters.limit ?? 5;
  return matched.slice(0, Math.max(0, limit));
}
