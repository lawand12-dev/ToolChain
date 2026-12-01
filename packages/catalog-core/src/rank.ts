import type { CatalogRecord, ScoredRecord, SearchFilters } from "./types.js";

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

/** Deterministic relevance for ORDERING only — never surfaced as a quality score. */
export function rankResources(records: CatalogRecord[], query: string | undefined): ScoredRecord[] {
  const tokens = tokenize(query ?? "");

  const scored: ScoredRecord[] = records.map((record) => {
    const matched: string[] = [];
    const matchedFields: string[] = [];
    let relevance = 0;

    const name = record.name.toLowerCase();
    const summary = record.summary.toLowerCase();
    const id = record.id.toLowerCase();
    const aliases = (record.aliases ?? []).map((a) => a.toLowerCase());
    const cats = record.categories.map((c) => c.toLowerCase());
    const body = (record._body ?? "").toLowerCase();

    if (tokens.length === 0) {
      // no query: stable alphabetical ordering, relevance neutral
      return { record, relevance: 0, fit: { matched: [], matchedFields: [] } };
    }

    for (const t of tokens) {
      if (name.includes(t)) {
        relevance += 8;
        matched.push(`name matches "${t}"`);
        matchedFields.push("name");
      }
      if (aliases.some((a) => a.includes(t))) {
        relevance += 5;
        matched.push(`alias matches "${t}"`);
        matchedFields.push("aliases");
      }
      if (id.includes(t)) {
        relevance += 4;
        matchedFields.push("id");
      }
      if (cats.some((c) => c.includes(t))) {
        relevance += 3;
        matched.push(`category "${t}"`);
        matchedFields.push("categories");
      }
      if (summary.includes(t)) {
        relevance += 2;
        matched.push(`summary mentions "${t}"`);
        matchedFields.push("summary");
      }
      if (body.includes(t)) {
        relevance += 1;
        matched.push(`docs mention "${t}"`);
        matchedFields.push("body");
      }
    }

    // freshness tie-breaker only for matching records (never a quality score)
    if (matchedFields.length > 0) {
      if (record.lifecycle.status === "active") relevance += 0.5;
      if (record.lifecycle.status === "deprecated" || record.lifecycle.status === "unavailable")
        relevance -= 1;
    }

    // de-dupe reasons
    const uniqMatched = [...new Set(matched)];
    const uniqFields = [...new Set(matchedFields)];

    return { record, relevance, fit: { matched: uniqMatched, matchedFields: uniqFields } };
  });

  scored.sort((a, b) => {
    if (b.relevance !== a.relevance) return b.relevance - a.relevance;
    return a.record.id.localeCompare(b.record.id);
  });

  return scored;
}

export function applyFiltersAndRank(
  records: CatalogRecord[],
  filters: SearchFilters,
  filterFn: (r: CatalogRecord[], f: SearchFilters) => CatalogRecord[],
): ScoredRecord[] {
  return rankResources(filterFn(records, filters), filters.query);
}
