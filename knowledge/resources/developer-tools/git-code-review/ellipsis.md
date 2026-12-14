---
schema_version: "2.0.0"
id: "tech:ellipsis"
record_revision: 1
kind: "cloud_service"
name: "Ellipsis"
aliases: []
summary: "Hosted AI developer service that reviews pull requests, helps debug failures, and can propose fixes directly in the development workflow."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["managed-saas", "y-combinator", "code-review", "git", "coding-agent", "llm"]
maintainer:
  name: "Ellipsis"
  type: "company"
  url: "https://ellipsis.dev"
links:
  official_site: "https://ellipsis.dev"
  documentation: https://www.ellipsis.dev/docs
  repository: null
  changelog: null
  pricing: "https://ellipsis.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS priced on a usage-based model per the official pricing page; usage rates are not pinned in this entry."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: 5000
      summary: Support package; includes Slack support channel, guided onboarding, help building custom agents, and 48-hour first response time.
    - name: Advanced
      price_usd_month: 10000
      summary: Support package; includes Slack support channel, guided onboarding, help building custom agents, self-guided BYOC, help with BYOC deployments, security questionnaires and procurement, and 24-hour first response time.
    - name: Premier
      price_usd_month: 15000
      summary: Support package; includes Slack support channel, guided onboarding, help building custom agents, self-guided BYOC, help with BYOC deployments, security questionnaires and procurement, priority feature requests, and 4-hour first response tim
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
    - statement: "You want a hosted AI reviewer/debugger that works inside pull requests and can help turn findings into fixes."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You cannot grant a third-party service access to your repositories, or you need review tooling that runs entirely in your own infrastructure."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "In-workflow AI review and fix assistance traded against remote code access and usage-based billing that scales with PR volume."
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
    claim: "Official Ellipsis site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://ellipsis.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS priced on a usage-based model per the official pricing page; usage rates are not pinned in this entry."
    source_url: "https://ellipsis.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Ellipsis as a Winter 2024 company."
    source_url: "https://www.ycombinator.com/companies/ellipsis"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ellipsis: links.documentation (source: https://www.ellipsis.dev/docs).'
    source_url: https://www.ellipsis.dev/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ellipsis: license.spdx (source: https://ellipsis.dev/pricing).'
    source_url: https://ellipsis.dev/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:ellipsis: pricing.tiers (source: https://www.ellipsis.dev/pricing).'
    source_url: https://www.ellipsis.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact usage rates and included allowances are not pinned here; check the official pricing page."
  - "Data retention, training use, and compliance certifications are not verified in this entry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "GitHub App integration"]
  auth_methods: ["oauth2", "api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Code stays in your Git host; Ellipsis review/fix activity history is vendor-hosted and not portable as structured data"
---

# Ellipsis

## Overview
Ellipsis is a proprietary hosted AI service for the pull-request workflow: it reviews changes, investigates problems, and can suggest or apply fixes in the development flow. Teams connect it to their Git host and let it comment on or act within pull requests rather than running review tooling locally.

## When to use
- You want a hosted AI reviewer/debugger that works inside pull requests and can help turn findings into fixes.

## When to avoid
- You cannot grant a third-party service access to your repositories, or you need review tooling that runs entirely in your own infrastructure.

## Installation and setup
```bash
# Sign up at ellipsis.dev and connect your Git provider
# Install the Ellipsis app on the repositories to cover
# Enable it for pull requests in the dashboard
```

## Configuration and usage
Once installed, Ellipsis acts on pull requests from your Git host; scopes and behaviour are controlled from its dashboard per repository.

```
# No local install: connect the Git host app, then enable
# Ellipsis on the repositories whose pull requests it should handle.
```

## Limitations and trade-offs
- Usage-based pricing makes cost follow review/fix activity; set budgets and repository scope deliberately.
- AI-suggested fixes still need the same tests and human review as human-authored changes.

## Security and trust
- Scope the Git integration to the repositories that need it and audit the access it requests.
- Treat suggested fixes as untrusted contributions: run CI and require human approval before merge.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Ellipsis site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://ellipsis.dev | 2026-12-12 |
| `ev-002` | Proprietary SaaS priced on a usage-based model per the official pricing page; usage rates are not pinned in this entry. | https://ellipsis.dev/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Ellipsis as a Winter 2024 company. | https://www.ycombinator.com/companies/ellipsis | 2026-12-12 |

**Unknowns:** Exact usage rates and included allowances are not pinned here; check the official pricing page. Data retention, training use, and compliance certifications are not verified in this entry.
