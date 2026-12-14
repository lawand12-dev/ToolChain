---
schema_version: "2.0.0"
id: "tech:hyperprobe"
record_revision: 1
kind: "cloud_service"
name: "HyperProbe"
aliases: []
summary: "Production debugging service whose SDK places read-only, self-expiring probes in live code so coding agents can capture the exact values behind an incident via MCP."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["managed-saas", "free-tier", "mcp", "debugging", "observability", "y-combinator"]
maintainer:
  name: "HyperProbe"
  type: "company"
  url: "https://www.hyperprobe.co"
links:
  official_site: "https://www.hyperprobe.co"
  documentation: "https://docs.hyperprobe.co/quickstart"
  repository: null
  changelog: null
  pricing: "https://hyperprobe.co/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Priced per service (one running application with the SDK), never per engineer/host/seat; probes and captures unlimited on every plan."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 forever; 1 service on managed cloud, unlimited probes/captures, 7-day capture history, default PII redaction, MCP server included."
    - name: "Professional"
      price_usd_month: 99
      summary: "$99 per service/month ($79 billed annually, 3-service minimum); unlimited services, 30-day history, team probe policy, RBAC, Google/GitHub SSO."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom annual contract; self-hosted/private VPC, data residency, org-level probe policy ceilings, approval gates, SAML SSO/SCIM, contracted SLA."
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript", "Java", "Kotlin", "Python", "Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed cloud rolls continuously; SDK runtimes listed are JavaScript, TypeScript, Java, Kotlin, Python, and Ruby (Go on roadmap per pricing FAQ)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You debug production incidents and need the actual runtime values at a suspect line, captured live instead of guessed from logs or a redeploy."
      evidence_ids: ["ev-001"]
    - statement: "Your coding agent (Cursor, Claude Code, Codex, opencode) should place and read probes through the included MCP server."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need offline/local debugging or log search, with no SDK running inside production services."
      evidence_ids: ["ev-001"]
    - statement: "Your compliance boundary forbids any in-process probe SDK or vendor capture store touching production values, and you cannot use the Enterprise VPC/self-hosted option."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Unlimited probes/captures priced per instrumented service, traded against running a vendor SDK inside production processes and governing probe expiry centrally."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:caution
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["sdk_in_production", "outbound_https", "mcp_server_for_coding_agents"]
  trust_notes: "Probes are read-only by architecture and non-blocking per the pricing page, with default PII redaction at the agent before capture; still bound every probe with TTL/rate/hit-expiry, review the immutable audit log, and use Enterprise approval gates/org ceilings where production risk warrants."
evidence:
  - id: "ev-001"
    claim: "Official HyperProbe pricing page describes read-only production probes with TTL, rate limit, and hit expiry, driven by coding agents through an MCP server; footer states YC S26."
    source_url: "https://hyperprobe.co/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0 for 1 service, Professional at $99 per service/month ($79 annually, 3-service minimum), and Enterprise custom."
    source_url: "https://hyperprobe.co/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists HyperProbe in the S26 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/hyperprobe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:hyperprobe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:hyperprobe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:hyperprobe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:hyperprobe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:hyperprobe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:hyperprobe: license.spdx (source: https://hyperprobe.co/pricing).'
    source_url: https://hyperprobe.co/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact SDK wire protocol and capture-store retention mechanics were not pinned here; check official docs before installing in production services."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["SDK probes in service processes", "MCP server for coding agents", "managed cloud capture store"]
  auth_methods: ["google_sso", "github_sso", "saml_sso", "scim"]
  regions_summary: "Enterprise offers data residency in a chosen region per the pricing page"
  compliance_certifications: []
  sla_uptime: "Enterprise includes a contracted SLA; no numeric uptime figure pinned here"
  free_tier_limits: "Free: 1 service, unlimited probes/captures, 7-day capture history (per pricing page)."
  data_portability: "Captures expire with plan retention (7/30 days/custom); probe policy and audit log are HyperProbe-managed, so export captures before retention lapses."
---

# HyperProbe

## Overview
HyperProbe installs an SDK into a running service so a probe can capture values at a chosen line during a real incident, then clears itself when its TTL, rate limit, or hit expiry is reached. Coding agents drive probes through its MCP server for Cursor, Claude Code, Codex, and opencode. PII is redacted by default at the agent before capture, and every action lands in an immutable audit log.

## When to use
- You debug production incidents and need the actual runtime values at a suspect line, captured live instead of guessed from logs or a redeploy.
- Your coding agent (Cursor, Claude Code, Codex, opencode) should place and read probes through the included MCP server.

## When to avoid
- You only need offline/local debugging or log search, with no SDK running inside production services.
- Your compliance boundary forbids any in-process probe SDK or vendor capture store touching production values, and you cannot use the Enterprise VPC/self-hosted option.

## Installation and setup
Paste the installation prompt from the docs into your coding agent (the quickstart path), which installs the SDK, wires the entrypoint and source maps, and registers the MCP server; the pricing FAQ says most teams capture within fifteen minutes.

## Configuration and usage
Place a probe with a TTL, a rate limit, and a hit expiry so it is bounded by construction. On Professional, team-level policy sets TTL/rate/hit-expiry defaults; on Enterprise, org-level ceilings and approval gates bound what any probe may do.

## Limitations and trade-offs
- Pricing is per instrumented service, so sprawling microservice estates multiply Professional cost ($99/service/month, 3-service minimum annually at $79).
- Go is on the roadmap, not listed as supported today; supported runtimes are JavaScript, TypeScript, Java, Kotlin, Python, and Ruby.
- Self-hosted/private VPC deployment is Enterprise-only (Professional lists it as on request).

## Security and trust
- Read-only by architecture: probes do not pause threads or wait on requests, and captures carry default PII redaction before leaving the agent.
- Set short TTLs and hit expiries on every probe; Enterprise adds per-field/per-file custom redaction rules, approval gates, and org-level ceilings.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | hyperprobe.co/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | hyperprobe.co/pricing | 2026-12-12 |
| `ev-003` | YC listing for HyperProbe (per triage verification) | ycombinator.com/companies/hyperprobe | 2026-12-12 |

**Unknowns:** Exact SDK wire protocol and capture-store retention mechanics were not pinned here; check official docs before installing in production services. Hosted service license identifier recorded as unknown per record policy.
