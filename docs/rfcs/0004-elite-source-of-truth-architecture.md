# RFC 0004: Elite 8-Layer Source-of-Truth Architecture (OSS & Closed-Source Parity)

Date: 2026-12-18
Status: accepted
Authors: @lawand12-dev
Reviewers: @lawand12-dev

## Summary

Upgrade ToolChain's data architecture, Elite completeness classifier, taxonomy governance, and MCP serving model to an **8-layer, 32-dimension canonical record blueprint** with **strict parity between Open-Source (OSS) and Closed-Source/Commercial SaaS tools**, backed by volatility-tiered freshness, persona-sliced MCP views, and founder/principal-engineer decision intelligence.

## Motivation

Today, AI coding agents and startup founders make expensive technology-selection mistakes because:

1. **1-minute AI web searches read marketing pages and SEO blogs**, missing pricing cliffs, SSO taxes, lock-in traps, SOC 2 scope mismatches, license changes, and version incompatibilities.
2. **Closed-source and commercial SaaS tools are structurally blocked from ToolChain's `elite` tier.** `packages/catalog-core/src/perfect.ts` currently enforces six OSS-only checks (`links.repository`, `security.openssf_scorecard`, `manifest_file`, `profile.languages`, `versions.tracked_majors` on unversioned SaaS, and `license.spdx` without a proprietary path), locking out tools founders depend on (Stripe, Linear, Clerk, Vercel, AWS, OpenAI, Anthropic, etc.).
3. **Flat completeness gates risk maintenance collapse and LLM context bloat** if 32 dimensions are forced manually onto all 3,226+ records or dumped monolithically into every MCP tool response.

Grounded in saved research:

- [`docs/research/elite-8-layer-model-2026-12-18.md`](../research/elite-8-layer-model-2026-12-18.md)
- [`docs/research/elite-architecture-validation-2026-12-18.md`](../research/elite-architecture-validation-2026-12-18.md)
- [`docs/research/taxonomy-and-relationship-graph-2026-12-18.md`](../research/taxonomy-and-relationship-graph-2026-12-18.md)
- [`docs/research/data-layer-frameworks-2026-12-17.md`](../research/data-layer-frameworks-2026-12-17.md)
- [`docs/plans/archive/principal-decision-intelligence.md`](../plans/archive/principal-decision-intelligence.md)

## Goals

- Enable both **Open-Source** and **Closed-Source/SaaS** tools to reach `elite` with equally rigorous, asset-appropriate primary evidence.
- Cover every major decision surface for **startup founders (CEO/CTO)**, **principal engineers**, **enterprise technical due diligence**, and **AI coding agents** inside one canonical record.
- Prevent catalog rot, metric gaming, N^2 relationship sprawl, and MCP token bloat through explicit operational guardrails.
- Remain **100% backward-compatible** with existing v2.0/v2.1 records during incremental rollout.

## Non-goals

- Requiring all 32 dimensions on every one of the 3,226+ catalog records (tiered completeness applies).
- Replacing SQLite with a standalone graph database (indexed SQLite edge tables + recursive CTEs are sufficient up to 50,000+ records).
- Publishing npm packages or registering in external registries before product reliability gates pass.
- Expanding the top-level taxonomy beyond 12 categories.

## Proposal

### 1. Canonical 8-Layer, 32-Dimension Record Blueprint

Every canonical record is organized into 8 layers (32 dimensions total). Deep security/compliance checklists (CSA CAIQ v4.1, OpenSSF Scorecard, OWASP ASVS, SLSA, CycloneDX/SPDX) attach as optional modules inside Layer 4.

