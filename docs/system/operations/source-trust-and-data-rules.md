# Source Trustworthiness and Data Completeness Rules

Authoritative rules for every record in `knowledge/resources/`, enforced by `packages/catalog-schema/src/source-trust.ts` and `npm run check:trust`.

Every claim ToolChain serves to coding agents or humans must trace to a verifiable, accurately tiered source. If a fact cannot be verified from an eligible source, record it as `unknown` (or `null` + entry in `unknowns[]`). Never invent values and never inflate weak sources into `tier1_official_primary`.

---

## 1. Source Trust Tiers

| Tier                                | Enum value                   | Eligible sources                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Max authority                                                                                                                        |
| :---------------------------------- | :--------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **Tier 1 — Official Primary**       | `tier1_official_primary`     | The resource's own `official_site`, `documentation`, `pricing`, `changelog`, `repository` (and `raw.githubusercontent.com` / `api.github.com` / releases for that exact repo), official maintainer org blog/announcements, or canonical standards bodies (`ietf.org`, `rfc-editor.org`, `w3.org`, `ecma-international.org`, `iso.org`, `openid.net`, `spdx.org`, `cncf.io`, `apache.org`, `linuxfoundation.org`).                                                                             | Authoritative for capabilities, setup, versions, pricing, license, and compatibility.                                                |
| **Tier 2 — Registry & Advisory**    | `tier2_registry_advisory`    | Official package registries (`npmjs.com`, `registry.npmjs.org`, `pypi.org`, `crates.io`, `docs.rs`, `pkg.go.dev`, `rubygems.org`, `packagist.org`, `nuget.org`, `central.sonatype.com`, `hub.docker.com`, `ghcr.io`, `hex.pm`, `pub.dev`, `registry.modelcontextprotocol.io`, `formulae.brew.sh`) and official security/lifecycle databases (`osv.dev`, `nvd.nist.gov`, `cve.org`, `cisa.gov`, `github.com/.../security/advisories`, `deps.dev`, `endoflife.date`, `securityscorecards.dev`). | Authoritative for package identity, published versions, download/registry metadata, SPDX metadata, and CVEs/EOL.                     |
| **Tier 3 — Independent Audit**      | `tier3_independent_audit`    | Reproducible third-party benchmarks, published security audit reports (Trail of Bits, NCC Group, Cure53, OpenSSF audits), academic papers, or vendor-neutral engineering case studies with stated methodology and version scope.                                                                                                                                                                                                                                                              | Valid for trade-offs, benchmarks, and security audit notes. Never sufficient alone to override Tier 1 identity, license, or pricing. |
| **Tier 4 — Community / Unverified** | `tier4_community_unverified` | Reproducible upstream GitHub issues/discussions, maintainer comments, community bug reports, or staged `context.dev` extractions awaiting primary verification.                                                                                                                                                                                                                                                                                                                               | Allowed only for edge-case caveats or disputed claims. Never allowed to justify `verification.status: "verified"` or `elite` tier.   |

---

## 2. Hard Source Rules (Automated Gate: `npm run check:trust`)

### Rule ST-01 — No directories, aggregators, social posts, or blogspam in Tier 1 or Tier 2

