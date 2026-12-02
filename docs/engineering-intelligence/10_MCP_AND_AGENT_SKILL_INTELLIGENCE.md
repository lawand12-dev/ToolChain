# MCP server and Agent Skill intelligence

ToolChain treats MCP servers (`kind: mcp_server`, namespace `mcp:`) and Agent Skills (`kind: agent_skill`, namespace `skill:`) as first-class engineering resources with dedicated Draft 2020-12 JSON schemas, security blast-radius models, deterministic project-to-capability matching inside `prepareProjectBlueprint`, and a thin portable `SKILL.md` (`skills/catalog-research/SKILL.md`) that teaches coding agents how to query ToolChain progressively.

## Implementation status

| Capability                                                                                                                                                                 | Status                        | Location                                                          |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :---------------------------------------------------------------- |
| Dedicated `mcp_server` schema (transports, read-only flag, auth, capabilities, blast radius, env vars)                                                                     | Implemented and verified      | `knowledge/schemas/kinds/mcp_server.schema.json`                  |
| Dedicated `agent_skill` schema (`spec_standard`, `compatible_agents`, `trigger_summary`, `has_executable_scripts`, `allowed_tools`, `bundled_dirs`, `content_hash_sha256`) | Implemented and verified      | `knowledge/schemas/kinds/agent_skill.schema.json`                 |
| Live canonical MCP server records (4) and Agent Skill records (3)                                                                                                          | Implemented and verified      | `knowledge/resources/agent-ecosystem/{mcp-servers,agent-skills}/` |
| Deterministic project-to-MCP and project-to-Skill matching in blueprint engine                                                                                             | Implemented and verified      | `packages/catalog-core/src/blueprint.ts`                          |
| Per-tool MCP descriptor schema (`exposed_tools[]` with inputs, outputs, side effects, failure modes) and overlap/redundancy detection across skills                        | Designed, not yet implemented | Sections 10.1-10.3 below                                          |

## 10.1 MCP server intelligence

### Implemented canonical model (`mcp_server.schema.json`)

Every `mcp:` record captures:

- **Identity & registry bridge:** `id` (`mcp:<org-or-slug>`), `external_ids.{purl, mcp_registry_name, github_repo}`, `maintainer`, `links`, `versions`, `license`, `pricing`, `evidence[]`, `unknowns[]`.
- **Protocol & runtime:** `spec.transports[]` (`stdio` | `streamable_http` | `sse`), `spec.capabilities[]` (`tools` | `resources` | `prompts` | `sampling`), `spec.install_command`, `spec.remote_url`.
- **Authentication & credentials:** `spec.auth_methods[]` (`none` | `api_key` | `bearer_token` | `oauth2` | `local_session` | `env_credentials`) and `spec.env_vars[{ name, required, secret, purpose }]`.
- **Security blast radius:** `spec.read_only`, `spec.blast_radius.{filesystem, network, external_mutations}`, plus `security.{execution_model, permissions_required, trust_notes}`.

### Live cataloged MCP servers (verified 2026-12-02)

| Canonical ID               | Transports                 | `read_only` | Blast radius (`fs` / `net` / `mutations`)         | Primary engineering role                                        |
| :------------------------- | :------------------------- | :---------: | :------------------------------------------------ | :-------------------------------------------------------------- |
| `mcp:upstash-context7`     | `stdio`, `streamable_http` |   `true`    | `none` / `allowlisted_api` / `false`              | Version-scoped library API syntax lookup                        |
| `mcp:github-mcp-server`    | `stdio`, `streamable_http` |   `false`   | `none` / `allowlisted_api` / `true`               | GitHub repository, PR, issue, and Actions inspection/operations |
| `mcp:microsoft-playwright` | `stdio`                    |   `false`   | `workspace_write` / `arbitrary_outbound` / `true` | Browser automation, UI testing, and accessibility snapshots     |
| `mcp:oraios-serena`        | `stdio`                    |   `false`   | `workspace_write` / `none` / `true`               | Semantic symbol-level codebase navigation and editing via LSP   |