1. **Identity & Scope (4 dims):** canonical `id`/aliases/edition; taxonomy & runtime/ecosystem targets; OSS delivery coordinates (`repository`, `purl`, `manifest_file`, `languages[]`) OR Closed-Source coordinates (deployment model, regions, product scope); authoritative links (`official_site`, `documentation`, `pricing`, `changelog`, plus `repository` or `status_page`/`trust_center`).
2. **Economics & Access Gates (4 dims):** pricing model, billing unit & dated `tiers[]`; scale cost warnings, overages & `pricing_traps[]`; enterprise access gates (`sso_tax`, SAML/SCIM plan gating, auto-renewal & price-cap caveats) + **3-stage TCO cost checkpoints** (MVP / Startup / Enterprise); license obligations (`license.spdx` or `"Proprietary"` + ToS) & `rug_pull_risk` / `license_history`.
3. **Technical Fit, Capabilities & Portability (5 dims):** `capabilities[]` with deep official feature doc URLs & `can_replace[]` consolidation hints; typed `relationships[]` graph; APIs/SDKs & versioning/deprecation policy; engineering fit (`use_when`, `avoid_when`, `tradeoffs`, 10x `scale_ceiling`, runtime compatibility constraints); lock-in, bulk data export portability, **1-way vs 2-way door reversibility**, plus **`validation_spike`** (30-min pre-commit test) & **`escape_hatch`** wrapper pattern on `one_way` doors.
4. **Security, Privacy & Compliance (5 dims):** execution model, permissions, tenant isolation, encryption/BYOK, and **MCP blast-radius profile** (read-only vs write, local shell/fs access, auth model); advisories (OSV/GHSA/CVE) or pen-test summary; supply-chain/assurance evidence (OSS: OpenSSF Scorecard + date / SLSA / SBOM; Closed-source: Trust Center, SOC 2 Type II **with product scope + period end date**, ISO 27001 + SoA, CSA CAIQ v4.1/STAR); privacy/residency/AI data terms (DPA, public subprocessor list, `data_residency[]`, `zero_data_retention`, `ai_training_opt_out`); **claim authority typing** (`observed` | `vendor_asserted` | `audited` | `contractual`).
5. **Reliability & Day-2 Operations (4 dims):** deployment footprint & local-dev friction; availability, official status page history & SLA/exclusions; backup/DR (RPO/RTO) & 3am operational burden; support tiers, maintenance cadence & lifecycle/EOL policy.
6. **Vendor, Governance & Continuity (3 dims):** legal identity, backing & ownership disclosures; `maintainer_bus_factor`, governance model & roadmap credibility; continuity, termination/deletion clauses (or OSS forkability), and **structured `decision_events[]`** (`pricing_change`, `license_change`, `acquisition`, `major_feature`, `deprecation`, `security_breach`).
7. **Stage Fit & Complexity (3 dims):** `team_sizes[]` & `target_roles[]`; learning curve, `admin_overhead`, PoC friction & **`talent_pool_liquidity`** (`mainstream` | `growing` | `niche` | `scarce`); `not_for` dealbreakers, premature-scaling warnings, and **`geo_availability` / `restricted_regions[]`** for non-US/EU founders.
8. **AI-Agent Operability, Evidence & Decision Record (4 dims):** `agent_access` (official/community MCP, CLI, OpenAPI, `llms.txt`, auth, rate limits); `ai_coding_fit` (`api_stability`, `type_feedback_loop`, `docs_for_agents`, `llm_hallucination_traps[]`); per-claim evidence provenance (>=3 verified Tier 1/2 sources, live HTTP 200, `observed_at`, version/plan scope); freshness, conflict preservation (`disputed`), explicit distinction between `unknown` / `not_applicable` / `absent`, and **quarantined `known_regrets[]`** (strictly labeled Tier 3/4 reproducible postmortems/issues, never mixed with Tier 1 facts).

### 2. Fixing Closed-Source Elite Parity in `packages/catalog-core/src/perfect.ts`

Introduce explicit `delivery_model` classification (`open_source` | `source_available` | `closed_source_saas` | `managed_api` | `proprietary_binary`) so `classifyRecord` applies strict, asset-appropriate Elite gates:

| OSS Gate (Current Blocker)                              | Closed-Source / SaaS Elite Equivalent                                                                                                                                                         |
| :------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `links.repository` (`perfect.ts:208`)                   | `not_applicable` when closed-source; require `links.official_site`, `links.documentation`, `links.pricing`, and (`links.status_page` or `links.trust_center` or explicit `unknowns[]`).       |
| `security.openssf_scorecard != null` (`perfect.ts:158`) | `not_applicable` when closed-source; require `trust_center` / security policy URL + verified compliance/assurance posture (SOC 2 scope+date, ISO 27001, CAIQ/STAR, or explicit `unknowns[]`). |
| `manifest_file` (`perfect.ts:60`)                       | `not_applicable` for hosted SaaS/APIs; require `agent_access.api_style` + `external_ids` or `sdk_languages[]`.                                                                                |
| `profile.languages` (`perfect.ts:57`)                   | `not_applicable` when backend language is undisclosed; require `target_ecosystems[]` + `sdk_languages[]`.                                                                                     |
| `versions.tracked_majors` (`perfect.ts:214`)            | `not_applicable` when `versions.scheme === "unversioned"`; require `links.changelog` or documented API versioning/deprecation policy.                                                         |
| `license.spdx` (`perfect.ts:188`)                       | Allow `"Proprietary"` paired with official Terms of Service URL.                                                                                                                              |

### 3. Taxonomy & Relationship Graph Governance