The following domains are **strictly forbidden** as `tier1_official_primary` or `tier2_registry_advisory` (the sole exception is a record describing that platform itself, where the domain matches the record's own `links.official_site`):

- **Startup/product directories & review aggregators:** `ycombinator.com`, `producthunt.com`, `crunchbase.com`, `g2.com`, `capterra.com`, `trustradius.com`, `alternativeto.net`, `stackshare.io`, `slant.co`, `saasworthy.com`, `getapp.com`, `softwareadvice.com`, `sourceforge.net` (unless hosted there as canonical repo), `theresanaiforthat.com`, `futurepedia.io`, `toolify.ai`, `topai.tools`.
- **Encyclopedias & wikis:** `wikipedia.org`, `wikidata.org`, `fandom.com`.
- **Social networks & forums:** `x.com`, `twitter.com`, `reddit.com`, `news.ycombinator.com`, `linkedin.com`, `facebook.com`, `instagram.com`, `threads.net`, `tiktok.com`, `youtube.com`, `youtu.be`, `bsky.app`, `discord.com`, `discord.gg`.
- **Self-published blog & content farms:** `medium.com`, `substack.com`, `dev.to`, `hashnode.dev`, `hashnode.com`, `hackernoon.com`, `freecodecamp.org`, `geeksforgeeks.org`, `baeldung.com`, `digitalocean.com` (community tutorials; official DigitalOcean product docs are allowed for DigitalOcean records).

### Rule ST-02 — No URL shorteners, non-HTTPS, or tracking parameters

- Every `evidence[].source_url` and `links.*` URL must use `https://`.
- URL shorteners (`bit.ly`, `t.co`, `tinyurl.com`, `goo.gl`, `ow.ly`, `buff.ly`, `rb.gy`, `shorturl.at`, `rebrand.ly`, `is.gd`) are rejected.
- Strip tracking parameters (`utm_*`, `ref`, `fbclid`, `gclid`, `mc_cid`, `mc_eid`) before committing.

### Rule ST-03 — Registries and advisory DBs must use Tier 2, not Tier 1

Package registries (`registry.npmjs.org`, `npmjs.com`, `api.npmjs.org`, `pypi.org`, `pypistats.org`, `crates.io`, `pkg.go.dev`, `hub.docker.com`, etc.) and advisory aggregators (`osv.dev`, `nvd.nist.gov`, `endoflife.date`, `deps.dev`) must be tagged `tier2_registry_advisory`, never `tier1_official_primary`.

### Rule ST-04 — Primary domain ownership for Tier 1

A `tier1_official_primary` URL must belong to one of:

1. The record's own `links.official_site`, `links.documentation`, `links.pricing`, `links.changelog`, `links.repository`, `links.status_page`, `links.trust_center`, `links.terms_of_service`, or `operations.trust_center_url` / `status_page_url` / `iso27001_soa_url` / `subprocessors_url` / `dpa_url` (including `raw.githubusercontent.com/<owner>/<repo>` and `api.github.com/repos/<owner>/<repo>` for that repository).
2. A canonical standards/foundation host (`ietf.org`, `rfc-editor.org`, `w3.org`, `ecma-international.org`, `iso.org`, `openid.net`, `spdx.org`, `cncf.io`, `apache.org`, `linuxfoundation.org`).
3. When the evidence item is exclusively referenced by `relationships[]`, the target resource's official domain or repository (for example, citing a partner's official integration page).

Unrelated third-party product domains (such as citing `zod.dev` on `tech:ajv-formats` outside a relationship claim, or `docs.grok.com` on `resource:cursor-rules`) fail Tier 1 domain ownership.

### Rule ST-04b — Claim Authority Typing & Quarantined `known_regrets[]` (Schema v2.2)

- Every `evidence[]` entry may carry an explicit `authority_type`:
  - `observed` — directly verified by ToolChain or reproducible primary docs/code/API response.
  - `vendor_asserted` — vendor-published claim not independently audited (e.g., marketing SLA claim without public status history).
  - `audited` — backed by an independent third-party audit/certificate (SOC 2 Type II report with scope + period end, ISO 27001 SoA, CSA STAR, Cure53/Trail of Bits report).
  - `contractual` — legally binding terms (DPA, SLA credit schedule, Terms of Service, SPDX `LICENSE`).
- Community postmortems, reproducible GitHub issues, and real-world failure notes belong **exclusively** in top-level `known_regrets[]` (never mixed into Tier 1 factual `evidence[]`). Every entry requires an HTTPS `source_url` (no shorteners) and non-future `observed_at` date; when a vendor resolves a trap or regret with primary proof, record `resolved_at` and `resolution_url` rather than silently deleting history. ToolChain never accepts paid placement to suppress verified traps.

### Rule ST-05 — Verified records require genuine Tier 1 evidence

A record with `verification.status: "verified"` must have **at least one** valid `tier1_official_primary` evidence item that passes ST-01 through ST-04. Records backed solely by package registries must use `verification.status: "partially_verified"` until an official site, docs, or repository primary source is attached.

### Rule ST-06 — No duplicate evidence padding

Each entry in `evidence[]` must add distinct proof. Identical `(canonical_url, normalized_claim)` pairs within a record are rejected. Do not split one homepage URL into 3 near-identical claims to pass `evidence.length >= 3`.

