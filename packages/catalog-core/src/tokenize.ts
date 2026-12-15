/**
 * Common English function words. They add noise without describing a
 * technology, so they are removed before ranking and FTS query building.
 * Kept deliberately conservative: words such as "use" and "using" are not
 * listed because they can be part of a meaningful phrase.
 */
const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "in",
  "is",
  "it",
  "its",
  "of",
  "on",
  "or",
  "that",
  "the",
  "this",
  "to",
  "with",
]);

/**
 * Tokenize a free-text catalog query for deterministic matching.
 *
 * Splits on whitespace and most punctuation while preserving technology
 * tokens such as `c++`, `c#`, `f#`, `.net`, `node.js`, and `react-router`.
 * Common English stopwords are dropped. Single-character alphanumeric tokens
 * are kept only when they are the whole query (for example the languages "C"
 * or "R"); inside a longer query they are dropped because a one-letter
 * substring matches almost every document.
 */
export function tokenizeQuery(query: string): string[] {
  const raw = query.trim().toLowerCase();
  if (!raw) return [];

  const matches = raw.match(/\.?[a-z0-9][a-z0-9+#.-]*/g) ?? [];
  const cleaned = matches
    .map((token) => {
      let end = token.length;
      while (end > 0 && (token[end - 1] === "." || token[end - 1] === "-")) end -= 1;
      return token.slice(0, end);
    })
    .filter((token) => token.length > 0);
  const wholeQueryIsSingleCharacter = cleaned.length === 1 && cleaned[0]?.length === 1;

  return [...new Set(cleaned)].filter((token) => {
    if (STOPWORDS.has(token)) return false;
    if (token.length > 1) return true;
    // Preserve symbol-suffixed tokens such as "c#" and "f#".
    if (/[+#]$/.test(token)) return true;
    return wholeQueryIsSingleCharacter;
  });
}

/**
 * Curated synonym expansions, applied only as a zero-hit fallback by the
 * ranker (never silently widening a matching query). Keys/values are
 * lowercased query tokens; multi-word values split into single tokens.
 */
const SYNONYMS: Record<string, string[]> = {
  db: ["database"],
  database: ["db"],
  postgres: ["postgresql"],
  k8s: ["kubernetes"],
  kubernetes: ["k8s"],
  js: ["javascript"],
  javascript: ["js"],
  ts: ["typescript"],
  py: ["python"],
  gql: ["graphql"],
  config: ["configuration"],
  configuration: ["config"],
  auth: ["authentication"],
  authentication: ["auth"],
  orm: ["object", "relational"],
  ci: ["continuous", "integration"],
  llm: ["language", "model"],
  ai: ["artificial", "intelligence"],
};

/** Synonym tokens for one query token (empty when none are curated). */
export function synonymsFor(token: string): string[] {
  return Object.hasOwn(SYNONYMS, token) ? (SYNONYMS[token] ?? []) : [];
}

const SINGLE_CHAR_TOKEN_PATTERNS = new Map<string, RegExp>();
const MAX_SINGLE_CHAR_TOKEN_PATTERNS = 512;

function singleCharTokenPattern(token: string): RegExp {
  const cached = SINGLE_CHAR_TOKEN_PATTERNS.get(token);
  if (cached) return cached;
  if (SINGLE_CHAR_TOKEN_PATTERNS.size >= MAX_SINGLE_CHAR_TOKEN_PATTERNS) {
    SINGLE_CHAR_TOKEN_PATTERNS.clear();
  }
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`);
  SINGLE_CHAR_TOKEN_PATTERNS.set(token, pattern);
  return pattern;
}

/** True when a lowercased haystack contains a token as a standalone word. */
export function containsQueryTerm(haystack: string, token: string): boolean {
  if (token.length !== 1) return haystack.includes(token);
  return singleCharTokenPattern(token).test(haystack);
}
