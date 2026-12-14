---
schema_version: "2.0.0"
id: "tech:databuddy"
record_revision: 1
kind: "cloud_service"
name: "Databuddy"
aliases: []
summary: "Hosted cookieless web/product analytics for startups: one script tracks visitors, sources, custom events, funnels, goals, retention, session replay, revenue, errors, and Web Vitals, with AI investigation and Slack change alerts."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "analytics", "api-first", "y-combinator"]
maintainer:
  name: "Databuddy"
  type: "company"
  url: "https://www.databuddy.cc"
links:
  official_site: "https://www.databuddy.cc"
  documentation: "https://www.databuddy.cc/docs"
  repository: null
  changelog: null
  pricing: "https://databuddy.cc/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0 (10k events/mo), Hobby $9.99/mo, Pro $49.99/mo, Business $299/mo, Scale $799/mo, Enterprise custom; paid plans have tiered event overage and Business+ include monthly investigation allowances ($1/extra investigation)."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0: 10,000 events/month, 10 AI credits/month, no paid overage (ingestion pauses at allowance)."
    - name: "Hobby"
      price_usd_month: 9.99
      summary: "$9.99/month: 30,000 events/month, 20 AI credits (+1/day), tiered event overage, error tracking included."
    - name: "Pro"
      price_usd_month: 49.99
      summary: "$49.99/month: 1,000,000 events/month, 350 AI credits (+5/day), tiered event overage."
    - name: "Business"
      price_usd_month: 299
      summary: "$299/month: 2,000,000 events/month, 100 investigations/month, 1,500 AI credits; extra investigations $1 each."
    - name: "Scale"
      price_usd_month: 799
      summary: "$799/month: 6,000,000 events/month, 250 investigations/month, 3,000 AI credits, SSO (SAML/OIDC) + SCIM."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom: volume, security, and SLAs."
platforms: ["cloud", "browser"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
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
    - statement: "You want cookieless product analytics (events, funnels, goals, retention, replay, Web Vitals, errors) with an AI analyst and MCP/API access, without fingerprinting."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You must self-host analytics or send personal/secrets/payment/health data as event properties (Databuddy forbids that), or you are not affiliated with Tencent DataBuddy / Excel add-in of similar names."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "All-in-one hosted analytics including flags/links/uptime traded against event-volume overage billing and hosted-only operation (source not public, no self-hosted edition)."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:posthog
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:supabase
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:unsloth
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:archil
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:assistant-ui
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site/docs index describes Databuddy as hosted cookieless analytics with events/funnels/replay/errors/Web Vitals, Databunny AI, flags/links/uptime; source not public, no self-hosted edition."
    source_url: "https://www.databuddy.cc"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: Free $0/10k events, Hobby $9.99, Pro $49.99, Business $299, Scale $799, Enterprise custom; tiered overage and $1 extra investigations on Business+."
    source_url: "https://databuddy.cc/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Databuddy in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/databuddy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:posthog for tech:databuddy: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:supabase for tech:databuddy: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:unsloth for tech:databuddy: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:archil for tech:databuddy: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:assistant-ui for tech:databuddy: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:databuddy: license.spdx (source: https://databuddy.cc/pricing).'
    source_url: https://databuddy.cc/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
  - "Exact overage totals depend on plan band widths; use the official pricing calculator for a given volume."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "MCP", "OpenAPI"]
  auth_methods: ["oauth2", "api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "10,000 events/month on Free; ingestion pauses at allowance"
  data_portability: "Hosted only; data access via REST API/MCP/OpenAPI queries"
---

# Databuddy

## Overview
Hosted cookieless web/product analytics for startups: one script tracks visitors, sources, custom events, funnels, goals, retention, session replay, revenue, errors, and Web Vitals, with AI investigation and Slack change alerts.

## When to use
- You want cookieless product analytics (events, funnels, goals, retention, replay, Web Vitals, errors) with an AI analyst and MCP/API access, without fingerprinting.

## When to avoid
- You must self-host analytics or send personal/secrets/payment/health data as event properties (Databuddy forbids that), or you are not affiliated with Tencent DataBuddy / Excel add-in of similar names.

## Installation and setup
```bash
# Add the tracker SDK/script per https://www.databuddy.cc/docs/sdk (React, Vue, Node.js, Nuxt, vanilla JS)
```

## Configuration and usage
Authenticate REST calls with `x-api-key: $DATABUDDY_API_KEY` (or Bearer); interactive MCP clients sign in over OAuth to https://api.databuddy.cc/v1/mcp. OpenAPI spec at https://www.databuddy.cc/openapi.json.

## Limitations and trade-offs
- Free plan pauses ingestion at 10,000 events/month (no paid overage).
- Business/Scale are on early-user pricing: signup price is locked while you keep the plan, so later published prices may differ.
- All-in-one hosted analytics including flags/links/uptime traded against event-volume overage billing and hosted-only operation (source not public, no self-hosted edition).

## Security and trust
- Use scoped API keys; OAuth scopes approved per org/website for MCP. Do not send personal data, secrets, payment details, or health data as properties.
- Audit log and required two-factor are included on all plans.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site/docs index describes Databuddy as hosted cookieless analytics with events... | www.databuddy.cc | 2026-12-12 |
| `ev-002` | Official pricing: Free $0/10k events, Hobby $9.99, Pro $49.99, Business $299, Scale $79... | databuddy.cc | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Databuddy in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here. Exact overage totals depend on plan band widths; use the official pricing calculator for a given volume.