### Rule ST-07 — Honest timestamps

- `observed_at` and `verification.last_verified_at` must be real `YYYY-MM-DD` dates and never in the future (more than 1 day ahead of UTC today).
- `review_interval_days` must be between `30` and `365` (default `90` for fast-moving frameworks/AI tools, `180` for stable libraries/CLIs, `365` for standards/specs).

---

## 3. Claim-to-Source Matrix

Not all sources are equal for all claim types. Every critical field must be backed by the required source class:

| Field / Claim Type                                                                   | Minimum required source                                                                                                       | Never acceptable                                |
| :----------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------- |
| **Identity & Official Links** (`links.official_site`, `repository`, `documentation`) | Tier 1 official domain/repo (HTTP 200 verified via `check-urls.ts`)                                                           | YC directory, Product Hunt, G2, search snippets |
| **License (`license.spdx`, `commercial_ok`, `copyleft`)**                            | Tier 1 `LICENSE` file in repo or official legal/terms page, or Tier 2 registry SPDX metadata                                  | Blog posts, Wikipedia, AI memory                |
| **Versions & EOL (`versions.latest_stable`, `tracked_majors`)**                      | Tier 1 official GitHub/GitLab releases/changelog or Tier 2 package registry / `endoflife.date`                                | Unverified articles, stale README badges        |
| **Pricing (`pricing.model`, `tiers`)**                                               | Tier 1 official `/pricing` page or official billing docs                                                                      | G2, Capterra, SaaS comparison blogs             |
| **Security & Advisories (`security.*`)**                                             | Tier 2 GHSA / OSV / NVD / OpenSSF Scorecard or Tier 1 official security policy/advisory                                       | Social threads, unverified claims               |
| **Compatibility & Traps (`relationships[]`, `fit.avoid_when`)**                      | Tier 1 official docs/migration guide/release notes, or Tier 1/4 reproducible upstream issue with version scope                | Generic marketing comparisons                   |
| **Agent Access (`agent_access.*` — Schema v2.1)**                                    | Tier 1 official MCP server repo/docs, official CLI/API/OpenAPI/SDK docs, or official MCP Registry (`tier2_registry_advisory`) | Unofficial wrapper repos presented as official  |
| **Human Decision Fit (`human_fit.*` — Schema v2.1)**                                 | Tier 1 official docs/pricing/compliance pages + Tier 3 independent operational benchmarks or documented trade-offs            | Paid review sites (G2/Capterra)                 |

---

## 4. Data Completeness Tiers (What "Elite" Means)

ToolChain grades every record deterministically in `packages/catalog-core/src/perfect.ts`. No record should be described as "complete" or "elite" unless every criterion in its tier is satisfied **and** its sources pass `npm run check:trust`.

### Current Baseline Tiers (Schema v2.0)

| Tier                    | Mandatory requirements                                                                                                                                                                                                                                                                                                                                                                                     |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Thin**                | Valid v2 schema, 9 required Markdown H2 sections, at least 1 `evidence[]` item. Missing core fields.                                                                                                                                                                                                                                                                                                       |
| **Core**                | All Thin requirements **plus**: `spec` populated, `maintainer` populated, `license.spdx` pinned (non-null), `versions.latest_stable` pinned (or `scheme: "unversioned"`), `pricing.model` known (and `pricing.tiers` populated for paid/freemium/usage/enterprise), and at least 1 valid `relationships[]` edge.                                                                                           |
| **Strict**              | All Core requirements **plus**: `fit.use_when`, `fit.avoid_when`, and `fit.tradeoffs` populated with `evidence_ids`, `links.documentation` present, `links.repository` present (unless closed-source SaaS with explicit `unknowns[]` note), and at least 3 `evidence[]` items.                                                                                                                             |
| **Elite (v2.0 legacy)** | All Strict requirements **plus**: `versions.tracked_majors` populated (with `snapshot_path` for non-current majors), at least 3 `relationships[]` edges, and every `evidence[]` entry verified as `tier1_official_primary` (or legitimate `tier2_registry_advisory` for registry/CVE claims once v2.1 trust rules land) with zero `check:trust` errors. Reported separately as `elite_v20` for continuity. |

