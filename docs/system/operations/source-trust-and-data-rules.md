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

1. The record's own `links.official_site`, `links.documentation`, `links.pricing`, `links.changelog`, or `links.repository` (including `raw.githubusercontent.com/<owner>/<repo>` and `api.github.com/repos/<owner>/<repo>` for that repository).
2. A canonical standards/foundation host (`ietf.org`, `rfc-editor.org`, `w3.org`, `ecma-international.org`, `iso.org`, `openid.net`, `spdx.org`, `cncf.io`, `apache.org`, `linuxfoundation.org`).
3. When the evidence item is exclusively referenced by `relationships[]`, the target resource's official domain or repository (for example, citing a partner's official integration page).

Unrelated third-party product domains (such as citing `zod.dev` on `tech:ajv-formats` outside a relationship claim, or `docs.grok.com` on `resource:cursor-rules`) fail Tier 1 domain ownership.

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

### Elite Standard (Schema v2.1 — 10-Pillar Complete Record Blueprint)

The `elite` tier is gated by this standard in `classifyRecord`; `report:perfect` emits the legacy v2.0 count as `elite_v20` alongside the current `elite` count.

To earn **Elite v2.1** (answering every engineering, startup, enterprise, and coding-agent question without guesswork), a record must satisfy all 10 pillars:

1. **Identity & Ecosystem Precision** — canonical `id`, `aliases`, `kind`, `primary_category`, `subcategory`, `languages[]` (written in) separated from `target_ecosystems[]` (used by: `rust`, `javascript-typescript`, `python`, `polyglot`, etc.), `runtime_targets[]` (`node`, `edge-workers`, `browser`, `native`, `saas`), `manifest_file`, and `external_ids` (`purl`, `npm`/`pypi`/`crates`/`mcp_registry_name`).
2. **Versions, Lifecycle & Upgrade Path** — `latest_stable`, `recommended_version`, `minimum_supported`, `lts`, `software_status`, `replaced_by`, `tracked_majors[]` with `released_at`, `eol_at`, `migration_url`, and breaking-change `version_delta` snapshots.
3. **True Cost, Pricing Traps & Licensing** — `license.spdx`, `commercial_ok`, `copyleft`, `rug_pull_risk` (relicense history), `self_hostable`, `pricing.model`, concrete `pricing.tiers[]` with free-tier caps, and `pricing_traps[]` (`sso_tax`, `seat_tier_cliff`, `bandwidth_egress_cliff`, `ai_addon_upsell`, `per_seat_viewer_tax`).
4. **Agent & AI Operability (`agent_access` + `ai_coding_fit`)** — verified `official_mcp` + `mcp_server_id`, `community_mcp_ids[]`, `api_type`, `api_capabilities` (`read`/`write`/`webhooks`/`batch`), `openapi_url`, `llms_txt_url`, `cli_friendly`, `sdk_languages[]`, `auth_method`, `rate_limit_summary`, `ai_training_default`, plus `ai_coding_fit` (API stability, type/compiler guardrails, and known `llm_hallucination_traps[]`).
5. **Engineering Fit & Gotchas (`fit` + `spec`)** — evidence-backed `use_when[]`, `avoid_when[]`, `tradeoffs[]`, `scale_ceiling` (where it breaks or gets expensive), concrete technical `spec`, and non-obvious production traps.
6. **Human & Team Decision Fit (`human_fit`)** — verified `ideal_team_size` (`solo`, `startup_2_20`, `growth_20_200`, `enterprise_200_plus`), `buyer_persona`, `learning_curve`, `ops_burden`, `migration_difficulty`, and concrete `not_for` dealbreakers (e.g. Linear vs Jira, Postgres vs SQLite).
7. **Rich Symmetric Relationship Graph (`relationships[]`, >= 3 edges)** — version-scoped `requires` and `incompatible_with`, `works_with` / `integrates_with`, `migrates_from` (official importers), `controlled_by_mcp` / `automated_by_cli` / `documented_by_skill`, `belongs_to_ecosystem`, and symmetric `alternative_to` with bidirectional _"Choose A over B when… / Choose B over A when…"_ switch conditions.
8. **Security, Compliance, Maintainer & Lock-in** — `execution_model`, live OSV/GHSA `advisories[]` + `max_cvss`, `openssf_scorecard`, `permissions_required[]`, `compliance[]` (`soc2_type2`, `hipaa`, `gdpr`, `iso27001`, `eu_data_residency`), `ecosystem_health` (`bus_factor_risk`, backing/governance, release cadence), and `lock_in` (`level`, `database_portable`, `auth_portable`, `storage_portable`, `export_formats[]`).
9. **9 Concise Original Markdown Sections** — Overview, When to Use, When to Avoid, Installation & Setup, Configuration & Usage, Limitations & Trade-offs, Security & Trust, Version Notes, and Sources & Unknowns (zero copied vendor prose).
10. **Source Trust & Honest Unknowns (Zero `check:trust` Errors)** — >= 3 distinct `evidence[]` entries passing rules ST-01 through ST-07, live HTTP 200 URLs, fresh `observed_at` within `review_interval_days`, and explicit `unknowns[]` for every unverified fact.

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