- **Taxonomy:** Lock top-level categories at **12** (`knowledge/taxonomy/categories.yaml`, depth 2). Keep subcategories in the **5–12 per category** target with a **>=10 tools** governance floor before adding a new subcategory. Audit `application-engineering` (19) and `data-systems` (14) for overlap.
- **Single-Tree + Capability Facets:** Every tool has one canonical record and one primary placement. Multi-purpose platforms (Postgres, Cloudflare, Supabase) declare secondary capabilities via `capabilities[]` + controlled facets. Split child modules only when they have independent identity, pricing, or lifecycle.
- **Relationship Graph (SQLite Indexed Edges):**
  - Store directed edges (`requires`, `supersedes`, `migrates_from`, `incompatible_with`, `belongs_to_ecosystem`, `controlled_by_mcp`, `automated_by_cli`, `documented_by_skill`) once; infer reverse lookups (`required_by`, `superseded_by`, `has_ecosystem_member`, `controls`) at query time via SQLite indexes on `(source_id, relation)` and `(target_id, relation)`.
  - Prevent N^2 `alternative_to` explosion: generate candidate alternatives at query time from shared `(subcategory + capabilities[] + target_ecosystems)` and persist curated `alternative_to` edges only for high-value head-to-head comparisons with bidirectional switch conditions.

### 4. Operational Guardrails, MCP Slices & Neutrality

1. **Tiered Completeness:** Keep all 3,226+ records at clean Core/Strict; focus full 8-layer / 32-dimension Elite coverage on high-impact tools ranked by collections, playbooks, evals, and user demand.
2. **Volatility-Tiered Refresh:**
   - _High volatility (automated):_ versions, deps, advisories, EOL via `deps.dev` v3, `endoflife.date` v1 (HTTP 304), OSV/GHSA.
   - _High volatility (scheduled primary-page check):_ SaaS `/pricing`, SSO gates, Trust Centers via Context.dev change monitors with `observed_at`.
   - _Low–medium volatility (event-triggered human review):_ architecture fit, lock-in, stage fit — refreshed on major releases, acquisitions, or license changes.
3. **MCP Progressive Disclosure & Auto-ADR:**
   - Add `view: "compact" | "founder" | "principal_engineer" | "coding_agent" | "security_dd" | "full"` to `get_resource` and `compare_resources` (cutting token usage 60–75% on targeted queries).
   - Add a **Decision Receipt (ADR)** formatter outputting a ready-to-commit Markdown ADR with cited Tier 1/2 evidence, 3-stage cost checkpoints, 1-way/2-way reversibility, validation spike, and explicit `unknowns[]`.
   - Wire repo-aware **"You Already Own This"** consolidation checks into `select_stack`, `compare_resources`, and `audit`.
4. **Neutrality & Correction Governance:** Every negative claim (`pricing_traps[]`, `avoid_when[]`, `known_regrets[]`) requires a verifiable source or reproducible issue with date/version scope. Vendors may submit evidence-backed updates to mark resolved traps (`resolved_at` + proof), but ToolChain never accepts paid placement to suppress verified traps.

### 5. Six Critical Blind Spots Addressed

Before implementation, six high-impact failure modes were audited and built directly into this architecture:

1. **Runtime & Stack Conflict Constraints (Layer 3):** Tools rarely fail in isolation — they fail in combination (e.g., ORMs on edge workers, serverless Postgres connection pooling under Lambda cold spikes). Track explicit runtime compatibility constraints alongside pairwise `incompatible_with` edges.
2. **Geo & Regional Availability (Layer 7):** Non-US/EU founders frequently hit country blocks on payments, banking, SMS, and regional AI APIs (e.g., Stripe, Mercury, Twilio). Capture verified `geo_availability` and `restricted_regions[]` to prevent wasted integrations.
3. **Talent-Pool Liquidity (Layer 7):** Choosing a niche language or framework creates hiring and onboarding risk, not just technical risk. Record `talent_pool_liquidity` (`mainstream` | `growing` | `niche` | `scarce`) backed by ecosystem/market evidence (or `unknown`).
4. **MCP Security Blast-Radius Profile (Layer 4):** For `agent-ecosystem` and MCP server records, explicitly declare read-only vs destructive write capabilities, local filesystem/shell access, and auth model (`OAuth` vs raw API key) to protect agent safety boundaries.
5. **Zero-Regression Migration Contract:** All v2.2 fields are strictly additive so existing 3,226 v2.0/v2.1 records remain valid. Preserve `elite_v20` and `elite_v21` counters in `report:perfect` throughout rollout.
6. **Neutrality & Correction Governance:** Every negative claim (`pricing_traps[]`, `avoid_when[]`, `known_regrets[]`) must cite verifiable primary evidence or a reproducible issue with version/date scope. Vendors can submit evidence-backed PRs to record `resolved_at` when a trap is fixed, and ToolChain never accepts paid placement to suppress verified traps.