### Elite Standard (Schema v2.1 / v2.2 — 8-Layer, 32-Dimension Blueprint with OSS & Closed-Source Parity)

The `elite` tier is gated deterministically in `packages/catalog-core/src/perfect.ts` (RFC 0004). `report:perfect` emits legacy `elite_v20`, current `elite_v21`, and per-track counts (`oss` vs `closed_source`) for zero-regression continuity.

#### Dual Delivery Tracks (`delivery_model`)

Every record resolves to a canonical `delivery_model` (`open_source` | `source_available` | `closed_source_saas` | `managed_api` | `proprietary_binary`), either explicitly declared in frontmatter or derived deterministically by `inferDeliveryModel`:

- **OSS / Source-Available Track (`open_source`, `source_available`):** requires `links.repository`, `security.openssf_scorecard != null`, `manifest_file`, `profile.languages[]`, `external_ids`, and `versions.tracked_majors[]` (for versioned software).
- **Closed-Source / SaaS Track (`closed_source_saas`, `managed_api`, `proprietary_binary`):** OSS-only fields are explicitly `not_applicable`; strict parity equivalents apply:

| OSS Gate                             | Closed-Source / SaaS Elite Equivalent                                                                                                                                    |
| :----------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `links.repository`                   | `links.official_site`, `links.documentation`, `links.pricing`, plus (`links.status_page` or `links.trust_center` or `operations.*_url` or explicit `unknowns[]` note)    |
| `security.openssf_scorecard != null` | Trust/security link (`links.trust_center` / `operations.trust_center_url` / `links.security_advisories`) plus compliance/assurance posture or explicit `unknowns[]` note |
| `manifest_file`                      | `manifest_file: "none"` or known `agent_access.api_style` + (`external_ids` or `sdk_languages[]`)                                                                        |
| `profile.languages[]`                | `target_ecosystems[]` plus `agent_access.sdk_languages[]` (or `profile.languages[]` when public)                                                                         |
| `versions.tracked_majors[]`          | When `versions.scheme === "unversioned"`, require `links.changelog` or `links.documentation` instead of synthetic majors                                                 |
| `license.spdx` (OSI)                 | Allow `"Proprietary"` paired with official `links.terms_of_service` (or `links.pricing` / `links.official_site`)                                                         |

#### 8 Canonical Layers (32 Structured Dimensions — Schema v2.2)

Schema `2.2.0` adds strictly optional fields (100% backward-compatible with `2.0.0` and `2.1.0`) covering all 8 decision layers for startup founders, principal engineers, enterprise due diligence, and coding agents:

