# Elite 8-Layer, 32-Dimension Source-of-Truth Model (OSS & Closed-Source Parity)

Date: 2026-12-18
Scope: Research note only. No schema, classifier, or catalog data changed.
Method: Context.dev `web-answers` (`mode: "ultra"`, request ID `b856e83e-7ac6-4b65-87e3-7ceb7d7f43fd`) plus compact `web-search` calls (`540d7b20-7f96-45b4-a4dd-bcbfcbe8cc4b`, `6dfb3a74-cf23-4361-a54e-8d84b4626ce4`).
Extends: `docs/research/data-layer-frameworks-2026-12-17.md` (30 dimensions / 6 groups) and `docs/plans/archive/principal-decision-intelligence.md`.

## Verdict

A single canonical ToolChain record serving startup founders (CEO/CTO), principal engineers, enterprise technical due diligence, and AI coding agents should use **8 canonical layers containing 32 structured dimensions**.

Each layer defines **universal core dimensions** plus **parallel Open-Source (OSS) and Closed-Source/SaaS parity signals**. Deep framework checklists (CSA CAIQ v4.1, OpenSSF Scorecard, OWASP ASVS, SLSA, CycloneDX/SPDX) attach as conditional assessment modules inside Layer 4 rather than inflating the top-level layer count.

## Why 8 Layers / 32 Dimensions

Existing industry frameworks each cover only part of the decision surface:

