# Engineering decision intelligence

ToolChain models engineering suitability as explicit, evidence-backed decision conditions (`fit.use_when`, `fit.avoid_when`, `fit.tradeoffs`), deterministic constraint filtering (`passesConstraints` in `packages/catalog-core/src/blueprint-layers.ts`), non-winner side-by-side comparison (`compareResources`), engineering problem playbooks (`knowledge/problems/`), and local architecture decision records (`catalog choose` / `/choices`). It never assigns universal quality scores or popularity-driven winners.

## Implementation status

| Capability                                                                                                                        | Status                        | Location                                                                        |
| :-------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :------------------------------------------------------------------------------ |
| Evidence-linked `fit.{use_when, avoid_when, tradeoffs}` on all 107 records                                                        | Implemented and verified      | `knowledge/schemas/resource.base.schema.json`                                   |
| Deterministic constraint filtering (`open-source-only`, `permissive-license`, `self-hosted`, `read-only-mcp`)                     | Implemented and verified      | `packages/catalog-core/src/blueprint-layers.ts`                                 |
| Side-by-side non-winner comparison (2-5 candidates)                                                                               | Implemented and verified      | `packages/catalog-core/src/compare.ts`, `compare_resources`, `/compare`         |
| Engineering problem playbooks (pitfalls, patterns, checklists)                                                                    | Implemented and verified      | `knowledge/problems/*.md` (6 playbooks)                                         |
| Local ADR choice tracking with evidence-drift alerts                                                                              | Implemented and verified      | `apps/catalog-cli/src/choices.ts`, `apps/catalog-web/src/pages/ChoicesPage.tsx` |
| Structured scenario decision profiles (`knowledge/decisions/*.yaml`) with explicit rejection rationales and invalidation triggers | Designed, not yet implemented | Section 6.1 below                                                               |

## 6.1 Decision profiles for core engineering scenarios

A decision profile translates project requirements and hard constraints into traceable technology trade-offs. Rather than returning a bare list of popular tools, every profile records requirements, evaluation criteria, candidates, evidence, trade-offs, conditional recommendation, reasons for rejecting alternatives, and invalidation triggers.

### Scenario catalog mapped to ToolChain's live records

| Decision scenario                       | Live ToolChain candidates (`knowledge/resources/`)                                                                                           | Primary evaluation criteria                                                                    | Existing ToolChain coverage                                                                                  |
| :-------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| Relational / operational database       | `tech:postgresql`, `tech:sqlite`, `tech:supabase`, `tech:clickhouse`, `tech:duckdb`                                                          | ACID guarantees, concurrency model, embedded vs server ops, extension ecosystem, pooling       | Covered by records + `serverless-postgres-pooling`, `multi-tenant-rls`, `zero-downtime-migrations` playbooks |
| Backend framework (TypeScript / Python) | `tech:hono`, `tech:fastapi`, `tech:nextjs`, `tech:trpc`                                                                                      | Runtime target (Node, Bun, Edge, Python), type safety, OpenAPI/RPC ergonomics, streaming       | Covered by records + `modern-edge-and-api-stack`, `python-ai-agent-backend`                                  |
| Frontend & full-stack framework         | `tech:nextjs`, `tech:astro`, `tech:react`, `tech:vue`, `tech:react-router`, `tech:tanstack-router`                                           | SSR/RSC vs static islands vs SPA, bundle weight, routing model, deployment portability         | Covered by records + version snapshots (`nextjs/14,15`, `react-router/6,7`)                                  |
| ORM & data access                       | `tech:drizzle-orm`, `tech:prisma`                                                                                                            | SQL transparency, cold-start/binary footprint, migration workflow, edge runtime support        | Covered by records + `typescript-postgres-web-stack`                                                         |
| Authentication & identity               | `tech:better-auth`, `tech:clerk`, `tech:supabase`                                                                                            | Self-hosted data ownership vs managed SaaS speed, multi-tenant orgs, session security, lock-in | Covered by records + `auth-session-security` playbook                                                        |
| AI model provider & inference           | `tech:anthropic-api`, `tech:openai-api`, `tech:gemini-api`, `tech:deepseek`, `tech:qwen`, `tech:vllm`, `tech:ollama`                         | Data residency, latency, tool-calling reliability, open-weight self-hosting vs hosted API      | Covered by records (`ai-ml/*`)                                                                               |
| Agent orchestration & workflows         | `tech:langgraph`, `tech:pydantic-ai`, `tech:temporal`, `tech:vercel-ai-sdk`                                                                  | Durable execution guarantees, language ecosystem, deterministic state machines, observability  | Covered by records + `python-ai-agent-backend`                                                               |
| Cache & key-value store                 | `tech:valkey`, `tech:redis`                                                                                                                  | License (BSD-3-Clause vs dual/source-available history), wire compatibility, ops               | Covered by records (`data-systems/caching-kv`)                                                               |
| Vector & full-text search               | `tech:qdrant`, `tech:meilisearch`, `tech:postgresql` (with pgvector)                                                                         | Hybrid lexical+vector filtering, operational footprint (dedicated engine vs single Postgres)   | Covered by records + `rag-hybrid-retrieval` playbook                                                         |
| Observability & telemetry               | `tech:opentelemetry`, `tech:prometheus`, `tech:sentry`, `tech:posthog`, `tech:langfuse`                                                      | Vendor neutrality, traces/metrics/logs vs error tracking vs LLM tracing, self-hosting          | Covered by records + `self-hosted-infra-and-observability`                                                   |
| Secrets & deployment infra              | `tech:infisical`, `tech:hashicorp-vault`, `tech:docker`, `tech:kubernetes`, `tech:opentofu`, `tech:cloudflare-workers`, `tech:cloudflare-r2` | Operational complexity, team size, compliance, lock-in vs managed edge                         | Covered by records (`infrastructure-ops/*`)                                                                  |

