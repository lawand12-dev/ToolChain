---
schema_version: "2.0.0"
id: "tech:revyl"
record_revision: 2
kind: "cloud_service"
name: "Revyl"
aliases: []
summary: "Cloud development and testing platform for iOS, Android, web, and macOS with cloud devices/builds, agent-run verification, and a shared monthly device-minute allowance."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["managed-saas", "browser-automation", "e2e-testing", "testing", "mobile", "ci-cd", "y-combinator"]
maintainer:
  name: "Revyl"
  type: "company"
  url: "https://revyl.com"
links:
  official_site: "https://revyl.com"
  documentation: "https://docs.revyl.com/welcome"
  repository: null
  changelog: "https://revyl.com/changelog/"
  pricing: "https://revyl.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free plan with up to 1,200 device-minutes/mo; Pro has no monthly fee and charges $0.075/min on iOS/Android ($0.05/min web/macOS agent sessions) after free minutes."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; up to 1,200 free device minutes/mo, 2 devices at once, cloud builds from free minutes."
    - name: "Pro"
      price_usd_month: 0
      summary: "No monthly fee; $0.075/device-min on iOS/Android and $0.05/min for web/macOS agent sessions after free minutes, 10 devices at once."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom volume pricing, unlimited devices, SOC 2 Type II/HIPAA, SAML SSO/SCIM, AWS PrivateLink."
platforms: ["cloud", "browser", "ios", "android", "macos", "linux", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; Enterprise can run dedicated instances/runners."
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
    - statement: "You want cloud iOS/Android/web/macOS devices for builds, development, and agent-run tests from one platform and allowance."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You need CLI/API/CI access to verify every change on the runtime it ships to, with Atlas maps of screens and flows."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You require a fully self-hosted device lab with no vendor cloud, or only local simulator testing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One shared free-minute allowance covers AI usage, builds, and sessions, traded against per-minute overage charges past the allowance."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:browserstack"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Revyl provides cloud devices and builds for iOS, Android, web and macOS development and testing, while BrowserStack runs cross-browser and mobile tests on real browsers and devices via hosted grids."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["account_credentials", "app_builds", "outbound_https"]
  trust_notes: "Code and builds run on vendor cloud runtimes; Enterprise offers dedicated instances, SAML SSO/SCIM, and SOC 2 Type II / HIPAA compliance."
evidence:
  - id: "ev-001"
    claim: "Official site describes Build/Develop/Verify workflows on cloud iOS, Android, web, and macOS runtimes with CLI, API, and CI."
    source_url: "https://revyl.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists Free $0 (1,200 device-minutes/mo), Pro pay-as-you-go $0.075/min iOS/Android, and Enterprise custom."
    source_url: "https://revyl.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Revyl in the Fall 2024 batch."
    source_url: "https://www.ycombinator.com/companies/revyl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:revyl: license.spdx (source: https://revyl.com/pricing).'
    source_url: https://revyl.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "CLI"]
  auth_methods: ["account_login", "api_key", "saml_sso"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II", "HIPAA (Enterprise)"]
  sla_uptime: null
  free_tier_limits: "Up to 1,200 free device minutes every month; 2 devices at once"
  data_portability: "App builds and Atlas maps are provider-hosted; code stays in your repos via CLI/API"
---

# Revyl

## Overview
Revyl is a cloud development and testing platform: cloud builds for iOS, Android, and web, live cloud devices and macOS workspaces for development, and agent-run tests that verify every change. AI usage, builds, and agent session time draw from one shared monthly allowance, with up to 1,200 free device minutes per month on the Free plan.

## When to use
- You want cloud iOS/Android/web/macOS devices for builds, development, and agent-run tests from one platform and allowance.
- You need CLI/API/CI access to verify every change on the runtime it ships to, with Atlas maps of screens and flows.

## When to avoid
- You require a fully self-hosted device lab with no vendor cloud, or only local simulator testing.

## Installation and setup
Start free, then use the CLI/API/CI integrations from the docs:

```bash
# Start free at https://revyl.com/pricing — 1,200 device-minutes/mo included
```

## Configuration and usage
Run builds and agent sessions on cloud runtimes; iOS/Android draw $0.075/min and web/macOS agent sessions $0.05/min after free minutes on Pro, with no seat fees and unlimited developers/agents.

## Limitations and trade-offs
- One shared free-minute allowance covers AI usage, builds, and sessions, traded against per-minute overage charges past the allowance.
- Free is capped at 2 devices at once (10 on Pro).

## Security and trust
- Code and builds run on vendor cloud runtimes; shared capacity isolates each slot and cleans up between jobs per the pricing FAQ.
- Enterprise adds dedicated instances/runners, SAML SSO/SCIM, AWS PrivateLink, and SOC 2 Type II / HIPAA compliance.

## Version notes
- The hosted platform is `unversioned` here; no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cloud devices/builds/verify platform | revyl.com | 2026-12-12 |
| `ev-002` | Free 1,200 min/mo, Pro $0.075/min, Enterprise custom | revyl.com/pricing | 2026-12-12 |
| `ev-003` | YC Fall 2024 company page | ycombinator.com/companies/revyl | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here.
