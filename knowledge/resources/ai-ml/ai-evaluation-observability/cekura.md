---
schema_version: "2.0.0"
id: "tech:cekura"
record_revision: 1
kind: "cloud_service"
name: "Cekura"
aliases: []
summary: "Testing and monitoring platform for AI voice agents that simulates production-style calls and monitors live conversations for quality."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "y-combinator", "evaluation", "observability", "testing", "llm", "free-tier"]
maintainer:
  name: "Cekura"
  type: "company"
  url: "https://cekura.ai"
links:
  official_site: "https://cekura.ai"
  documentation: https://docs.cekura.ai/documentation/introduction
  repository: null
  changelog: null
  pricing: "https://cekura.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary SaaS priced per voice testing minute and monitored call; pay-as-you-go seats are $30/month after the first free user and Startup is $500/month, per the official pricing page."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Pay as you go (per additional seat)"
      price_usd_month: 30
      summary: "$30/month per additional seat after the first free user; usage billed per minute/call."
    - name: "Startup"
      price_usd_month: 500
      summary: "$500/month with included testing minutes and monitored calls."
platforms: ["browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted proprietary SaaS; service rolls continuously and is recorded as unversioned."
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
    - statement: "You ship a voice agent and need simulated-call testing plus monitoring of live conversations rather than chat-only evaluation."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Your product is text-only chat with no voice channel, or you cannot send call audio/transcripts to a third-party service."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Voice-specific simulation and monitoring traded against per-minute/per-call usage costs and sending conversation data to a vendor."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:langsmith"
    relation: "alternative_to"
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Treat the vendor integration as a production trust boundary: scope credentials per app/environment, keep keys in secret storage, and review data sent to the service."
evidence:
  - id: "ev-001"
    claim: "Official Cekura site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://cekura.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS priced per voice testing minute and monitored call; pay-as-you-go seats are $30/month after the first free user and Startup is $500/month, per the official pricing page."
    source_url: "https://cekura.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Cekura as a Fall 2024 company."
    source_url: "https://www.ycombinator.com/companies/cekura-ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cekura: links.documentation (source: https://docs.cekura.ai/documentation/introduction).'
    source_url: https://docs.cekura.ai/documentation/introduction
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cekura: license.spdx (source: https://cekura.ai/pricing).'
    source_url: https://cekura.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact included credits/minutes per plan change over time; check the official pricing page."
  - "Compliance certifications beyond pricing-page claims are not independently verified here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "MCP"]
  auth_methods: ["api_token", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "First user free on pay-as-you-go; 300 free credits to start per the pricing page"
  data_portability: "Evaluations and call records are vendor-hosted; reports are downloadable, but scenario configuration needs re-creation elsewhere"
---

# Cekura

## Overview
Cekura is a proprietary hosted platform for testing and monitoring AI voice agents. It simulates production-like voice conversations, evaluates them against metrics, and monitors live calls for quality regressions and alerts. Access is via dashboard, API, and MCP per its pricing page.

## When to use
- You ship a voice agent and need simulated-call testing plus monitoring of live conversations rather than chat-only evaluation.

## When to avoid
- Your product is text-only chat with no voice channel, or you cannot send call audio/transcripts to a third-party service.

## Installation and setup
```bash
# Sign up at cekura.ai (first user free on pay-as-you-go)
# Create a project and connect your voice agent endpoint
# Run a first simulated call from the dashboard
```

## Configuration and usage
Projects, scenarios, and metrics are configured in the dashboard; usage is metered per voice testing minute and monitored call, with seats beyond the first billed monthly on pay-as-you-go.

```
# Configure a simulation scenario for your agent in the
# dashboard, run it, then review metrics and transcripts.
# Monitor live calls by enabling production monitoring
# for the connected agent.
```

## Limitations and trade-offs
- Costs scale with minutes tested and calls monitored; production monitoring of high call volumes needs budget controls.
- Voice evaluation depends on simulated personas/scenarios - coverage gaps in scenarios are coverage gaps in testing.

## Security and trust
- Call audio and transcripts are sensitive: confirm retention, BAA/DPA terms (plan-dependent per the pricing page), and redaction before enabling monitoring.
- Enterprise lists VPC/on-prem, SSO/SCIM, and audit logs; lower plans should be treated as standard vendor SaaS.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Cekura site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://cekura.ai | 2026-12-12 |
| `ev-002` | Proprietary SaaS priced per voice testing minute and monitored call; pay-as-you-go seats are $30/month after the first free user and Startup is $500/month, per the official pricing page. | https://cekura.ai/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Cekura as a Fall 2024 company. | https://www.ycombinator.com/companies/cekura-ai | 2026-12-12 |

**Unknowns:** Exact included credits/minutes per plan change over time; check the official pricing page. Compliance certifications beyond pricing-page claims are not independently verified here.