### Representative decision profile: multi-tenant B2B SaaS primary database

- **Requirement:** Strict multi-tenant isolation, relational joins, ACID billing consistency, TypeScript ORM support, permissive open-source license, self-hostable or managed cloud portability.
- **Hard constraints:** `open-source-only`, `acid-transactions`, `relational`.
- **Candidates evaluated:** `tech:postgresql` (v19.x, PostgreSQL license), `tech:sqlite` (public domain / blessing), `tech:clickhouse` (Apache-2.0).
- **Conditional recommendation:** `tech:postgresql` paired with `tech:drizzle-orm` (or `tech:prisma`) and a transaction pooler (see `knowledge/problems/serverless-postgres-pooling.md` and `knowledge/problems/multi-tenant-rls.md`).
- **Why alternatives were rejected for this requirement:**
  - `tech:sqlite`: excels at single-node embedded local-first workloads, but lacks built-in Row-Level Security policies and multi-writer network clustering needed for horizontally scaled multi-tenant SaaS backends.
  - `tech:clickhouse`: engineered for high-throughput columnar OLAP analytics, not high-concurrency row-level OLTP mutations and foreign-key constraints.
- **Conditions that would invalidate this recommendation:**
  - Product shifts to single-user local-first desktop/CLI storage -> `tech:sqlite` becomes preferable.
  - Primary workload becomes petabyte-scale append-only event analytics -> pair `tech:postgresql` (OLTP) with `tech:clickhouse` (OLAP).
  - License or managed-hosting policy changes on an adjunct BaaS layer -> re-evaluate self-hosted Postgres vs managed alternatives.

## 6.2 Separating suitability from popularity

ToolChain enforces strict separation across eight orthogonal dimensions so GitHub stars, download counts, or vendor marketing never masquerade as engineering fit:

1. **Popularity** (external attention signals, never used as a ranking weight in `packages/catalog-core/src/rank.ts`).
2. **Technical maturity** (`software_status.state`, `versions.tracked_majors` stability).
3. **Maintenance health** (release cadence, EOL horizon, security response posture).
4. **Security posture** (`security.execution_model`, `permissions_required`, OSV advisories, OpenSSF Scorecard).
5. **Performance characteristics** (only when backed by reproducible, version-pinned benchmarks).
6. **Compatibility** (typed, version-scoped `relationships[]` with primary-source evidence).
7. **Operational suitability** (self-hostable, daemon vs embedded, connection pooling, backup/PITR).
8. **Project fit** (`fit.use_when`, `fit.avoid_when`, `fit.tradeoffs` matched against the caller's stated constraints).

## 6.3 Proposed decision-profile schema (`knowledge/decisions/`)

For milestone expansion, store reusable scenario decision profiles as thin YAML files in `knowledge/decisions/<slug>.yaml` referencing canonical resource IDs (zero duplicated resource descriptions), validated by `knowledge/schemas/decision-profile.schema.json` with fields: `slug`, `scenario`, `requirements[]`, `constraints[]`, `evaluation_criteria[]`, `candidates[{ id, fit_summary, tradeoffs[], rejected_when[] }]`, `invalidation_triggers[]`, `evidence_urls[]`, and `last_reviewed_at`.
