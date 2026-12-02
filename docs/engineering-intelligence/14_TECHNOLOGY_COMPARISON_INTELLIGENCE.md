# Technology comparison and benchmark intelligence

ToolChain compares 2 to 5 canonical resources side by side (`compareResources` in `packages/catalog-core/src/compare.ts`, MCP `compare_resources`, CLI `catalog compare`, Web `/compare`) across factual, evidence-backed dimensions with explicit unknowns, and strictly prohibits universal composite scores or automated winner declarations.

## Implementation status

| Comparison capability                                                                                                                                                | Status                        | Location                                                               |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :--------------------------------------------------------------------- |
| Deterministic 2-5 resource comparison over shared dimensions (`name`, `kind`, `license`, `pricing`, `lifecycle`, `languages`, `platforms`, `transports`, `unknowns`) | Implemented and verified      | `packages/catalog-core/src/compare.ts`, `apps/mcp-server/src/tools.ts` |
| Difference-highlighting UI table on `/compare` with presets and URL state                                                                                            | Implemented and verified      | `apps/catalog-web/src/pages/ComparePage.tsx`                           |
| Kind-specific comparison dimension profiles (e.g., database ACID/indexing/PITR vs MCP blast radius/transports)                                                       | Designed, not yet implemented | Section 14.1 below                                                     |
| Structured, environment-pinned benchmark evidence schema (`knowledge/benchmarks/`) and justified weighted matrices                                                   | Designed, not yet implemented | Sections 14.2-14.3 below                                               |

## 14.1 Kind-specific comparison dimensions

Forcing a database engine, a frontend framework, a programming language, and an MCP server into one universal rubric hides the criteria that actually decide engineering fit. `compareResources` accepts a caller-supplied `dimensions[]` array; ToolChain defines tailored default dimension presets per `kind`:

| Resource `kind`   | Primary comparison dimensions (mapped to existing v2.0.0 schema fields)                                                                                                                                               |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `database_engine` | `versions.latest_stable`, `license.spdx`, `spec.data_model`, `spec.acid_support`, `spec.deployment_modes`, `spec.indexing_engines`, `spec.replication_modes`, `spec.backup_pitr`, `fit.tradeoffs`, `unknowns`         |
| `framework`       | `versions.latest_stable`, `versions.lts`, `license.spdx`, `spec.domain`, `spec.primary_languages`, `spec.rendering_or_execution_model`, `spec.routing_model`, `spec.deployment_targets`, `fit.avoid_when`, `unknowns` |
| `library`         | `versions.latest_stable`, `license.spdx`, `spec.package_ecosystem`, `spec.module_formats`, `spec.runtime_requirements`, `spec.tree_shakeable`, `spec.typescript_types`, `spec.zero_dependencies`, `fit.tradeoffs`     |
| `language`        | `versions.latest_stable`, `spec.paradigms`, `spec.typing_discipline`, `spec.memory_model`, `spec.execution_modes`, `spec.package_ecosystems`, `spec.interop_targets`, `spec.standard_body`                            |
| `mcp_server`      | `versions.latest_stable`, `license.spdx`, `spec.transports`, `spec.read_only`, `spec.auth_methods`, `spec.capabilities`, `spec.blast_radius`, `security.permissions_required`, `security.trust_notes`                 |
| `agent_skill`     | `spec.spec_standard`, `spec.compatible_agents`, `spec.has_executable_scripts`, `spec.allowed_tools`, `spec.bundled_dirs`, `spec.content_hash_sha256`, `security.trust_notes`                                          |
| `cloud_service`   | `pricing.model`, `spec.service_model`, `spec.self_hostable`, `spec.api_styles`, `spec.auth_methods`, `spec.compliance_certifications`, `spec.sla_uptime`, `spec.data_portability`                                     |
| `ai_model`        | `spec.weights_availability`, `spec.modality_in`, `spec.modality_out`, `spec.context_window_tokens`, `spec.max_output_tokens`, `spec.tool_calling`, `spec.structured_outputs`, `spec.knowledge_cutoff`                 |

**Implementation step:** Extend `packages/catalog-core/src/compare.ts` so when all compared records share the same `kind` and no explicit `dimensions` are passed, it automatically projects the shared envelope plus that kind's `spec.*` fields.

## 14.2 Benchmark evidence standard (design)

Performance claims ("10x faster", "lowest latency") are forbidden in ToolChain unless backed by reproducible, environment-pinned benchmark evidence.

### Required fields for any benchmark citation

| Field               | Required content                                                                                                                                                             |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `benchmark_id`      | Canonical reference (for example `resource:swe-bench` or external open benchmark ID)                                                                                         |
| `source_class`      | `independent_reproducible` \| `community_harness` \| `vendor_published` (vendor benchmarks are visually tagged and never compared apples-to-apples against independent runs) |
| `software_versions` | Exact pinned version of every compared resource (`{ "tech:clickhouse": "25.x", "tech:duckdb": "1.x" }`)                                                                      |
| `environment`       | CPU/GPU model, RAM, storage class, OS, concurrency level, dataset size                                                                                                       |
| `methodology_url`   | Link to reproducible harness code and dataset                                                                                                                                |
| `observed_at`       | Date the benchmark run was published or executed                                                                                                                             |
| `metrics`           | Raw measured units (`p99_ms`, `qps`, `rss_mb`) rather than opaque normalized points                                                                                          |
| `limitations`       | Explicit threats to validity (cold vs warm cache, single-node vs clustered, tuning differences)                                                                              |

**Incompatibility guard:** Never render two benchmark measurements in the same comparison row if their `environment`, `dataset`, or `methodology_url` do not match; display them separately with a mismatch warning.

## 14.3 Requirement-specific weighted decision matrices

When a team wants a structured trade-off worksheet for a specific project (never a global catalog ranking), ToolChain supports **caller-supplied** weights where every weight must carry a written project justification:

- **Input:** candidate IDs + list of `{ dimension, weight, justification }` supplied by the engineer or agent.
- **Rules:**
  - Hard constraints (`license`, `self_hostable`, `acid_support`, `read_only`) act as binary pass/fail gates before weighting.
  - Missing or `unknown` values are never silently imputed as `0` or average; they emit an `incomplete_evidence` flag on that candidate.
  - Output includes the raw factual matrix, per-dimension evidence IDs, sensitivity notes (which weight changes flip the top choice), and explicit unknowns.
