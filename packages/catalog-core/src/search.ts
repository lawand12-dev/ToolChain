import { filterResources } from "./filter.js";
import { rankResources } from "./rank.js";
import { tokenizeQuery } from "./tokenize.js";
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
 * Whole-token query tokens, mirroring the SQLite FTS5 index.
 *
 * FTS5 indexes alphanumeric words, so compound tokens such as "node.js" and
 * "react-router" are split into their searchable segments. Tokens of one
 * character are dropped because they match almost every document.
 */
function candidateTokens(query: string | undefined): string[] {
  if (!query?.trim()) return [];
  return [
    ...new Set(
      tokenizeQuery(query)
        .flatMap((token) => token.replace(/^\./, "").split(/[^a-z0-9]+/))
        .filter((token) => token.length > 1),
    ),
  ];
}

/**
 * Narrow records to whole-token candidates before ranking.
 *
 * This reproduces the SQLite FTS5 candidate set in memory so the JSON-backed
 * HTTP transport and the SQLite-backed stdio transport return identical
 * results. When no token matches (for example a symbol query such as "C++"),
 * every record is returned and substring ranking decides the matches.
 */
export function candidateRecords(records: CatalogRecord[], query?: string): CatalogRecord[] {
  const tokens = candidateTokens(query);
  if (tokens.length === 0) return records;
  const wanted = new Set(tokens);
  const matched = records.filter((record) => {
    const text =
      `${record.name} ${record.summary} ${record._body ?? ""} ${record.categories.join(" ")}`.toLowerCase();
    const words = text.match(/[a-z0-9]+/g);
    return words ? words.some((word) => wanted.has(word)) : false;
  });
  return matched.length > 0 ? matched : records;
}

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
  const filtered = filterResources(candidateRecords(records, filters.query), filters);
  return toSearchResult(rankResources(filtered, filters.query), filters);
}

/** Search the catalog: HARD filters first, then deterministic ranking. */
export function searchResources(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): ScoredRecord[] {
  return searchResourcesWithMeta(records, filters).items;
}