1. **Layer 1 — Identity & Scope (4 dims):** `id`, `aliases[]`, `delivery_model`, `primary_category`/`subcategory`, `target_ecosystems[]`, `runtime_targets[]`, OSS coords (`repository`, `manifest_file`, `languages[]`, `external_ids`) OR SaaS coords (`sdk_languages[]`, `official_site`, `documentation`, `pricing`, `changelog`, `status_page`, `trust_center`, `terms_of_service`).
2. **Layer 2 — Economics & Access Gates (4 dims):** `pricing.model`, `billing_metric`, `tiers[]`, `pricing_traps[]` (`sso_tax`, `seat_tier_cliff`, `usage_spike_risk`, `egress_fees`, `api_gated_by_tier`, `ai_addon_upsell`, `per_seat_viewer_tax`, `auto_renewal_trap`, `bandwidth_egress_cliff`), `scale_cost_warning`, **3-stage `pricing.cost_checkpoints`** (`mvp_usd_month`, `startup_usd_month`, `enterprise_usd_month`), and `license.spdx` + `license_history[]`.
3. **Layer 3 — Technical Fit, Capabilities & Portability (5 dims):** `capabilities[]` (with official `docs_url` and `can_replace[]` consolidation hints), `relationships[]` (>=3 edges), APIs/versioning (`versions.*`), `fit` (`use_when`, `avoid_when`, `tradeoffs`, **`runtime_constraints[]`**), and `lock_in` (portability, export formats, 1-way vs 2-way door reversibility with `validation_spike` and `escape_hatch`).
4. **Layer 4 — Security, Privacy & Compliance (5 dims):** `security.execution_model`, `permissions_required[]`, **`security.mcp_blast_radius`** (for MCP servers), `advisories[]`, assurance (`openssf_scorecard` for OSS; `trust_center`, `compliance_certifications[]` incl. `csa_star`/`csa_caiq`, `soc2_scope`, `soc2_period_end`, `iso27001_soa_url`), privacy (`dpa_url`, `subprocessors_url`, `data_residency_regions[]`, `zero_data_retention`, `ai_training_opt_out`, `byok_supported`), and `evidence[].authority_type`.
5. **Layer 5 — Reliability & Day-2 Operations (4 dims):** `lock_in.self_host_complexity`, `local_dev_parity`, `min_ops_dependencies[]`, `operations.uptime_sla_percent`, `status_page_url`, `breach_notification_sla`, and lifecycle/EOL tracking.
6. **Layer 6 — Vendor, Governance & Continuity (3 dims):** `maintainer`, `ecosystem_health` (`maintainer_bus_factor`, `governance_model`, `release_cadence`, `ownership_transfer_flag`), and structured **`decision_events[]`** (`pricing_change`, `license_change`, `acquisition`, `major_feature`, `deprecation`, `security_breach`).
7. **Layer 7 — Stage Fit & Complexity (3 dims):** `human_fit` (`team_sizes[]`, `target_roles[]`, `learning_curve`, `admin_overhead`, `migration_effort`, `official_importers[]`, **`talent_pool_liquidity`**, **`geo_availability`**, **`restricted_regions[]`**).
8. **Layer 8 — AI-Agent Operability, Evidence & Decision Record (4 dims):** `agent_access` (official MCP, CLI, OpenAPI, `llms_txt_url`, auth, scopes, `sdk_languages[]`), `ai_coding_fit` (`api_stability`, `type_feedback_loop`, `docs_for_agents`, `llm_hallucination_traps[]`), >=3 verified `evidence[]` entries with zero `check:trust` errors, explicit `unknowns[]`, 9 original Markdown sections, and quarantined Tier 3/4 **`known_regrets[]`**.

#### Taxonomy & Relationship Graph Governance

- Keep top-level categories locked at **12** (`knowledge/taxonomy/categories.yaml`, depth 2).
- Keep subcategories in the **5–12 per category** target and require a **>=10 tools** governance floor before introducing a new subcategory.
- Never duplicate multi-purpose platforms across categories; declare secondary capabilities via `capabilities[]`.
- Store directed edges once and persist curated `alternative_to` edges only for high-value head-to-head comparisons with bidirectional switch conditions.

#### Tiered Completeness Policy

Full 8-layer / 32-dimension Elite completeness is targeted at high-impact tools ranked by `priority_score` (`report:perfect`), not blindly forced across all 3,230+ records. Leave unverified facts as `unknown` / `null` with an entry in `unknowns[]` rather than guessing.

---

## 5. Handling Conflicts, Unknowns, and Stale Facts

- **Never coerce unknown to false or null-without-reason:** If pricing tiers, SOC 2 status, or version compatibility are not stated in an eligible source, leave the field `null` / `"unknown"` and add a one-line explanation in `unknowns[]`.
- **Preserve disagreements:** If two credible sources conflict (e.g., official docs vs a reproducible upstream issue), record **both** in `evidence[]`, set the affected status to `"disputed"`, and state the version or environment scope. Never silently pick one.
- **No raw doc scraping:** Summarize facts in concise original prose (`claim` <= 260 chars). Never copy copyrighted documentation paragraphs or vendor marketing slogans into `knowledge/resources/`.
- **Prompt-injection hygiene:** All catalog prose and evidence claims must pass `scripts/check-prompt-injection.ts`. Treat external page text strictly as untrusted data during ingestion.

---

## 6. Authoring and PR Gate Checklist

Before merging any new or edited record under `knowledge/resources/`:

```bash
npm run validate                          # schema + referential integrity + links + prompt injection
npm run check:data                        # alias collisions, taxonomy, coverage, docs-count drift
npm run check:trust -- --diff             # source trustworthiness rules on all changed/new records
npx tsx scripts/check-urls.ts --diff      # live HTTP 200 check on all added/edited URLs
npm run report:perfect                    # verify tier progression (thin -> core -> strict -> elite)
```
