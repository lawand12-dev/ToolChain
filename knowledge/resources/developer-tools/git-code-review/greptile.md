---
schema_version: "2.0.0"
id: "tech:greptile"
record_revision: 1
kind: "cloud_service"
name: "Greptile"
aliases: []
summary: "AI code review service that indexes a codebase and reviews pull requests in context to flag bugs and answer questions about the code."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["managed-saas", "y-combinator", "code-review", "git", "coding-agent", "llm"]
maintainer:
  name: "Greptile"
  type: "company"
  url: "https://greptile.com"
links:
  official_site: "https://greptile.com"
  documentation: https://www.greptile.com/docs/introduction
  repository: null
  changelog: null
  pricing: "https://greptile.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary SaaS with Free, Pro, and Enterprise plans on the official pricing page; per-plan prices are not pinned in this entry."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: 'Free tier: 1 active developer, 50 free credits per month, unlimited repositories'
    - name: Pro
      price_usd_month: null
      summary: Unlimited developers/agents, prepaid shared credits at $1 per credit, no seat fees; unlimited repositories, learning & custom context, Knowledge Base MCP, cross-repo context, team analytics, integrations
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing: everything in Pro plus self-hosted deployment, SSO/SAML, role-based access, enterprise integrations, security/compliance reviews, dedicated Slack support, custom invoicing'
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
    - statement: "You want AI pull-request review grounded in whole-repository context, not just diff-local comments, on a hosted service."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You cannot grant a third-party service read access to your repositories, or you need a fully self-hosted review runner."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Repository-aware reviews traded against sending source code to a proprietary hosted service and per-plan limits."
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
    claim: "Official Greptile site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://greptile.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS with Free, Pro, and Enterprise plans on the official pricing page; per-plan prices are not pinned in this entry."
    source_url: "https://greptile.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Greptile as a Winter 2024 company."
    source_url: "https://www.ycombinator.com/companies/greptile"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:greptile: links.documentation (source: https://www.greptile.com/docs/introduction).'
    source_url: https://www.greptile.com/docs/introduction
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:greptile: pricing.tiers (source: https://greptile.com/pricing).'
    source_url: https://greptile.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact Free/Pro seat and review limits are not pinned here; check the official pricing page."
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
  data_portability: "Reviews and Q&A live in the vendor service; code itself stays in your Git host, but review history needs re-creation elsewhere"
---

# Greptile

## Overview
Greptile is a proprietary hosted AI code-review service for pull requests. It indexes a repository so reviews can reference surrounding code, callers, and conventions instead of only the changed lines, and posts review comments on pull requests. It also answers questions about the codebase from the same indexed context.

## When to use
- You want AI pull-request review grounded in whole-repository context, not just diff-local comments, on a hosted service.

## When to avoid
- You cannot grant a third-party service read access to your repositories, or you need a fully self-hosted review runner.

## Installation and setup
```bash
# Sign up at greptile.com and connect your Git provider
# Install the Greptile app on the repositories to review
# Enable reviews on the target repositories (dashboard toggle)
```

## Configuration and usage
After connecting, reviews are triggered from pull requests; no local install is required. Configuration (rules, ignored paths) is managed in the Greptile dashboard for each repository.

```
# Pull-request reviews run automatically once the app is installed
# on a repository; adjust review rules in the Greptile dashboard
# for that repository.
```

## Limitations and trade-offs
- Repository indexing means the vendor processes source code remotely; confirm retention and training-use terms before enabling on sensitive repos.
- Review quality depends on the indexed context and plan limits; large monorepos may need path exclusions to keep reviews focused.

## Security and trust
- Grant the GitHub/Git app the narrowest repository scope available and review its permissions like any code-access integration.
- Keep it as an advisory reviewer: require human approval and passing CI before merge.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Greptile site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://greptile.com | 2026-12-12 |
| `ev-002` | Proprietary SaaS with Free, Pro, and Enterprise plans on the official pricing page; per-plan prices are not pinned in this entry. | https://greptile.com/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Greptile as a Winter 2024 company. | https://www.ycombinator.com/companies/greptile | 2026-12-12 |

**Unknowns:** Exact Free/Pro seat and review limits are not pinned here; check the official pricing page. Data retention, training use, and compliance certifications are not verified in this entry.
