# Project-to-resource discovery and architecture reasoning

ToolChain supports bidirectional engineering discovery over the same canonical graph: technology-to-technology queries (`get_compatibility`, `traverseCompatibilityGraph`, `findDependencyPath`, `catalog compat`) and project-to-resource synthesis (`prepareProjectBlueprint` across Web `/prepare`, MCP `prepare_project_blueprint`, and CLI `catalog prepare`), reinforced by deterministic conflict detection (`detectStackConflicts` / `catalog conflicts`).

## Implementation status

| Discovery & reasoning capability                                                                                                       | Status                        | Location                                                                                  |
| :------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :---------------------------------------------------------------------------------------- |
| Technology-to-technology 1-hop & multi-hop traversal + shortest path                                                                   | Implemented and verified      | `packages/catalog-core/src/edges.ts`, `packages/catalog-core/src/impact.ts`               |
| Project-to-resource 12-layer deterministic blueprint engine                                                                            | Implemented and verified      | `packages/catalog-core/src/blueprint.ts`, `packages/catalog-core/src/blueprint-layers.ts` |
| Hard constraint enforcement (`open-source-only`, `permissive-license`, `self-hosted`, `read-only-mcp`)                                 | Implemented and verified      | `packages/catalog-core/src/blueprint-layers.ts` (`passesConstraints`)                     |
| Architecture conflict detection (explicit incompatibility, missing `requires`, duplicate capability, deprecated/EOL, copyleft license) | Implemented and verified      | `packages/catalog-core/src/impact.ts` (`detectStackConflicts`), `catalog conflicts`       |
| Automatic `detectStackConflicts` pass inside `prepareProjectBlueprint` + manifest parser (reading `package.json`/`pyproject.toml`)     | Designed, not yet implemented | Sections 13.2-13.4 below                                                                  |

## 13.1 Technology-to-technology discovery

Given any canonical ID (or resolved alias/PURL/domain via `resolveEntity`), ToolChain answers:

| Question                                                    | Mechanism                                                                              | Output guarantees                                                                      |
| :---------------------------------------------------------- | :------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- |
| What works with, integrates with, or depends on Resource X? | `get_compatibility(id)` / `traverseCompatibilityGraph(records, id, { maxDepth })`      | Direction, typed relation, version ranges, conditions, `evidence_ids`                  |
| What alternatives or replacements exist?                    | Filter edges by `relation: ["alternative_to", "supersedes"]` + same-subcategory search | Neutral candidate list without popularity ranking                                      |
| What is the dependency path between A and B?                | `findDependencyPath(records, fromId, toId)`                                            | Ordered typed hops (for example, `tech:nextjs -> tech:drizzle-orm -> tech:supabase`)   |
| Which combinations are known to fail?                       | Filter edges by `relation: ["incompatible_with"]` + `detectStackConflicts`             | Explicit conditions and primary-source evidence                                        |
| What changes if I upgrade Resource X?                       | `checkVersionStatus(record, installed)` + `analyzeChangeImpact(event)`                 | EOL status, version delta snapshot, migration URL, downstream impacted records/recipes |

## 13.2 Project-to-resource discovery

`prepareProjectBlueprint(records, collections, request)` evaluates:

- **Inputs:** `description`, `requirements[]`, `languages[]`, `deployment`, `constraints[]`, `existing_stack[]`, `include_skills`, `include_mcp`, `max_candidates_per_layer`.
- **12 architecture layers (`LAYER_DEFS`):** `frontend_fullstack`, `routing_state_ui`, `backend_api`, `mobile_desktop`, `database_storage`, `orm_data_access`, `caching_search_pipelines`, `auth_identity`, `payments_billing`, `ai_ml_stack`, `testing_quality`, `infrastructure_ops`.
- **Existing-stack awareness:** resolves items in `existing_stack[]` by ID, name, or alias, boosts compatible neighbors (`+12` per verified `works_with` / `integrates_with` / `requires` edge), and preserves existing architectural choices instead of proposing gratuitous rewrites.
- **Matched operational artifacts:** surfaces up to 3 overlapping curated reference stacks (`matched_collections`), relevant MCP servers (`mcp_servers`), Agent Skills (`agent_skills`), and explicit `assumptions[]` whenever language, deployment, or license constraints were omitted.

### Boundary with the connected coding agent

Per ToolChain's architectural boundary (`docs/system/overview.md`), ToolChain does **not** run an LLM or scan private repositories on a remote server. A connected coding agent reads the local repository (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, Dockerfiles), extracts the project's `existing_stack`, installed versions, and constraints, and invokes ToolChain's deterministic tools (`prepare_project_blueprint`, `get_resource(..., installed_version)`, `get_playbook`, `catalog conflicts`).

## 13.3 Architecture conflict detection

`detectStackConflicts(records, stackIds)` audits any candidate or existing stack for five deterministic conflict classes:

1. **`explicit_incompatibility` (`error`):** an `incompatible_with` edge exists between two selected resources.
2. **`deprecated_or_unavailable_resource` (`error`):** a selected resource has `software_status.state` in `deprecated`, `archived`, `discontinued`, or `unavailable`.
3. **`missing_required_dependency` (`warning`):** Resource A has a `requires` edge to Resource B, and B is absent from the stack.
4. **`duplicate_subcategory_capability` (`warning`):** two or more non-MCP/non-skill resources occupy the same subcategory (verified live: `[tech:nextjs, tech:drizzle-orm, tech:prisma, tech:postgresql]` flags `tech:drizzle-orm` + `tech:prisma` in `orms-query-builders`).
5. **`copyleft_license_review` (`warning`):** a resource uses a copyleft or source-available SPDX identifier (`GPL`, `AGPL`, `SSPL`, `BSL`, `EUPL`).

**Planned conflict checks (v2.1):** SemVer range incompatibility against pinned installed versions, runtime incompatibility (for example, native Node C++ addon inside an `edge` Cloudflare Workers target), and vendor lock-in warnings when multiple managed SaaS dependencies lack `self_hostable: true`.

## 13.4 Explainable recommendations contract

Every candidate returned by `prepareProjectBlueprint` exposes:

- **Requirement & layer addressed:** `layer`, `label`, `purpose`, and `why_matched[]` (transparent match reasons, never opaque scores).
- **Version & trust posture:** `latest_stable`, `recommended_version`, `lts`, `license_spdx`, `pricing_model`, `software_status`, `verification_status`, `last_verified_at`.
- **Trade-offs, risks, and alternatives:** `tradeoffs[]`, `avoid_when[]`, `alternatives[]`, `security_notes`, `permissions_required[]`, `unknowns[]`.
- **Traceable evidence:** `evidence_ids[]` and top-level `evidence_references[]` with primary-source URLs.
- **Open decisions & assumptions:** `unresolved_decisions[]` and `assumptions[]` stating what requires human/agent confirmation and what inputs were missing.

**Planned enrichment (v2.1):** attach explicit `rejected_candidates[{ id, reason }]` (candidates eliminated by `passesConstraints`) and `revisit_when[]` invalidation triggers to every blueprint layer.
