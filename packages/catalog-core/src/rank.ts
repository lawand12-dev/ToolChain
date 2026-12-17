import { containsQueryTerm, synonymsFor, tokenizeQuery } from "./tokenize.js";
import type { CatalogRecord, ScoredRecord, SearchFilters } from "./types.js";

/**
 * Deterministic relevance for ORDERING only — never surfaced as a quality score.
 *
 * Token weights are scaled by corpus rarity within the candidate set:
 * a token present in most records (e.g. "mcp", "server") separates
 * almost nothing, while a rare token ("navigation", "embedding")
 * separates strongly. Fit statements and tags score too — they carry
 * the "use when" intent agents actually query with. Adjacent query
 * bigrams found in summary/fit text earn a phrase bonus.
 */
export type PreparedRecord = {
  nameLower: string;
  summaryLower: string;
  idLower: string;
  aliasesLower: string[];
  catsLower: string[];
  tagsLower: string[];
  subcategoryLower: string;
  fitTextLower: string;
  bodyLower: string;
  docFreqHaystack: string;
  /** Name + aliases, joined for whole-query identity checks. */
  matchIdentityText: string;
  /** Name, aliases, tags, categories, subcategory, and fit statements. */
  matchHighSignalText: string;
  candidateWords: Set<string>;
};

/** Lowercased search fields per record, computed once and reused across queries. */
const preparedCache = new WeakMap<CatalogRecord, PreparedRecord>();

export function preparedRecord(record: CatalogRecord): PreparedRecord {
  const cached = preparedCache.get(record);
  if (cached) return cached;
  const nameLower = record.name.toLowerCase();
  const summaryLower = record.summary.toLowerCase();
  const fitTextLower = (record.fit?.use_when ?? [])
    .map((u) => u.statement)
    .join(" ")
    .toLowerCase();
  const bodyLower = (record._body ?? "").toLowerCase();
  const aliasesLower = (record.aliases ?? []).map((a) => a.toLowerCase());
  const catsLower = record.categories.map((c) => c.toLowerCase());
  const tagsLower = (record.tags ?? []).map((t) => t.toLowerCase());
  const subcategoryLower = (record.subcategory ?? "").toLowerCase();
  const candidateText = [
    nameLower,
    summaryLower,
    bodyLower,
    record.categories.join(" ").toLowerCase(),
    (record.aliases ?? []).join(" ").toLowerCase(),
    (record.tags ?? []).join(" ").toLowerCase(),
    (record.subcategory ?? "").toLowerCase(),
    fitTextLower,
    Object.values(record.external_ids ?? {})
      .join(" ")
      .toLowerCase(),
  ].join(" ");
  const prepared: PreparedRecord = {
    nameLower,
    summaryLower,
    idLower: record.id.toLowerCase(),
    aliasesLower,
    catsLower,
    tagsLower,
    subcategoryLower,
    fitTextLower,
    bodyLower,
    docFreqHaystack: [nameLower, summaryLower, fitTextLower, bodyLower].join(" "),
    matchIdentityText: [nameLower, ...aliasesLower].join(" "),
    matchHighSignalText: [
      nameLower,
      ...aliasesLower,
      ...catsLower,
      ...tagsLower,
      subcategoryLower,
      fitTextLower,
    ].join(" "),
    candidateWords: new Set(candidateText.match(/[a-z0-9]+/g) ?? []),
  };
  preparedCache.set(record, prepared);
  return prepared;
}

/** Additive confidence label: how directly a query matches a record. */
export type MatchConfidence = "exact" | "strong" | "weak";

/** Classify one record for one query; null when the query has no usable tokens. */
export type MatchClassifier = (record: CatalogRecord) => MatchConfidence | null;

function containsAllTokens(haystack: string, tokens: string[]): boolean {
  return tokens.every((token) => containsQueryTerm(haystack, token));
}

/**
 * Build a reusable classifier for one query. Token presence uses the same
 * `containsQueryTerm` semantics as ranking, so a label never contradicts
 * `fit.matchedFields`.
 *
 * - exact: normalized query equals the name or an alias, or every query token
 *   appears in the name/alias identity text.
 * - strong: every token appears in high-signal descriptive fields (name,
 *   aliases, tags, categories, subcategory, fit statements).
 * - weak: matched only through low-signal fields (summary, body, id, external
 *   ids), or only through the ranker's synonym rescue.
 * - null: no usable query tokens (empty, stopword-only, or filter-only).
 */
export function createMatchClassifier(query: string | undefined): MatchClassifier {
  const tokens = tokenizeQuery(query ?? "");
  if (tokens.length === 0) return () => null;
  const normalizedQuery = tokens.join(" ");
  return (record) => {
    const prep = preparedRecord(record);
    if (
      prep.nameLower === normalizedQuery ||
      prep.aliasesLower.includes(normalizedQuery) ||
      containsAllTokens(prep.matchIdentityText, tokens)
    ) {
      return "exact";
    }
    if (containsAllTokens(prep.matchHighSignalText, tokens)) return "strong";
    return "weak";
  };
}

