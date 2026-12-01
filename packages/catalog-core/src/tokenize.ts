/**
 * Tokenize a free-text catalog query for deterministic matching.
 *
 * Splits on whitespace and most punctuation while preserving technology
 * tokens such as `c++`, `c#`, `f#`, `.net`, `node.js`, and `react-router`.
 * Single-character alphanumeric tokens are kept only when they are the whole
 * query (for example the languages "C" or "R"); inside a longer query they are
 * dropped because a one-letter substring matches almost every document.
 */
export function tokenizeQuery(query: string): string[] {
  const raw = query.trim().toLowerCase();
  if (!raw) return [];

  const matches = raw.match(/\.?[a-z0-9][a-z0-9+#.-]*/g) ?? [];
  const cleaned = matches
    .map((token) => token.replace(/[.-]+$/, ""))
    .filter((token) => token.length > 0);
  const wholeQueryIsSingleCharacter = cleaned.length === 1 && cleaned[0]?.length === 1;

  return [...new Set(cleaned)].filter((token) => {
    if (token.length > 1) return true;
    // Preserve symbol-suffixed tokens such as "c#" and "f#".
    if (/[+#]$/.test(token)) return true;
    return wholeQueryIsSingleCharacter;
  });
}

/** True when a lowercased haystack contains a token as a standalone word. */
export function containsQueryTerm(haystack: string, token: string): boolean {
  if (token.length !== 1) return haystack.includes(token);
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`).test(haystack);
}
