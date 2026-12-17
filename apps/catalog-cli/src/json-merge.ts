/**
 * Safe non-destructive JSON config merger for `toolchain init --write`.
 *
 * Merges ToolChain MCP server entries and hook definitions into existing JSON
 * configs (`.mcp.json`, `.claude/settings.json`, `.cursor/mcp.json`,
 * `.vscode/mcp.json`, `opencode.json`, etc.) without clobbering unrelated keys.
 */

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function deepMerge(
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...existing };
  for (const [key, val] of Object.entries(incoming)) {
    const prev = out[key];
    if (isPlainObject(prev) && isPlainObject(val)) {
      out[key] = deepMerge(prev, val);
    } else if (Array.isArray(prev) && Array.isArray(val)) {
      const prevSet = new Set(prev.map((item) => JSON.stringify(item)));
      const merged = [...prev];
      for (const item of val) {
        if (!prevSet.has(JSON.stringify(item))) merged.push(item);
      }
      out[key] = merged;
    } else {
      out[key] = val;
    }
  }
  return out;
}

/** Merge incoming JSON snippet into existing JSON file text, or return null if unmergeable. */
export function mergeJsonConfig(existingText: string, incomingText: string): string | null {
  try {
    const existing = JSON.parse(existingText) as unknown;
    const incoming = JSON.parse(incomingText) as unknown;
    if (!isPlainObject(existing) || !isPlainObject(incoming)) return null;
    const merged = deepMerge(existing, incoming);
    return `${JSON.stringify(merged, null, 2)}\n`;
  } catch {
    return null;
  }
}
