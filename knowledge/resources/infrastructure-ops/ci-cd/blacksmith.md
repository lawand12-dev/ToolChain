---
schema_version: "2.0.0"
id: "tech:blacksmith"
record_revision: 1
kind: "cloud_service"
name: "Blacksmith"
aliases: []
summary: "Hosted high-performance CI runners for GitHub Actions that run workflows on faster vendor machines billed per minute of use."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "y-combinator", "ci-cd", "git", "workflows"]
maintainer:
  name: "Blacksmith"
  type: "company"
  url: "https://blacksmith.sh"
links:
  official_site: "https://blacksmith.sh"
  documentation: https://docs.blacksmith.sh/
  repository: null
  changelog: null
  pricing: "https://blacksmith.sh/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS billed per minute of runner usage per the official pricing page; exact per-minute rates are not pinned in this entry."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based pricing quoted on official page: $0.004 /min '
platforms: ["linux", "cloud"]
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
    - statement: "Your GitHub Actions pipelines are bottlenecked by runner speed/queue time and you can run jobs on external hosted runners."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Workflows require GitHub-hosted or fully self-hosted runners (compliance, network placement, specialized hardware), or must stay entirely in your own infrastructure."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Faster CI hardware without operating runners traded against per-minute vendor billing and jobs executing outside your cloud."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:github-actions"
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
    claim: "Official Blacksmith site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://blacksmith.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS billed per minute of runner usage per the official pricing page; exact per-minute rates are not pinned in this entry."
    source_url: "https://blacksmith.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Blacksmith as a Winter 2024 company."
    source_url: "https://www.ycombinator.com/companies/blacksmith"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:blacksmith: links.documentation (source: https://docs.blacksmith.sh/).'
    source_url: https://docs.blacksmith.sh/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:blacksmith: license.spdx (source: https://blacksmith.sh/pricing).'
    source_url: https://blacksmith.sh/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:blacksmith: pricing.tiers (source: https://www.blacksmith.sh/pricing).'
    source_url: https://www.blacksmith.sh/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact per-minute rates by machine type are not pinned here; check the official pricing page."
  - "Supported runner images/labels and compliance certifications are not verified in this entry."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["GitHub Actions runner integration"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Workflows remain in your GitHub repositories; historical runner performance/billing data is vendor-hosted"
---

# Blacksmith

## Overview
Blacksmith is a proprietary hosted CI service that provides high-performance runners for GitHub Actions workflows. Jobs flagged to run on Blacksmith execute on vendor-managed machines billed per minute, aiming to cut queue and execution time versus standard hosted runners.

## When to use
- Your GitHub Actions pipelines are bottlenecked by runner speed/queue time and you can run jobs on external hosted runners.

## When to avoid
- Workflows require GitHub-hosted or fully self-hosted runners (compliance, network placement, specialized hardware), or must stay entirely in your own infrastructure.

## Installation and setup
```bash
# Sign up at blacksmith.sh and connect your GitHub organization
# Install the Blacksmith GitHub app on the target repositories
# Point selected workflow jobs at Blacksmith runners (see blacksmith.sh docs)
```

## Configuration and usage
Workflow YAML selects the runner label/type; billing is per minute of use. Keep sensitive jobs on your existing runners until Blacksmith's environment terms are reviewed.

```
# In .github/workflows/*.yml, run the slow jobs on the
# Blacksmith runner label documented at blacksmith.sh,
# e.g.:
#   runs-on: blacksmith-ubuntu-latest   # verify exact label in docs
```

## Limitations and trade-offs
- Per-minute billing penalizes idle/inefficient jobs; long-running steps cost more than on flat-rate runners.
- Jobs execute on vendor machines: network access, secrets scope, and artifact handling need review per workflow.

## Security and trust
- Treat runner credentials like CI secrets: scope the GitHub app to required repos and audit which workflows can use Blacksmith runners.
- Never run production deploy jobs with cloud credentials on third-party runners without reviewing the trust boundary.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Blacksmith site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://blacksmith.sh | 2026-12-12 |
| `ev-002` | Proprietary SaaS billed per minute of runner usage per the official pricing page; exact per-minute rates are not pinned in this entry. | https://blacksmith.sh/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Blacksmith as a Winter 2024 company. | https://www.ycombinator.com/companies/blacksmith | 2026-12-12 |

**Unknowns:** Exact per-minute rates by machine type are not pinned here; check the official pricing page. Supported runner images/labels and compliance certifications are not verified in this entry.
