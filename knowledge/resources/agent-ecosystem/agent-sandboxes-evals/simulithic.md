---
schema_version: "2.0.0"
id: "tech:simulithic"
record_revision: 1
kind: "cloud_service"
name: "Simulithic"
aliases: []
summary: "End-to-end testing that maps every user flow of your app with one command and verifies each PR/production journey with AI users across browsers, devices, and network conditions \u2014 no hand-written tests."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "e2e-testing", "testing", "y-combinator"]
maintainer:
  name: "Simulithic"
  type: "company"
  url: "https://www.simulithic.com"
links:
  official_site: "https://www.simulithic.com"
  documentation: "https://www.simulithic.com/docs"
  repository: null
  changelog: null
  pricing: "https://www.simulithic.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Named Starter/Team/Enterprise plans by monitored journeys and PR checks; the pricing page states prices are quoted on a call, so no USD amounts are listed there."
  status: "unknown"
  evidence_ids: ["ev-002","ev-009"]
  tiers:
    - name: Starter
      price_usd_month: null
      summary: Plan listed on simulithic.com/pricing; price quoted on a call and not listed on the page, so null.
    - name: Team
      price_usd_month: null
      summary: Plan listed on simulithic.com/pricing; price quoted on a call and not listed on the page, so null.
    - name: Enterprise
      price_usd_month: null
      summary: Plan listed on simulithic.com/pricing; price quoted on a call and not listed on the page, so null.
platforms: ["linux", "macos", "windows", "cloud"]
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
    - statement: "You ship web/phone flows fast and want every PR verified on real browsers/devices/networks without writing or maintaining Playwright scripts."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need deterministic scripted tests with exact assertions in-repo, or cannot let an exploring agent run against your app/environments."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Self-writing, self-maintaining flow coverage traded against AI-agent exploration behaviour and custom (unpublished) plan pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site: `simulithic map` explores and maps every user flow; flows verified on macOS/Windows/iPhone/Android in isolated VMs, locally, in CI, and in production."
    source_url: "https://www.simulithic.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists Starter/Team/Enterprise allowances (PR checks, monitored journeys, sessions/month, replay retention) via 'Talk to us', with no published dollar prices."
    source_url: "https://www.simulithic.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Simulithic in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/simulithic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:simulithic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:simulithic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:simulithic: collection yc-agent-runtime-startups co-listing (catalog index) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:simulithic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:simulithic: license.spdx (source: https://www.simulithic.com/pricing).'
    source_url: https://www.simulithic.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: pricing model set to paid from official pricing page (source: https://www.simulithic.com/pricing). Simulithic''s official pricing page lists Starter, Team and Enterprise plans sized by monitored journeys and states prices are quoted o…'
    source_url: https://www.simulithic.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Dollar prices for Starter/Team/Enterprise were not published on fetched pages."
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["CLI", "REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Flows are re-mapped automatically; replays kept 7-90 days by plan"
---

# Simulithic

## Overview
End-to-end testing that maps every user flow of your app with one command and verifies each PR/production journey with AI users across browsers, devices, and network conditions — no hand-written tests.

## When to use
- You ship web/phone flows fast and want every PR verified on real browsers/devices/networks without writing or maintaining Playwright scripts.

## When to avoid
- You need deterministic scripted tests with exact assertions in-repo, or cannot let an exploring agent run against your app/environments.

## Installation and setup
```bash
simulithic map https://your-app.example
simulithic qa
```

## Configuration and usage
Run `simulithic qa` locally or from Claude Code/Codex before a PR, as the E2E step in CI/CD (comments on the PR), or continuously in production with Slack alerts. Each flow runs in an isolated VM per browser/device/network.

## Limitations and trade-offs
- Phone sessions count 3x against session allowances.
- Plan allowances (PR checks, monitored journeys, replay retention) vary by tier; prices are quote-based.
- Self-writing, self-maintaining flow coverage traded against AI-agent exploration behaviour and custom (unpublished) plan pricing.

## Security and trust
- The service explores your app as AI users in isolated VMs; review what credentials/test accounts it may use before pointing it at production-like environments.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: `simulithic map` explores and maps every user flow; flows verified on ma... | www.simulithic.com | 2026-12-12 |
| `ev-002` | Official pricing page lists Starter/Team/Enterprise allowances (PR checks, monitored jo... | www.simulithic.com | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Simulithic in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Dollar prices for Starter/Team/Enterprise were not published on fetched pages. Proprietary service license terms were not pinned here.
