---
schema_version: "2.0.0"
id: "tech:vorflux"
record_revision: 1
kind: "cloud_service"
name: "Vorflux"
aliases: []
summary: "Cloud coding-agent platform: AutoBots in Slack own ongoing responsibilities on your repos, each session runs on its own cloud machine, plus risk-scored PR reviews and scheduled/event-triggered sessions across desktop, web, and mobile."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["managed-saas", "coding-agent", "api-first", "y-combinator"]
maintainer:
  name: "Vorflux"
  type: "company"
  url: "https://vorflux.com"
links:
  official_site: "https://vorflux.com"
  documentation: "https://vorflux.com/docs"
  repository: null
  changelog: null
  pricing: "https://vorflux.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay only for machine hours plus model tokens from prepaid credits (BYO keys, Vorflux tokens at cost, or your Claude/Codex plan): machines $0.2117-$3.3868/hr by size (Large 8 vCPU/32 GiB $0.8468/hr); starts with $70 free credits."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay only for what you use: model tokens at cost with no platform fee (launch offer), plus per-session machine active-hours pricing ($60.97/month example); starts with $70 free credits.'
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
    - statement: "You want agents to own recurring responsibilities (planned, designed, built, tested, reviewed on cloud machines) and surface PRs/decisions in Slack/desktop instead of interactive prompting."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You require a local-only IDE agent with no cloud execution of your repos, or fixed seat pricing instead of metered machine/token usage."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Autonomous cloud sessions with memory/context carried across runs traded against hourly machine billing (auto-stop after 4h idle) plus token costs depending on billing mode."
      evidence_ids: ["ev-001", "ev-002"]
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
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site describes Vorflux AutoBots, PR reviews, scheduled/event sessions, cloud execution, memory/context, and BYO-subscription pricing modes."
    source_url: "https://vorflux.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: prepaid credits, machine hours by size ($0.2117-$3.3868/hr), tokens at provider rates or via your Claude/Codex plan; $70 free credits to start."
    source_url: "https://vorflux.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Vorflux in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/vorflux"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:vorflux: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:vorflux: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:vorflux: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:vorflux: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:vorflux: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:vorflux: license.spdx (source: https://vorflux.com/pricing).'
    source_url: https://vorflux.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
  - "Token prices per model change; the pricing page rate table is the source to re-check."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "desktop app", "Slack integration"]
  auth_methods: ["oauth2", "api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "$70 in free credits at signup (teams start with $200 per pricing page)"
  data_portability: "Repos stay in your Git provider; sessions run on Vorflux cloud machines"
---

# Vorflux

## Overview
Cloud coding-agent platform: AutoBots in Slack own ongoing responsibilities on your repos, each session runs on its own cloud machine, plus risk-scored PR reviews and scheduled/event-triggered sessions across desktop, web, and mobile.

## When to use
- You want agents to own recurring responsibilities (planned, designed, built, tested, reviewed on cloud machines) and surface PRs/decisions in Slack/desktop instead of interactive prompting.

## When to avoid
- You require a local-only IDE agent with no cloud execution of your repos, or fixed seat pricing instead of metered machine/token usage.

## Installation and setup
```bash
# Connect a Git provider and hire your first AutoBot from https://us1.vorflux.com (docs: https://vorflux.com/docs)
```

## Configuration and usage
Give an AutoBot a goal/KPI, tools/data sources, daily budget, and models per task; it works in its Slack channel and brings decisions for approval. Bring your own Claude/Codex plan or API keys, or use Vorflux credits.

## Limitations and trade-offs
- Costs are metered by machine size/hour and token rates per model, so spend depends on session length and model mix.
- White Glove forward-deployed team pricing is custom ('priced to the work').
- Autonomous cloud sessions with memory/context carried across runs traded against hourly machine billing (auto-stop after 4h idle) plus token costs depending on billing mode.

## Security and trust
- Sessions run your repos/services on Vorflux cloud machines with your integrations/skills in context; review connected-repo and credential scope before enabling AutoBots.
- Approvals happen in Slack/session UI; keep budgets as guardrails.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site describes Vorflux AutoBots, PR reviews, scheduled/event sessions, cloud e... | vorflux.com | 2026-12-12 |
| `ev-002` | Official pricing: prepaid credits, machine hours by size ($0.2117-$3.3868/hr), tokens a... | vorflux.com | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Vorflux in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here. Token prices per model change; the pricing page rate table is the source to re-check.
