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
  };
}

/** Render a tool payload as a compact error result. */
export function renderErrorPayload(out: Record<string, unknown>): ToolResult & { isError: true } {
  return { ...renderPayload(out), isError: true };
}
