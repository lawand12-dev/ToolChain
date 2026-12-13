/**
 * Agent-first payload rendering for MCP tool results.
 *
 * Tool output is what the model pays for. Pretty indentation costs ~40% more
 * tokens on small arrays for zero machine benefit, so text content is always
 * compact JSON. `structuredContent` carries the same object for clients that
 * read the structured channel instead of the text channel.
 */
export type ToolResult = {
  content: { type: "text"; text: string }[];
  structuredContent: Record<string, unknown>;
  _meta?: Record<string, unknown>;
};

/**
 * Advisory result-cache hint, emitted under `_meta["toolchain/cache"]` on
 * every tool result. The MCP SDK (1.32.x) has no per-tool cache-hint API —
 * `ToolAnnotations` carries no ttl/cache fields — so this rides the
 * protocol's opaque `_meta` channel. Clients that ignore unknown `_meta`
 * keys are unaffected; the payload itself already carries the catalog
 * snapshot identity (`catalog.version`) a caching client should key on.
 */
export const MCP_CACHE_HINTS = {
  ttlMs: 300_000,
  cacheScope: "public" as const,
};

/** Rough token estimate for a UTF-8 JSON string (~4 bytes per token). */
export function estimateTokens(text: string): number {
  return Math.ceil(Buffer.byteLength(text, "utf8") / 4);
}

/** Render a tool payload as a compact MCP result (single source of truth). */
export function renderPayload(out: Record<string, unknown>): ToolResult {
  return {
    content: [{ type: "text", text: JSON.stringify(out) }],
    structuredContent: out,
    _meta: { "toolchain/cache": { ...MCP_CACHE_HINTS } },
  };
}

/** Render a tool payload as a compact error result. */
export function renderErrorPayload(out: Record<string, unknown>): ToolResult & { isError: true } {
  return { ...renderPayload(out), isError: true };
}