| Framework                                                                                                                                                                     | Layers / Scope                                | Gap for ToolChain                                                                        |
| :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------- | :--------------------------------------------------------------------------------------- |
| [Backstage System Model](https://backstage.io/docs/features/software-catalog/system-model/)                                                                                   | 3 core entities (Components, APIs, Resources) | Great entity/graph model; no commercial, founder, or AI-agent grounding                  |
| [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar/faq)                                                                                                       | 4 adoption rings                              | Communicates adoption posture, not procurement or implementation truth                   |
| [AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html)                                                                           | 6 pillars                                     | Workload checklist, not a per-tool canonical record schema                               |
| [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html)                                                                                                                 | 9 product-quality characteristics             | Software quality model; omits startup economics, pricing traps, and AI-agent operability |
| [CSA CCM & CAIQ v4.1](https://cloudsecurityalliance.org/artifacts/cloud-controls-matrix-v4-1)                                                                                 | 207 controls across 17 security domains       | Cloud security due diligence module only                                                 |
| [Gartner Vendor Insight](https://www.gartner.com/en/research/methodologies/vendor-insight) / [Forrester Tech Tide](https://www.forrester.com/policies/tech-tide-methodology/) | Proprietary analyst methodologies             | Market-level guidance, not open verifiable per-tool records                              |

**8 layers (32 dimensions)** unify technical, commercial, operational, compliance, and AI-agent truth without forcing closed-source tools through OSS-only gates.

---

## Complete 8-Layer, 32-Dimension Map

| Layer     | Name                                             | Dimensions | Primary Audience                              | Core Mistake Prevented                                                            |
| :-------- | :----------------------------------------------- | :--------: | :-------------------------------------------- | :-------------------------------------------------------------------------------- |
| **1**     | Identity & Scope                                 |     4      | All                                           | Confusing tools, editions, or managed vs self-hosted offerings                    |
| **2**     | Economics & Access Gates                         |     4      | Founders (CEO/CTO), Engineers, AI Agents      | Pricing cliffs, 300% SSO tax, surprise renewal hikes, relicense shocks            |
| **3**     | Technical Fit, Capabilities & Portability        |     5      | Principal Engineers, Enterprise DD, AI Agents | Demo-driven lock-in, duplicate tools, ~$315K average migration regret             |
| **4**     | Security, Privacy & Compliance                   |     5      | Engineers, Enterprise DD, AI Agents           | Late enterprise deal blockers, SOC 2 scope mismatches, false trust in scan scores |
| **5**     | Reliability & Day-2 Operations                   |     4      | Founders, Principal Engineers, Enterprise DD  | Adopting unsupported tools or assuming an unpromised SLA                          |
| **6**     | Vendor, Governance & Continuity                  |     3      | Founders (CEO/CTO), Enterprise DD             | Bus-factor failure, acquisition sunset, or license-change shock                   |
| **7**     | Stage Fit & Complexity                           |     3      | Founders (CEO/CTO), Principal Engineers       | Premature scaling and enterprise complexity on small teams                        |
| **8**     | AI-Agent Operability, Evidence & Decision Record |     4      | All (especially AI Coding Agents)             | 1-minute shallow search hallucinations and ungrounded claims                      |
| **Total** | **8 Canonical Layers**                           |   **32**   | —                                             | —                                                                                 |

### Detailed Dimension Breakdown (1–32)

#### Layer 1 — Identity & Scope (4 dimensions)

1. **Canonical identity, aliases & product/edition scope** — stable `id`, `aliases`, legal vendor, product vs edition distinction.
2. **Taxonomy & ecosystem/runtime targets** — `primary_category`, `subcategory`, `target_ecosystems[]`, `runtime_targets[]`.
3. **Delivery coordinates** — _OSS:_ `repository`, package `purl`, `manifest_file`, `languages[]`. _Closed-source:_ deployment model (SaaS/VPC/BYOC), supported regions, official product scope.
4. **Authoritative links** — `official_site`, `documentation`, `pricing`, `changelog`, plus _OSS:_ `repository` / _Closed-source:_ `status_page`, `trust_center`.

#### Layer 2 — Economics & Access Gates (4 dimensions)

5. **Pricing model, billing unit & concrete tiers** — `pricing.model`, `billing_metric`, dated `tiers[]` with free-tier caps and included quotas.
6. **Scale cost warnings, overages & pricing traps** — `scale_cost_warning`, `pricing_traps[]` (`egress_cliff`, `seat_tier_cliff`, `ai_addon_upsell`, `per_seat_viewer_tax`).
7. **Enterprise access gates & contract caveats** — explicit SAML SSO / SCIM / RBAC plan gating (`sso_tax`), auto-renewal notice windows, annual price-increase caps.
8. **License obligations & relicense risk** — _OSS:_ `license.spdx`, `commercial_ok`, `copyleft`, `license_history` / `rug_pull_risk` (e.g., HashiCorp MPL-to-BSL, Elastic). _Closed-source:_ `"Proprietary"` + Terms of Service URL.

#### Layer 3 — Technical Fit, Capabilities & Portability (5 dimensions)

9. **Feature capability ledger** — `capabilities[]` with deep official feature doc URLs, `launched_at`, and `can_replace[]` for stack consolidation ("you already own this").
10. **Typed relationship graph** — >=3 `relationships[]` edges (`requires`, `incompatible_with`, `works_with`, `migrates_from`, symmetric `alternative_to` with bidirectional switch rules).
11. **APIs, SDKs & interface lifecycle** — `api_style`, `sdk_languages[]`, webhooks/events, API versioning and deprecation policy.
12. **Engineering fit, gotchas & scale ceiling** — evidence-backed `use_when[]`, `avoid_when[]`, `tradeoffs[]`, concrete `spec`, and 10x production failure cliffs.
13. **Lock-in, data export & reversibility** — 1-way vs 2-way door classification, `lock_in.level`, bulk data export formats (JSON/CSV/Parquet), exit assistance, and _OSS:_ forkability.

#### Layer 4 — Security, Privacy & Compliance (5 dimensions)

14. **Execution model & permissions** — `execution_model`, `permissions_required[]`, tenant isolation (multi-tenant vs single-tenant), encryption (in-transit, at-rest, BYOK).
15. **Vulnerability & disclosure posture** — _OSS:_ OSV/GHSA/CVE `advisories[]`, `max_cvss`, security policy. _Closed-source:_ penetration test summary (date, independent tester, scope), vulnerability disclosure program.
16. **Supply-chain & assurance evidence** — _OSS:_ OpenSSF Scorecard + date (with false-negative caveat), SLSA/SBOM. _Closed-source:_ Trust Center URL, SOC 2 Type II (**with product scope and period end date**), ISO 27001 (**with ISMS scope + Statement of Applicability**), CSA CAIQ v4.1 / STAR level.
17. **Privacy, residency & AI data terms** — DPA availability, public subprocessor list with change-notification policy, `data_residency[]`, retention/deletion commitments, `zero_data_retention`, `ai_training_opt_out`.
18. **Evidence authority classification** — explicit labeling of claims as `observed`, `vendor_asserted`, `audited`, or `contractual`.

#### Layer 5 — Reliability & Day-2 Operations (4 dimensions)

19. **Deployment & hosting footprint** — `self_hostable`, managed cloud, local dev friction, cold-start/runtime footprint.
20. **Availability, SLA & incident history** — _Closed-source:_ official status page history, documented SLA + exclusions, service credits. _OSS:_ release stability and regression history.
21. **Backup, DR & Day-2 ops burden** — backup/restore story, RPO/RTO expectations, 3am on-call/pager maintenance burden.
22. **Support tiers & lifecycle/EOL policy** — `software_status`, `replaced_by`, support plans, _OSS:_ `latest_stable`, `recommended_version`, `minimum_supported`, `lts`, `tracked_majors[]`, `version_delta` / _Closed-source:_ deprecation and EOL notice policy.

#### Layer 6 — Vendor, Governance & Continuity (3 dimensions)

23. **Legal identity, backing & ownership** — maintainer/vendor legal entity, funding/ownership disclosures when public.
24. **Bus factor, governance & momentum** — `maintainer_bus_factor`, `governance_model`, release cadence, roadmap delivery credibility.
25. **Continuity & exit terms** — vendor concentration risk, contractual termination-for-convenience / data-deletion clauses, or _OSS:_ community fork viability.

#### Layer 7 — Stage Fit & Complexity (3 dimensions)

26. **Team-size & buyer-persona fit** — `team_sizes[]` (`solo`, `startup_2_20`, `growth_20_200`, `enterprise_200_plus`), `target_roles[]`.
27. **Learning curve & smallest viable deployment** — `learning_curve`, `admin_overhead`, minimum seat/contract floor, PoC friction.
28. **Dealbreakers & premature-scaling traps** — concrete `not_for` dealbreakers to prevent enterprise architecture bloat at early stages (Startup Genome: premature scaling is a leading failure pattern across 3,200+ startups).

#### Layer 8 — AI-Agent Operability, Evidence & Decision Record (4 dimensions)

29. **Agent access surface** — official/community MCP server IDs, CLI friendliness, OpenAPI URL, `llms_txt_url`, auth methods, rate-limit summary.
30. **AI coding fit** — `api_stability`, `type_feedback_loop`, `docs_for_agents`, `llm_hallucination_traps[]`.
31. **Per-claim evidence provenance** — >=3 distinct verified `evidence[]` entries with canonical URL, source tier, retrieval date (`observed_at`), version/plan scope, and exact claim support (zero `check:trust` errors).
32. **Freshness, conflicts & explicit unknowns** — `review_interval_days`, `disputed` conflict preservation, and explicit distinction between `unknown`, `not_applicable`, and `absent` (aligned with Anthropic anti-hallucination guardrails).

---

## Six Critical Blind Spots Incorporated

1. **Runtime & Stack Conflict Constraints (Layer 3):** Track runtime compatibility constraints (e.g., edge-worker/serverless limits) alongside pairwise `incompatible_with` edges so tools do not conflict in combination.
2. **Geo & Regional Availability (Layer 7):** Record verified `geo_availability` and `restricted_regions[]` for non-US/EU founders.
3. **Talent-Pool Liquidity (Layer 7):** Record `talent_pool_liquidity` (`mainstream` | `growing` | `niche` | `scarce`) to surface hiring/onboarding risk.
4. **MCP Security Blast-Radius Profile (Layer 4):** Explicitly capture read vs write access, local filesystem/shell permissions, and auth model for MCP servers.
5. **Zero-Regression Migration Contract:** Keep all new v2.2 fields additive and preserve legacy `elite_v20`/`elite_v21` counters during migration.
6. **Neutrality & Correction Governance:** Require verifiable evidence for all negative claims (`pricing_traps[]`, `avoid_when[]`, `known_regrets[]`), support evidence-backed `resolved_at` updates, and prohibit paid suppression.

## Current Closed-Source Elite Blockers in `packages/catalog-core/src/perfect.ts`

Six open-source-only checks currently prevent closed-source/SaaS tools from reaching `elite`:

1. `links.repository` required (`packages/catalog-core/src/perfect.ts:208`)
2. `security.openssf_scorecard != null` required (`packages/catalog-core/src/perfect.ts:158`)
3. `manifest_file` required (`packages/catalog-core/src/perfect.ts:60`)
4. `profile.languages` required (`packages/catalog-core/src/perfect.ts:57`)
5. `versions.tracked_majors` required even when `versions.scheme === "unversioned"` (`packages/catalog-core/src/perfect.ts:214`)
6. `license.spdx` required without a closed-source commercial path (`packages/catalog-core/src/perfect.ts:188`)

## Key Sources Cited

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html)
- [Backstage Software Catalog System Model](https://backstage.io/docs/features/software-catalog/system-model/)
- [Thoughtworks Technology Radar FAQ](https://www.thoughtworks.com/radar/faq)
- [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html)
- [CSA Cloud Controls Matrix & CAIQ v4.1](https://cloudsecurityalliance.org/artifacts/cloud-controls-matrix-v4-1)
- [OpenSSF Scorecard Checks](https://github.com/ossf/scorecard/blob/main/docs/checks.md)
- [Anthropic: Reduce Hallucinations](https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Startup Genome: Premature Scaling](https://startupgenome.com/insights/premature-scaling-a-deep-dive)
- [HashiCorp Adopts Business Source License](https://www.hashicorp.com/en/blog/hashicorp-adopts-business-source-license)
- [GitHub Enterprise Billing Concepts](https://docs.github.com/billing/concepts/enterprise-billing/billing-for-enterprises)
