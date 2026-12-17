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
  "get_resources",
  "select_stack",
  "upgrade_plan",
  "compare_resources",
  "get_compatibility",
  "get_collection",
  "prepare_project_blueprint",
  "get_playbook",
  "resolve_entity",
  "audit_project_manifest",
  "changes_since",
  "check_compatibility",
  "get_version_delta",
  "get_docs_handoff",
  "check_dependencies",
  "pin_for",
  "never_use_for",
  "context_pack",
  "vet_mcp",
  "vet_skill",
  "verify_completion",
  "audit_mcp_configs",
  "get_ecosystem",
  "estimate_stack_cost",
  "plan_migration",
  "propose_upgrade_patch",
  "generate_adr",
  "get_stack_recipe",
  "analyze_stack_health",
  "preflight",
] as const;

export const MCP_PROMPT_NAMES = ["audit-stack", "prepare-project", "compare-candidates"] as const;

export const MCP_URI_TEMPLATES = [
  "toolchain://taxonomy",
  "toolchain://resource/{id}",
  "toolchain://resource/{id}/section/{section}",
  "toolchain://collection/{slug}",
  "toolchain://playbook/{slug}",
  "toolchain://skill/catalog-research",
  "toolchain://contract",
] as const;