## Alternatives considered

| Alternative                                    | Pros                  | Cons                                                           | Why not                                                                |
| :--------------------------------------------- | :-------------------- | :------------------------------------------------------------- | :--------------------------------------------------------------------- |
| Keep OSS-only Elite gates                      | Simpler classifier    | Excludes Stripe, Linear, AWS, OpenAI, Clerk, Vercel from Elite | Breaks source-of-truth goal for real startups                          |
| Require all 32 dimensions on all 3,226 records | Uniform completeness  | Maintenance collapse, stale data, guessed filler               | Violates evidence-first trust rules                                    |
| Adopt a dedicated graph DB (Neo4j)             | Native graph queries  | Extra infra, breaks local-first offline SQLite CLI/MCP         | SQLite indexed edge tables + recursive CTEs are sub-ms at 50K records  |
| Multi-category duplication for platforms       | Easy browse discovery | Identity drift, duplicate search results, conflicting facts    | Single tree + capability facets solves multi-purpose discovery cleanly |

## Impact

- **Users / agents:** Founders get real TCO cliffs, lock-in escape hatches, geo limits, and auto-ADRs; AI agents get compact persona slices, hallucination traps, and explicit `unknown` vs `not_applicable` states.
- **Data / schema:** Additive v2.2 fields; zero breaking changes for v2.0/v2.1 records. Legacy `elite_v20` and `elite_v21` counters preserved during migration.
- **MCP / CLI / Web:** New `view` parameter on read/compare tools, repo-aware consolidation hints, ADR receipt generator, and updated `report:perfect` breakdown by delivery track (OSS vs Closed-Source).
- **Operations / security:** Volatility-tiered refresh lowers manual maintenance; MCP blast-radius profile and quarantined Tier 3/4 field notes protect trust boundaries.

## Rollout plan

- **Phase 1 — Classifier Parity & MCP Views (Zero schema break):**
  - Update `packages/catalog-core/src/perfect.ts` + tests to support OSS and Closed-Source/SaaS Elite tracks (fixing all 6 blockers).
  - Add `view` persona slices (`founder`, `principal_engineer`, `coding_agent`, `security_dd`) and `reversibility` / `validation_spike` / `escape_hatch` surfacing to MCP tools.
  - Update `docs/system/operations/source-trust-and-data-rules.md` to reflect the 8-layer parity rules.
- **Phase 2 — Schema v2.2 Additive Fields & Top-100 Backfill:**
  - Add optional `capabilities[]` (`can_replace[]`), `decision_events[]`, `cost_checkpoints`, `authority_type`, `talent_pool_liquidity`, `geo_availability`, `mcp_blast_radius`, and quarantined `known_regrets[]` to `knowledge/schemas/resource.base.schema.json`.
  - Seed top 50–100 high-impact OSS + Closed-Source platforms to full 8-layer Elite.
- **Phase 3 — Intelligence & Automation:**
  - Ship repo-aware "You Already Own This" consolidation in `select_stack` / `audit`, Auto-ADR Decision Receipt output, and volatility-tiered automated refresh (`deps.dev`, `endoflife.date`, Context.dev monitors).
  - Audit `application-engineering` (19) and `data-systems` (14) subcategories against the 5–12 / >=10-tool governance rule.

## Open questions

- Should `delivery_model` be an explicit frontmatter field on every v2.2 record, or derived deterministically from `license.spdx` + `lock_in.self_hostable` + `links.repository` with an optional override?
- What is the exact target size of the initial "Top N Elite" flagship cohort (e.g., top 100 or top 250 by `priority_score`)?

## Decision / outcome

- Status: **Accepted & Implemented (Core Engine, Schema v2.2, MCP Views, CLI Multipliers & Rules)** — data-layer Elite backfill in `knowledge/resources/` is intentionally deferred until explicitly scheduled.
- Schema & trust rules: `knowledge/schemas/resource.base.schema.json`, `packages/catalog-schema/src/types.ts`, `validate.ts`, `source-trust.ts`, `docs/system/operations/source-trust-and-data-rules.md`.
- Classifier parity: `packages/catalog-core/src/perfect.ts`, `scripts/report-perfect.ts`.
- MCP persona views & ADR receipt: `packages/catalog-core/src/views.ts`, `adopt.ts`, `decision-intel.ts`, `apps/mcp-server/src/{tools,register,rest}.ts`.
- Product multipliers: `packages/catalog-core/src/{policy,founder-audit,dispute}.ts`, `apps/catalog-cli/src/{policy-loader,founder-commands}.ts`.
