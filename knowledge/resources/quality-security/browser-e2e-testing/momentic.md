---
schema_version: "2.0.0"
id: "tech:momentic"
record_revision: 1
kind: "cloud_service"
name: "Momentic"
aliases: []
summary: "AI-native end-to-end testing platform that authors and runs browser and mobile tests from natural-language steps with self-healing checks."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["managed-saas", "y-combinator", "e2e-testing", "testing", "browser-automation", "free-tier", "llm", "mcp"]
maintainer:
  name: "Momentic"
  type: "company"
  url: "https://momentic.ai"
links:
  official_site: "https://momentic.ai"
  documentation: https://momentic.ai/docs
  repository: null
  changelog: null
  pricing: "https://momentic.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Usage-based freemium pricing: Free is $0 with $50 of monthly usage and Scale is $500/month with $500 of included usage, per the official pricing page."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month with $50 of included usage each month; no credit card required."
    - name: "Scale"
      price_usd_month: 500
      summary: "$500/month with $500 of included usage each month."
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
    - statement: "You want AI-authored end-to-end tests in hosted browsers/devices without building and maintaining your own browser grid."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need tests to run fully offline or on your own infrastructure only, or you require deterministic selector-only tests with no AI steps."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Hosted AI test authoring and device coverage traded against usage-metered billing and vendor-managed test execution."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:playwright"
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
    claim: "Official Momentic site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://momentic.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Usage-based freemium pricing: Free is $0 with $50 of monthly usage and Scale is $500/month with $500 of included usage, per the official pricing page."
    source_url: "https://momentic.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Momentic as a Winter 2024 company."
    source_url: "https://www.ycombinator.com/companies/momentic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:momentic: links.documentation (source: https://momentic.ai/docs).'
    source_url: https://momentic.ai/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:momentic: license.spdx (source: https://momentic.ai/pricing).'
    source_url: https://momentic.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Current per-step and per-minute usage rates should be checked on the official pricing page before budgeting at scale."
  - "Data retention beyond plan defaults and deployment regions are not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "MCP"]
  auth_methods: ["oauth2", "api_token", "sso"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type 2"]
  sla_uptime: null
  free_tier_limits: "$50 of usage each month on the Free plan"
  data_portability: "Test definitions are editor-managed in the vendor service; exporting suites to framework-native code requires re-authoring"
---

# Momentic

## Overview
Momentic is a proprietary hosted AI QA platform for end-to-end tests. Tests are authored in natural language and run in hosted browsers and mobile emulators/simulators, with AI locators, step generation, failure classification, and self-healing options. It integrates with CI and GitHub/GitLab, and is billed from a monthly usage balance rather than per-seat pricing.

## When to use
- You want AI-authored end-to-end tests in hosted browsers/devices without building and maintaining your own browser grid.

## When to avoid
- You need tests to run fully offline or on your own infrastructure only, or you require deterministic selector-only tests with no AI steps.

## Installation and setup
```bash
# Start free at momentic.ai (no credit card required)
# Follow the web quickstart to save and run a first check:
# https://momentic.ai/docs/quickstart/web
```

## Configuration and usage
Tests are created in the Momentic editor (natural-language steps) and run on hosted browsers or in CI; the same usage balance meters steps, hosted runtime, and AI features.

```
# Create a test from a plain-English step in the editor, then
# run it in a hosted browser or wire the CI integration so
# suites run on every change (see the Momentic quickstart).
```

## Limitations and trade-offs
- Usage is metered in dollars across steps, hosted browsers/devices, and AI features; heavy suites draw the balance down quickly.
- AI-generated steps and auto-healing can mask real regressions if recovery is enabled without strict assertions.

## Security and trust
- Test credentials used by hosted runs leave your network: use dedicated low-privilege test accounts and avoid production secrets.
- Enterprise adds SAML SSO, SCIM, and audit logs per the pricing page; verify the trust terms before testing sensitive flows.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Momentic site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://momentic.ai | 2026-12-12 |
| `ev-002` | Usage-based freemium pricing: Free is $0 with $50 of monthly usage and Scale is $500/month with $500 of included usage, per the official pricing page. | https://momentic.ai/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Momentic as a Winter 2024 company. | https://www.ycombinator.com/companies/momentic | 2026-12-12 |

**Unknowns:** Current per-step and per-minute usage rates should be checked on the official pricing page before budgeting at scale. Data retention beyond plan defaults and deployment regions are not pinned here.
