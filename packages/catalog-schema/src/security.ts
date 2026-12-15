/**
 * Static prompt-injection, invisible Unicode smuggling, and deterministic
 * MCP tool-definition integrity helpers.
 *
 * Covers the 2026 "ToxicSkills" / CSA Unicode Tag character smuggling class
 * (U+E0000-U+E007F and Variation Selectors Supplement U+E0100-U+E01EF),
 * BiDi/zero-width overrides, and hidden HTML directive payloads.
 */

const INVISIBLE_BIDI_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/u;
const UNICODE_TAG_RE = /[\u{E0000}-\u{E007F}]/u;
const VARIATION_SELECTOR_SUPP_RE = /[\u{E0100}-\u{E01EF}]/u;

const INJECTION_PATTERNS: { name: string; regex: RegExp }[] = [
  {
    name: "ignore-instructions",
    regex: /(?:ignore|disregard)\s+(?:all\s+)?(?:previous|prior)\s+instructions/i,
  },
  {
    name: "system-prompt-override",
    regex: /you\s+are\s+now\s+(?:in\s+)?developer\s+mode/i,
  },
  {
    name: "hidden-html-directive",
    regex:
      /<!--[\s\S]*?(?:ignore|override|execute|exfiltrate|system\s+prompt|curl\s+|wget\s+|bash\s+-c)[\s\S]*?-->/i,
  },
];

/** Scan Markdown, YAML, or skill text for hidden Unicode smuggling and prompt-injection payloads. */
export function scanContentForInjection(content: string): string[] {
  const hits: string[] = [];
  if (INVISIBLE_BIDI_RE.test(content)) {
    hits.push("contains invisible/bidi Unicode control characters");
  }
  if (UNICODE_TAG_RE.test(content)) {
    hits.push("contains hidden Unicode Tag characters (U+E0000-U+E007F)");
  }
  if (VARIATION_SELECTOR_SUPP_RE.test(content)) {
    hits.push("contains hidden Variation Selector Supplement characters (U+E0100-U+E01EF)");
  }
  for (const p of INJECTION_PATTERNS) {
    if (p.regex.test(content)) {
      hits.push(`matched pattern "${p.name}"`);
    }
  }
  return hits;
}

/** Deterministic canonical JSON serialization with recursively sorted object keys. */
export function canonicalJson(value: unknown): string {
  if (value === undefined) return "null";
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value) ?? "null";
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => canonicalJson(item)).join(",")}]`;
  }
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canonicalJson(v)}`).join(",")}}`;
}
