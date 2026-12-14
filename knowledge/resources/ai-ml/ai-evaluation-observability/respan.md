---
schema_version: "2.0.0"
id: "tech:respan"
record_revision: 1
kind: "cloud_service"
name: "Respan"
aliases: []
summary: "LLM observability service for tracing production AI application runs, tracking cost and latency, and evaluating output quality."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "y-combinator", "observability", "evaluation", "llm", "analytics"]
maintainer:
  name: "Respan"
  type: "company"
  url: "https://respan.ai"
links:
  official_site: "https://respan.ai"
  documentation: https://www.respan.ai/docs/documentation/overview
  repository: null
  changelog: null
  pricing: "https://respan.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS on a usage-based model with a free tier per the official pricing page; exact usage rates are not pinned in this entry."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; includes 100k logs, 1k scores, 5 datasets, 2 evaluators, 10 prompts, and unlimited seats in one workspace.
    - name: Team
      price_usd_month: 249
      summary: $249 per month billed monthly, or $199 per month billed yearly; includes 100k logs, 10k scores, 5 members, and unlimited datasets, evaluators, and prompts. Additional seats are $15 per member.
    - name: Enterprise
      price_usd_month: null
      summary: Custom priced; includes custom packages, volume discounts, custom SLAs, a dedicated support engineer, and HIPAA BAA.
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
    - statement: "You need production visibility into LLM calls - traces, cost, latency, and quality signals - without building your own tracing pipeline."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Prompts/responses cannot leave your infrastructure, or you only need offline framework-native tracing in your own stack."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Managed LLM tracing and evaluation traded against shipping prompt/response payloads to a vendor and usage-based metering."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:langfuse"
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
    claim: "Official Respan site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://respan.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS on a usage-based model with a free tier per the official pricing page; exact usage rates are not pinned in this entry."
    source_url: "https://respan.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Respan as a Winter 2024 company."
    source_url: "https://www.ycombinator.com/companies/respan"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:respan: links.documentation (source: https://www.respan.ai/docs/documentation/overview).'
    source_url: https://www.respan.ai/docs/documentation/overview
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:respan: license.spdx (source: https://respan.ai/pricing).'
    source_url: https://respan.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:respan: pricing.tiers (source: https://www.respan.ai/pricing).'
    source_url: https://www.respan.ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact usage rates and free-tier allowances are not pinned here; check the official pricing page."
  - "Supported instrumentation paths and compliance certifications are not verified in this entry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free tier available per the official pricing page (limits not pinned here)"
  data_portability: "Trace history is vendor-hosted; dashboards, alerts, and evaluations would need re-creation elsewhere"
---

# Respan

## Overview
Respan is a proprietary hosted LLM observability service. It traces production LLM application runs so teams can inspect prompts, responses, latency, and cost, and evaluate quality over live traffic. Instrumentation sends trace data to the hosted service from application code.

## When to use
- You need production visibility into LLM calls - traces, cost, latency, and quality signals - without building your own tracing pipeline.

## When to avoid
- Prompts/responses cannot leave your infrastructure, or you only need offline framework-native tracing in your own stack.

## Installation and setup
```bash
# Sign up at respan.ai and create a project
# Add the Respan tracing instrumentation/API key to your app
# Send a test run and verify traces appear in the dashboard
```

## Configuration and usage
Instrumentation is added in application code with the project API key; dashboards then show traces, costs, and evaluation results for production traffic.

```
# Set the project key from secret storage, e.g.:
# RESPAN_API_KEY=<project-api-key>
# Then run one request and confirm the trace in the dashboard
# before enabling broader rollout.
```

## Limitations and trade-offs
- Usage-based billing follows traced volume; high-traffic apps need sampling/budget decisions.
- Traces contain prompts and completions, so redaction and retention settings matter before production rollout.

## Security and trust
- Keep API keys in secret storage and scope projects per app/environment.
- Review what payload fields are sent (user data, prompts) and configure redaction/retention before enabling in production.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Respan site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://respan.ai | 2026-12-12 |
| `ev-002` | Proprietary SaaS on a usage-based model with a free tier per the official pricing page; exact usage rates are not pinned in this entry. | https://respan.ai/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Respan as a Winter 2024 company. | https://www.ycombinator.com/companies/respan | 2026-12-12 |

**Unknowns:** Exact usage rates and free-tier allowances are not pinned here; check the official pricing page. Supported instrumentation paths and compliance certifications are not verified in this entry.
