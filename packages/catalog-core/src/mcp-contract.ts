/**
 * Single source of truth for the public MCP surface.
 *
 * The web UI, docs, fingerprint, and registration all read these lists so a
 * tool rename or addition cannot silently drift between surfaces.
 *
 * Keep in sync with the `server.registerTool` / `registerPrompt` /
 * `registerResource` calls in `apps/mcp-server/src/register.ts`; the
 * `mcp-contract.test.ts` suite asserts the counts.
 */
export const MCP_TOOL_NAMES = [
  "list_taxonomy",
  "search_resources",
  "get_resource",
  "compare_resources",
  "get_compatibility",
  "select_stack",
  "pin_for",
  "never_use_for",
] as const;

export const MCP_PROMPT_NAMES = ["compare-candidates"] as const;

export const MCP_URI_TEMPLATES = [
  "toolchain://taxonomy",
  "toolchain://resource/{id}",
  "toolchain://resource/{id}/section/{section}",
  "toolchain://skill/catalog-research",
  "toolchain://contract",
] as const;
