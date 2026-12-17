import { filterResources } from "./filter.js";
import type { MatchConfidence } from "./rank.js";
import { createMatchClassifier, preparedRecord, rankResources } from "./rank.js";
import { tokenizeQuery } from "./tokenize.js";
import type { CatalogRecord, ScoredRecord, SearchFilters } from "./types.js";

/**
 * A ranked item with an additive confidence label. `match` is omitted for
 * no-query/filter-only listings so callers never mistake catalog order for
 * relevance.
 */
export type SearchResultItem = ScoredRecord & { match?: MatchConfidence };

/** Counts by confidence over every query-matched record, before the limit. */
export type MatchSummary = {
  exact: number;
  strong: number;
  weak: number;
};

/** Search results plus pagination metadata shared by every transport. */
export type CatalogSearchResult = {
  items: SearchResultItem[];
  /** Number of records that matched before the limit was applied. */
  total: number;
  returned: number;
  has_more: boolean;
  query: string | null;
  /** Confidence counts over the pre-limit matched set; all zero without a query. */
  match_summary: MatchSummary;
  /** True when results exist but none are exact or strong (all weak). */
  weak_only: boolean;
  /** Present only on zero hits: which single relaxation would recover results. */
  diagnostics?: SearchDiagnostics;
  /** Present when requested: value counts over the query-matched set. */
  facets?: SearchFacets;
};

export type SearchFacets = {
  kind: Record<string, number>;
  primary_category: Record<string, number>;
  license_spdx: Record<string, number>;
  pricing_model: Record<string, number>;
  lifecycle: Record<string, number>;
};

function bump(map: Record<string, number>, key: string | null | undefined) {
  if (!key) return;
  map[key] = (map[key] ?? 0) + 1;
}

/** Facet counts over query candidates (before hard filters), for guided narrowing. */
export function computeFacets(candidates: CatalogRecord[]): SearchFacets {
  const facets: SearchFacets = {
    kind: Object.create(null),
    primary_category: Object.create(null),
    license_spdx: Object.create(null),
    pricing_model: Object.create(null),
    lifecycle: Object.create(null),
  };
  for (const r of candidates) {
    bump(facets.kind, r.kind);
    bump(facets.primary_category, r.primary_category);
    bump(facets.license_spdx, r.license?.spdx);
    bump(facets.pricing_model, r.pricing?.model);
    bump(facets.lifecycle, r.lifecycle.status);
  }
  return facets;
}

export type SearchDiagnostics = {
  query_candidates: number;
  active_filters: string[];
  /** Survivor count when exactly that one filter is dropped. */
  survivors_without: Record<string, number>;
};

const FILTER_KEYS: (keyof SearchFilters)[] = [
  "kind",
  "category",
  "subcategory",
  "categories",
  "tags",
  "compatibleWith",
  "notCompatibleWith",
  "excludeKinds",
  "excludeTags",
  "excludeLicenseSpdx",
  "excludePricingModels",
  "excludeIds",
  "versionStatusIn",
  "specEquals",
  "excludeAdvisorySeverity",
  "language",
  "platform",
  "licenseSpdx",
  "pricingModel",
  "openSource",
  "selfHostable",
  "lifecycle",
];

/** Drop-one survivor counts for a zero-hit search, shared by both transports. */
export function zeroHitDiagnostics(
  candidates: CatalogRecord[],
  filters: SearchFilters,
): SearchDiagnostics {
  const active = FILTER_KEYS.filter((k) => filters[k] !== undefined && filters[k] !== false);
  const survivors_without: Record<string, number> = {};
  for (const key of active) {
    survivors_without[key] = filterResources(candidates, { ...filters, [key]: undefined }).length;
  }
  return {
    query_candidates: candidates.length,
    active_filters: active.map(String),
    survivors_without,
  };
}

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
/**
 * Inverted token → record-index postings, built once per records array
 * identity. The cached snapshot is element-compared on every hit so in-place
 * pushes/shrinks/replacements rebuild instead of serving a stale index.
 */
const candidateIndexCache = new WeakMap<
  CatalogRecord[],
  { index: Map<string, number[]>; snapshot: CatalogRecord[] }
>();

function candidateIndex(records: CatalogRecord[]): Map<string, number[]> {
  const cached = candidateIndexCache.get(records);
  if (
    cached &&
    (Object.isFrozen(records) ||
      (cached.snapshot.length === records.length &&
        cached.snapshot.every((r, i) => r === records[i])))
  ) {
    return cached.index;
  }
  const index = new Map<string, number[]>();
  records.forEach((record, i) => {
    for (const word of preparedRecord(record).candidateWords) {
      const posting = index.get(word);
      if (posting) posting.push(i);
      else index.set(word, [i]);
    }
  });
  candidateIndexCache.set(records, {
    index,
    snapshot: Object.isFrozen(records) ? records : [...records],
  });
  return index;
}

export function candidateRecords(records: CatalogRecord[], query?: string): CatalogRecord[] {
  const tokens = candidateTokens(query);
  if (tokens.length === 0) return records;
  // For small pre-filtered FTS subsets, direct scan avoids building a single-use inverted index.
  if (records.length <= 250 && !candidateIndexCache.has(records)) {
    const hits: CatalogRecord[] = [];
    for (const record of records) {
      const words = preparedRecord(record).candidateWords;
      if (tokens.some((t) => words.has(t))) hits.push(record);
    }
    return hits.length > 0 ? hits : records;
  }
  const index = candidateIndex(records);
  const hitIndexes = new Set<number>();
  for (const token of tokens) {
    for (const i of index.get(token) ?? []) hitIndexes.add(i);
  }
  if (hitIndexes.size === 0) return records;
  return [...hitIndexes].sort((a, b) => a - b).map((i) => records[i] as CatalogRecord);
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
  const classify = createMatchClassifier(filters.query);
  const matchSummary: MatchSummary = { exact: 0, strong: 0, weak: 0 };
  const labelled: SearchResultItem[] = matched.map((item) => {
    const match = classify(item.record);
    if (!match) return item;
    matchSummary[match] += 1;
    return { ...item, match };
  });
  const limit = Math.max(0, filters.limit ?? 5);
  const items = labelled.slice(0, limit);
  return {
    items,
    total: matched.length,
    returned: items.length,
    has_more: matched.length > items.length,
    query: filters.query?.trim() || null,
    match_summary: matchSummary,
    weak_only: matchSummary.weak > 0 && matchSummary.exact === 0 && matchSummary.strong === 0,
  };
}

/** Search the catalog with accurate pagination metadata. */
export function searchResourcesWithMeta(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): CatalogSearchResult {
  const candidates = candidateRecords(records, filters.query);
  const filtered = filterResources(candidates, filters);
  const result = toSearchResult(rankResources(filtered, filters.query), filters);
  if (result.total === 0) result.diagnostics = zeroHitDiagnostics(candidates, filters);
  if (filters.facets) result.facets = computeFacets(candidates);
  return result;
}

/** Search the catalog: HARD filters first, then deterministic ranking. */
export function searchResources(
  records: CatalogRecord[],
  filters: SearchFilters = {},
): SearchResultItem[] {
  return searchResourcesWithMeta(records, filters).items;
}
