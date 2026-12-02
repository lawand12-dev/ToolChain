# Engineering stacks and reusable architecture recipes

ToolChain models reusable architecture stacks as thin, ID-referenced YAML manifests in `knowledge/collections/*.yaml` validated by `knowledge/schemas/collection.schema.json`, paired with domain problem playbooks in `knowledge/problems/*.md` and dynamic, constraint-aware project preparation in `packages/catalog-core/src/blueprint.ts`. Because manifests store canonical IDs rather than duplicated tool profiles, every version update, security advisory, or deprecation propagates automatically across all stacks.

## Implementation status

| Recipe capability                                                                                                                            | Status                        | Location                                                                                             |
| :------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :--------------------------------------------------------------------------------------------------- |
| Curated stack & workflow kit schema (`reference_stack`, `use_case`)                                                                          | Implemented and verified      | `knowledge/schemas/collection.schema.json`                                                           |
| 9 live curated reference stacks and workflow kits hydrated from canonical records                                                            | Implemented and verified      | `knowledge/collections/*.yaml`                                                                       |
| 6 operational problem playbooks with pitfalls, code patterns, and checklists                                                                 | Implemented and verified      | `knowledge/problems/*.md`                                                                            |
| Deterministic blueprint generator matching project descriptions to stacks, MCP servers, and Agent Skills                                     | Implemented and verified      | `packages/catalog-core/src/blueprint.ts`, `/prepare`, `prepare_project_blueprint`, `catalog prepare` |
| Automated stack conflict check (`detectStackConflicts`)                                                                                      | Implemented and verified      | `packages/catalog-core/src/impact.ts`, `catalog conflicts`                                           |
| Per-member pinned `version_range`, `compatibility_evidence_ids`, `validation_status`, and `unverified_assumptions[]` on collection manifests | Designed, not yet implemented | Proposed `collection.schema.json` v1.1 extension (Section 9.2)                                       |

## 9.1 Live curated stacks and problem playbooks

### Existing reference stacks and workflow kits (`knowledge/collections/`)

| Slug                                  | Type              | Coverage focus                                                                           |
| :------------------------------------ | :---------------- | :--------------------------------------------------------------------------------------- |
| `typescript-postgres-web-stack`       | `reference_stack` | Next.js + PostgreSQL + Drizzle ORM + optional Supabase + Vitest                          |
| `multi-tenant-saas-blueprint`         | `reference_stack` | Multi-tenant SaaS with Auth, Billing (Stripe), PostgreSQL RLS, CI, and MCP tooling       |
| `modern-edge-and-api-stack`           | `reference_stack` | TypeScript edge APIs (Hono / Cloudflare Workers), auth, and relational data              |
| `python-ai-agent-backend`             | `reference_stack` | Python FastAPI, AI agent orchestration, PostgreSQL persistence, evals/observability      |
| `analytics-and-search-data-stack`     | `reference_stack` | PostgreSQL OLTP paired with ClickHouse/DuckDB analytics, Meilisearch, and Valkey caching |
| `self-hosted-infra-and-observability` | `reference_stack` | Docker/Kubernetes, OpenTofu, Caddy, OpenTelemetry, Prometheus, Sentry/Infisical          |
| `local-first-developer-toolkit`       | `use_case`        | Fast local developer workflow (editors, terminals, Git/jj, Biome, Bruno, SQLite)         |
| `ci-quality-and-supply-chain-gate`    | `use_case`        | Automated testing, Playwright E2E, Biome/Ruff, Semgrep, Gitleaks, Trivy, OSV-Scanner     |
| `agent-context-and-skills-kit`        | `use_case`        | Coding agent context retrieval (Context7, Serena, Playwright MCP, GitHub MCP, Skills)    |

### Existing engineering problem playbooks (`knowledge/problems/`)

| Slug                          | Domain                 | Key operational risks addressed                                                   |
| :---------------------------- | :--------------------- | :-------------------------------------------------------------------------------- |
| `auth-session-security`       | `application-security` | Session fixation, CSRF, cookie attributes, token storage                          |
| `multi-tenant-rls`            | `data-architecture`    | Tenant data leakage, PostgreSQL Row-Level Security enforcement                    |
| `rag-hybrid-retrieval`        | `ai-engineering`       | Hybrid lexical+vector ranking, chunking boundaries, prompt-injection defense      |
| `serverless-postgres-pooling` | `data-architecture`    | `max_connections` exhaustion, transaction vs session pooling, prepared statements |
| `stripe-webhook-idempotency`  | `payments-reliability` | Duplicate webhook delivery, signature verification, out-of-order events           |
| `zero-downtime-migrations`    | `database-operations`  | Expand-and-contract DDL patterns, table lock avoidance                            |

## 9.2 Recipe structure and v1.1 schema evolution

Each `collection.schema.json` v1.0.0 manifest already captures `slug`, `title`, `collection_type`, `summary`, `problem_statement`, `architecture_notes`, `setup_order[]`, `tradeoffs[]`, `maintained_by`, `last_reviewed_at`, and `members[{ id, role }]`.

To fulfill full Engineering Intelligence recipe validation without duplicating canonical resource fields, extend `collection.schema.json` (v1.1 additive optional fields):

| Section                   | Existing v1.0.0 fields                                                            | Additive v1.1 fields                                                                                                     |
| :------------------------ | :-------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **Identity & scope**      | `slug`, `title`, `collection_type`, `summary`, `problem_statement`                | `target_domains[]`, `requirements[]`, `assumptions[]`, `constraints[]`, `not_suited_for[]`                               |
| **Architecture**          | `architecture_notes`                                                              | `trust_boundaries[]`, `data_flow_summary`, `deployment_models[]`                                                         |
| **Technology selections** | `members[{ id, role }]`                                                           | Per member: `version_constraint`, `why_selected`, `alternative_ids[]`, `compatibility_evidence_ids[]`                    |
| **Implementation & ops**  | `setup_order[]`, `tradeoffs[]`                                                    | `related_playbook_slugs[]`, `cost_drivers[]`, `operational_burden`, `known_limitations[]`                                |
| **AI agent support**      | Cross-referenced via `agent-context-and-skills-kit` and `prepareProjectBlueprint` | `recommended_mcp_ids[]`, `recommended_skill_ids[]`, `agent_permission_notes`                                             |
| **Validation status**     | `last_reviewed_at`                                                                | `validation_state` (`documented_only` \| `compatibility_verified` \| `reference_app_tested`), `unverified_assumptions[]` |

## 9.3 Recipe validation discipline

ToolChain prohibits marking a recipe as validated merely because each component is popular on its own. Every recipe undergoes three deterministic checks plus human review:

1. **Referential integrity (implemented in `scripts/validate-references.ts`):** every `members[].id` must resolve to an active canonical record in `generated/catalog.json`.
2. **Conflict and compatibility audit (implemented in `packages/catalog-core/src/impact.ts`):** run `detectStackConflicts(records, memberIds)` to detect `incompatible_with` edges, missing `requires` dependencies, deprecated/EOL members, unintentional duplicate subcategories, and copyleft license review flags.
3. **Version-range and integration verification (process + v1.1 schema):** confirm that every adjacent pair in the recipe has either a verified compatibility edge covering the pinned version range or an explicit entry in `unverified_assumptions[]`.
4. **Change propagation (implemented in `analyzeChangeImpact`):** when any member undergoes a major release, deprecation, or security advisory, every collection referencing it (directly or within 2 compatibility hops) is flagged automatically for re-validation.

A recipe is explicitly presented as an evidence-backed starting point with open trade-offs, never an inflexible universal stack.