/** Classify a single record; prefer `createMatchClassifier` in loops. */
export function classifyMatch(
  record: CatalogRecord,
  query: string | undefined,
): MatchConfidence | null {
  return createMatchClassifier(query)(record);
}

type TokenSpec = {
  term: string;
  stem: string | null;
  display: string;
  weight: number;
};

const WHOLE_WORD_PATTERNS = new Map<string, RegExp>();
const MAX_WHOLE_WORD_PATTERNS = 1024;

function containsWholeWord(haystack: string, term: string): boolean {
  if (!haystack.includes(term)) return false;
  let re = WHOLE_WORD_PATTERNS.get(term);
  if (re) {
    // Refresh LRU position.
    WHOLE_WORD_PATTERNS.delete(term);
    WHOLE_WORD_PATTERNS.set(term, re);
  } else {
    if (WHOLE_WORD_PATTERNS.size >= MAX_WHOLE_WORD_PATTERNS) {
      const oldest = WHOLE_WORD_PATTERNS.keys().next().value;
      if (oldest !== undefined) WHOLE_WORD_PATTERNS.delete(oldest);
    }
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`);
    WHOLE_WORD_PATTERNS.set(term, re);
  }
  return re.test(haystack);
}

const NON_PLURAL_TERMS = new Set([
  "postgres",
  "kubernetes",
  "prometheus",
  "cypress",
  "express",
  "types",
  "series",
]);

/**
 * Conservative English plural-to-singular stem for ranking only.
 * Preserves technical words ending in ss/us/is/js/ts/os/aas (css, redis,
 * nodejs, macos, saas) and proper nouns like postgres/kubernetes.
 */
export function singularizeToken(term: string): string | null {
  if (term.length < 4 || !/^[a-z]+$/.test(term) || NON_PLURAL_TERMS.has(term)) return null;
  if (term.length >= 5 && term.endsWith("ies")) return `${term.slice(0, -3)}y`;
  if (term.endsWith("s") && !/(?:ss|us|is|js|ts|os|aas)$/.test(term)) {
    return term.slice(0, -1);
  }
  return null;
}

function matchesTermOrStem(haystack: string, spec: TokenSpec): boolean {
  if (containsQueryTerm(haystack, spec.term)) return true;
  if (spec.stem !== null && containsWholeWord(haystack, spec.stem)) return true;
  return false;
}

function identityMatchStrength(haystack: string, spec: TokenSpec): number {
  if (
    containsWholeWord(haystack, spec.term) ||
    (spec.stem !== null && containsWholeWord(haystack, spec.stem))
  ) {
    return 1;
  }
  if (containsQueryTerm(haystack, spec.term)) {
    return 0.3125;
  }
  return 0;
}

type BigramSpec = {
  space: string;
  hyphen: string;
  closed: string | null;
};

export function rankResources(records: CatalogRecord[], query: string | undefined): ScoredRecord[] {
  const tokens = tokenizeQuery(query ?? "");
  const total = records.length;

  const bigrams: BigramSpec[] = [];
  for (let i = 0; i + 1 < tokens.length; i++) {
    const a = tokens[i];
    const b = tokens[i + 1];
    if (a && b) {
      bigrams.push({
        space: `${a} ${b}`,
        hyphen: `${a}-${b}`,
        closed: a.length + b.length >= 6 ? `${a}${b}` : null,
      });
    }
  }

  const scoreWith = (specs: TokenSpec[], useBigrams: boolean): ScoredRecord[] => {
    const activeBigrams = useBigrams ? bigrams : [];
    const terms = [...new Set(specs.map((s) => s.term))];
    // Document frequency per query token (name+summary+fit+body union).
    const docFreq = new Map<string, number>();
    for (const record of records) {
      const haystack = preparedRecord(record).docFreqHaystack;
      for (const t of terms) {
        if (containsQueryTerm(haystack, t)) docFreq.set(t, (docFreq.get(t) ?? 0) + 1);
      }
    }
    const rarity = (t: string): number => {
      if (total <= 1) return 1;
      const df = docFreq.get(t) ?? 0;
      return 0.5 + Math.log(1 + total / (1 + df)) / Math.log(1 + total);
    };

    const scored: ScoredRecord[] = records.map((record) => {
      const matched: string[] = [];
      const matchedFields: string[] = [];
      let relevance = 0;

      const prep = preparedRecord(record);
      const name = prep.nameLower;
      const summary = prep.summaryLower;
      const id = prep.idLower;
      const aliases = prep.aliasesLower;
      const cats = prep.catsLower;
      const tags = prep.tagsLower;
      const subcategory = prep.subcategoryLower;
      const fitText = prep.fitTextLower;
      const body = prep.bodyLower;

      if (tokens.length === 0) {
        // no query: stable alphabetical ordering, relevance neutral
        return { record, relevance: 0, fit: { matched: [], matchedFields: [] } };
      }

      let distinctCoreHits = 0;
      for (const spec of specs) {
        const w = rarity(spec.term) * spec.weight;
        let hitCore = false;
        const nameStrength = identityMatchStrength(name, spec);
        if (nameStrength > 0) {
          relevance += 8 * nameStrength * w;
          matched.push(`name matches "${spec.display}"`);
          matchedFields.push("name");
          hitCore = true;
        }
        let aliasStrength = 0;
        for (const a of aliases) {
          const s = identityMatchStrength(a, spec);
          if (s > aliasStrength) aliasStrength = s;
        }
        if (aliasStrength > 0) {
          relevance += (aliasStrength === 1 ? 5 : 2) * w;
          matched.push(`alias matches "${spec.display}"`);
          matchedFields.push("aliases");
          hitCore = true;
        }
        const idStrength = identityMatchStrength(id, spec);
        if (idStrength > 0) {
          relevance += (idStrength === 1 ? 4 : 1.5) * w;
          matchedFields.push("id");
          hitCore = true;
        }
        if (cats.some((c) => matchesTermOrStem(c, spec))) {
          relevance += 3 * w;
          matched.push(`category "${spec.display}"`);
          matchedFields.push("categories");
          hitCore = true;
        }
        if (subcategory && matchesTermOrStem(subcategory, spec)) {
          relevance += 2.5 * w;
          matched.push(`subcategory "${spec.display}"`);
          matchedFields.push("subcategory");
          hitCore = true;
        }
        if (tags.some((tag) => matchesTermOrStem(tag, spec))) {
          relevance += 2.5 * w;
          matched.push(`tag "${spec.display}"`);
          matchedFields.push("tags");
          hitCore = true;
        }
        if (matchesTermOrStem(summary, spec)) {
          relevance += 2 * w;
          matched.push(`summary mentions "${spec.display}"`);
          matchedFields.push("summary");
          hitCore = true;
        }
        if (fitText && matchesTermOrStem(fitText, spec)) {
          relevance += 3 * w;
          matched.push(`fit mentions "${spec.display}"`);
          matchedFields.push("fit");
          hitCore = true;
        }
        if (matchesTermOrStem(body, spec)) {
          relevance += 1 * w;
          matched.push(`docs mention "${spec.display}"`);
          matchedFields.push("body");
        }
        if (hitCore) distinctCoreHits += 1;
      }

      // Multi-token intent coverage bonus: reward records that satisfy more
      // distinct query concepts rather than repeating a single keyword.
      if (tokens.length >= 2 && distinctCoreHits >= 2) {
        relevance += 1.5 * distinctCoreHits;
      }

      // Phrase & compound bigram bonus: matches "type safe", "type-safe", and
      // closed compounds like "typesafe" across name, summary, fit, tags, subcategory.
      let phraseHits = 0;
      let firstPhrase = "";
      for (const phrase of activeBigrams) {
        const hit =
          summary.includes(phrase.space) ||
          summary.includes(phrase.hyphen) ||
          (phrase.closed !== null && summary.includes(phrase.closed)) ||
          Boolean(
            fitText &&
              (fitText.includes(phrase.space) ||
                fitText.includes(phrase.hyphen) ||
                (phrase.closed !== null && fitText.includes(phrase.closed))),
          ) ||
          tags.some(
            (tg) =>
              tg.includes(phrase.hyphen) ||
              tg.includes(phrase.space) ||
              (phrase.closed !== null && tg.includes(phrase.closed)),
          ) ||
          (subcategory !== "" &&
            (subcategory.includes(phrase.hyphen) ||
              (phrase.closed !== null && subcategory.includes(phrase.closed)))) ||
          name.includes(phrase.space) ||
          name.includes(phrase.hyphen) ||
          (phrase.closed !== null && name.includes(phrase.closed));
        if (hit) {
          if (!firstPhrase) firstPhrase = phrase.space;
          phraseHits++;
        }
      }
      if (phraseHits > 0) {
        relevance += 4 * phraseHits;
        matched.push(`phrase "${firstPhrase}"`);
        matchedFields.push("summary");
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
      return a.record.id < b.record.id ? -1 : a.record.id > b.record.id ? 1 : 0;
    });

    return scored;
  };

  const primary: TokenSpec[] = tokens.map((t) => ({
    term: t,
    stem: singularizeToken(t),
    display: t,
    weight: 1,
  }));
  const scored = scoreWith(primary, true);
  if (tokens.length === 0 || scored.some((s) => s.fit.matchedFields.length > 0)) return scored;

  // Zero-hit fallback only: curated synonyms at discounted weight, reasons
  // tagged so agents can see the rescue. Normal queries never see this.
  const expanded = [...primary];
  for (const t of tokens) {
    for (const syn of synonymsFor(t)) {
      expanded.push({
        term: syn,
        stem: singularizeToken(syn),
        display: `${syn} (synonym for ${t})`,
        weight: 0.5,
      });
    }
  }
  if (expanded.length === primary.length) return scored;
  const rescued = scoreWith(expanded, false);
  return rescued.some((s) => s.fit.matchedFields.length > 0) ? rescued : scored;
}

export function applyFiltersAndRank(
  records: CatalogRecord[],
  filters: SearchFilters,
  filterFn: (r: CatalogRecord[], f: SearchFilters) => CatalogRecord[],
): ScoredRecord[] {
  return rankResources(filterFn(records, filters), filters.query);
}