### Proposed per-tool descriptor extension (v2.1 schema)

To answer granular tool-selection and safety questions without forcing agents to connect to untrusted servers first, extend `mcp_server.schema.json` with optional `protocol_versions[]`, `supported_clients[]`, and `exposed_tools[]`:

```json
{
  "name": "query-docs",
  "purpose": "Retrieve version-scoped library documentation snippets for one resolved library ID.",
  "required_inputs": ["libraryId", "query"],
  "output_shape": "Text excerpts with source links",
  "side_effects": "none",
  "permissions_required": ["outbound_https_context7"],
  "failure_modes": ["unknown_library_id", "rate_limit_exceeded"],
  "use_when": "Exact syntax for a specific pinned library version is needed.",
  "avoid_when": "Air-gapped environment or architectural trade-off comparison."
}
```

Include `tool_inventory_source: "official_docs" | "server_json" | "runtime_tools_list"` and `tool_inventory_observed_at` so declared lists are clearly distinguished from runtime-inspected tool manifests.

## 10.2 Agent Skill intelligence

### Implemented canonical model (`agent_skill.schema.json`)

Every `skill:` record validates:

- `spec_standard`: `agentskills.io` | `custom`.
- `compatible_agents[]`: verified host agents (for example `claude-code`, `codex`, `cursor`, `opencode`).
- `trigger_summary`: concise invocation scope (10-240 chars).
- `has_executable_scripts`: explicit risk flag for bundled scripts.
- `allowed_tools[]`, `bundled_dirs[]` (`scripts` | `references` | `assets`), `install_command`, and `content_hash_sha256`.

### Live cataloged Agent Skills (verified 2026-12-02)

| Canonical ID                       | Standard         | Executable scripts? | Purpose                                                                 |
| :--------------------------------- | :--------------- | :-----------------: | :---------------------------------------------------------------------- |
| `skill:toolchain-catalog-research` | `agentskills.io` |       `false`       | Teaches coding agents progressive L0-L3 retrieval against ToolChain MCP |
| `skill:samber-caveman`             | `agentskills.io` |       `false`       | Concise token-efficient response discipline                             |
| `skill:samber-ponytail`            | `agentskills.io` |       `false`       | Minimal-change, YAGNI engineering restraint                             |

### Proposed v2.1 skill extensions

Add optional `task_coverage[]` (controlled capability slugs), `referenced_mcp_ids[]` (typed links to required MCP servers), `input_expectations`, `output_expectations`, `pinned_commit_sha`, and `overlaps_with[]` (using `alternative_to` edges in `relationships[]`) so project matching can detect redundant or conflicting skills automatically.

## 10.3 Project-to-capability matching

When a user or agent invokes `prepare_project_blueprint` / `catalog prepare`, `packages/catalog-core/src/blueprint.ts` matches MCP servers and Agent Skills using deterministic token, language, existing-stack, and hard-constraint rules:

- Enforces `read-only-mcp` constraint when requested (excluding `mcp:github-mcp-server`, `mcp:microsoft-playwright`, and `mcp:oraios-serena` while retaining `mcp:upstash-context7`).
- Emits `security_and_permissions[]` summarizing every selected server's `execution_model`, `permissions_required`, and `trust_notes`.
- Appends an explicit unresolved decision warning whenever any matched MCP server requires credentials or write permissions: `"Review MCP server token scopes, filesystem/network blast radius, and read-only flags before enabling in coding agents."`
- **Next enhancement (v2.1):** compute explicit `missing_capabilities[]` (project layers that have no cataloged MCP server or skill) and `overlapping_capabilities[]` (two selected skills or MCP servers targeting the same workflow, e.g., Playwright MCP vs Chrome DevTools MCP) so teams never install redundant or over-privileged agent extensions.
