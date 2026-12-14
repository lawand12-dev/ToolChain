---
schema_version: "2.0.0"
id: "tech:coval"
record_revision: 1
kind: "cloud_service"
name: "Coval"
aliases: []
summary: "Evaluation platform for voice and chat agents that simulates conversations, monitors production traces, and supports human review."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "y-combinator", "evaluation", "observability", "testing", "llm"]
maintainer:
  name: "Coval"
  type: "company"
  url: "https://coval.dev"
links:
  official_site: "https://coval.dev"
  documentation: https://docs.coval.ai/welcome
  repository: null
  changelog: null
  pricing: "https://coval.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary SaaS billed monthly by plan: Starter is $100/month, Growth is $500/month, and Enterprise starts at $4,500/month, per the official pricing page."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Starter"
      price_usd_month: 100
      summary: "$100/month with 100 simulation minutes and 3,000 upload minutes per month."
    - name: "Growth"
      price_usd_month: 500
      summary: "$500/month with 1,000 simulation minutes and 30,000 upload minutes per month."
    - name: "Enterprise"
      price_usd_month: 4500
      summary: "Starting at $4,500/month with custom simulation and upload minutes."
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
    - statement: "You need simulated voice/chat agent evaluations plus production trace monitoring and human review in one hosted platform."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only evaluate text models offline, or you cannot send traces/conversation data to a third-party service."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Simulation-plus-observability breadth traded against plan-based minute allowances and vendor hosting of conversation data."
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
    claim: "Official Coval site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://coval.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS billed monthly by plan: Starter is $100/month, Growth is $500/month, and Enterprise starts at $4,500/month, per the official pricing page."
    source_url: "https://coval.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Coval as a Summer 2024 company."
    source_url: "https://www.ycombinator.com/companies/coval"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:coval: links.documentation (source: https://docs.coval.ai/welcome).'
    source_url: https://docs.coval.ai/welcome
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:coval: license.spdx (source: https://coval.dev/pricing).'
    source_url: https://coval.dev/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Overage rates and current plan limits should be re-checked on the official pricing page before budgeting."
  - "Independent verification of compliance certifications is out of scope for this entry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "CLI", "MCP"]
  auth_methods: ["api_token", "sso"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II", "HIPAA", "GDPR"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Traces and evaluations are vendor-hosted; scenarios and metrics configuration would need re-creation on another platform"
---

# Coval

## Overview
Coval is a proprietary hosted evaluation platform for voice and chat agents. It simulates agent conversations at scale, monitors production traces, and provides human-review queues and observability dashboards. It exposes REST API, CLI, and MCP surfaces, with compliance claims (SOC 2 Type II, HIPAA, GDPR) listed on its pricing page.

## When to use
- You need simulated voice/chat agent evaluations plus production trace monitoring and human review in one hosted platform.

## When to avoid
- You only evaluate text models offline, or you cannot send traces/conversation data to a third-party service.

## Installation and setup
```bash
# Sign up at app.coval.dev and create a project
# Connect your agent via API/CLI or upload traces
# Define simulation scenarios and metrics per call
```

## Configuration and usage
Plans meter simulation minutes and uploaded minutes; API, CLI, MCP, and skills are included across plans per the pricing page, with higher rate limits on Growth and Enterprise.

```
# Upload traces or define simulations for your agent from
# the dashboard or CLI, then review per-call metrics and
# route low-confidence cases to human review queues.
```

## Limitations and trade-offs
- Minute-based allowances (simulation vs upload) are separate meters; high-volume monitoring can exhaust the cheaper plan quickly.
- Simulation coverage is only as good as personas/scenarios; biased scenario sets produce biased scores.

## Security and trust
- Conversation traces can contain personal data: use the pricing page's compliance claims as a starting point and confirm DPA/retention terms contractually.
- Enterprise adds SAML SSO, SCIM, IP allowlisting, and data-residency options; starter plans rely on basic RBAC.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Coval site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://coval.dev | 2026-12-12 |
| `ev-002` | Proprietary SaaS billed monthly by plan: Starter is $100/month, Growth is $500/month, and Enterprise starts at $4,500/month, per the official pricing page. | https://coval.dev/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Coval as a Summer 2024 company. | https://www.ycombinator.com/companies/coval | 2026-12-12 |

**Unknowns:** Overage rates and current plan limits should be re-checked on the official pricing page before budgeting. Independent verification of compliance certifications is out of scope for this entry.
