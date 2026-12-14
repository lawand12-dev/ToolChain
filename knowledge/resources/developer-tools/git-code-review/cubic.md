---
schema_version: "2.0.0"
id: "tech:cubic"
record_revision: 1
kind: "cloud_service"
name: "Cubic"
aliases: []
summary: "AI code-review service that reviews pull requests and CI, auto-fixes simple issues, and tracks review analytics per developer."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["managed-saas", "y-combinator", "code-review", "git", "llm"]
maintainer:
  name: "Cubic"
  type: "company"
  url: "https://cubic.dev"
links:
  official_site: "https://cubic.dev"
  documentation: https://docs.cubic.dev/ai-review/introduction
  repository: null
  changelog: null
  pricing: "https://cubic.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary SaaS billed per developer per month; Team is $40 and Pro is $99 on the official pricing page."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Team"
      price_usd_month: 40
      summary: "$40 per developer/month, billed monthly, with 40,000 reviewed lines per developer."
    - name: "Pro"
      price_usd_month: 99
      summary: "$99 per developer/month, billed monthly, with 80,000 reviewed lines per developer."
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
    - statement: "You want hosted AI PR and CI review with auto-fixes and per-developer review analytics, billed predictably per developer."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You cannot grant a third-party service access to your repositories, or you need self-hosted review tooling on your own runners."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Per-developer pricing and auto-fix assistance traded against remote code processing and line-allowance limits that large diffs consume."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:pr-agent"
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
    claim: "Official Cubic site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://cubic.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS billed per developer per month; Team is $40 and Pro is $99 on the official pricing page."
    source_url: "https://cubic.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Cubic as a Spring 2025 company."
    source_url: "https://www.ycombinator.com/companies/cubic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cubic: links.documentation (source: https://docs.cubic.dev/ai-review/introduction).'
    source_url: https://docs.cubic.dev/ai-review/introduction
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cubic: license.spdx (source: https://cubic.dev/pricing).'
    source_url: https://cubic.dev/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact feature differences between Team, Pro, and higher plans should be checked on the official pricing page."
  - "Data retention, training use, and compliance certifications are not verified in this entry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "GitHub App integration", "CLI"]
  auth_methods: ["oauth2", "api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Code stays in your Git host; review history and analytics are vendor-hosted and would need re-creation elsewhere"
---

# Cubic

## Overview
Cubic is a proprietary hosted AI code-review service for pull requests. It reviews pull requests and CI output, can auto-fix straightforward issues, and includes custom review agents and analytics. Reviews run from the connected Git host with plan-based allowances per developer.

## When to use
- You want hosted AI PR and CI review with auto-fixes and per-developer review analytics, billed predictably per developer.

## When to avoid
- You cannot grant a third-party service access to your repositories, or you need self-hosted review tooling on your own runners.

## Installation and setup
```bash
# Sign up at cubic.dev and connect your Git provider
# Install the Cubic app on the repositories to review
# Optionally use the cubic CLI for CLI reviews (see cubic.dev/pricing)
```

## Configuration and usage
Reviews are driven from your Git host once the app is installed; custom review agents and wiki context are configured in the Cubic dashboard.

```
# No local install required for hosted PR reviews.
# Enable Cubic on a repository, then open a pull request:
# cubic reviews the PR and comments on the Git host.
```

## Limitations and trade-offs
- Reviewed-line allowances per developer mean very large PRs consume plan quota faster.
- Auto-fixes need the same guardrails as any automated change: green CI and human approval.

## Security and trust
- Scope the Git app to specific repositories and review requested permissions before enabling.
- Keep merge authority with humans; let auto-fixes land only after required checks pass.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Cubic site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://cubic.dev | 2026-12-12 |
| `ev-002` | Proprietary SaaS billed per developer per month; Team is $40 and Pro is $99 on the official pricing page. | https://cubic.dev/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Cubic as a Spring 2025 company. | https://www.ycombinator.com/companies/cubic | 2026-12-12 |

**Unknowns:** Exact feature differences between Team, Pro, and higher plans should be checked on the official pricing page. Data retention, training use, and compliance certifications are not verified in this entry.
