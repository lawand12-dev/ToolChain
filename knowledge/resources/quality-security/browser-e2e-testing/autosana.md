---
schema_version: "2.0.0"
id: "tech:autosana"
record_revision: 2
kind: "cloud_service"
name: "Autosana"
aliases: []
summary: "AI-powered E2E testing agents for mobile and web apps that run self-healing tests on cloud browsers, emulators, simulators, and real phones, with CLI/API/MCP automation."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["managed-saas", "browser-automation", "e2e-testing", "testing", "mobile", "ci-cd", "y-combinator"]
maintainer:
  name: "Autosana"
  type: "company"
  url: "https://autosana.ai"
links:
  official_site: "https://autosana.ai"
  documentation: https://docs.autosana.ai/introduction
  repository: null
  changelog: null
  pricing: "https://autosana.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free Starter with $25/mo plan credit ($100 with saved card), then usage at $0.03/AI step ($0.003 cached) and device-time rates; Team is $500/mo with $650 credit."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Starter"
      price_usd_month: 0
      summary: "$0 to start; $25/mo plan credit ($100 with saved card), $0.03 per AI step, 3 browser / 2 Android / 2 iOS slots."
    - name: "Team"
      price_usd_month: 500
      summary: "$500/month with $650 plan credit, 50 browser / 16 Android / 16 iOS slots and 5 real phone slots."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing, rates and slots; SSO, SOC 2 report, and dedicated forward-deployed engineer."
platforms: ["cloud", "browser", "ios", "android", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; no self-hosted edition is documented on the pricing page."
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
    - statement: "You want AI agents to author and run E2E flows across web browsers and mobile apps on cloud devices, with self-healing tests and no test code required."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want flows integrated into PRs and CI (GitHub PR bot, GitHub Actions, CLI/API/MCP) with run recordings."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You require fully self-hosted test execution with no cloud devices, or deterministic hand-written selectors only."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Agent-authored flows reduce maintenance, traded against per-AI-step and device-minute usage charges."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:cypress"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Autosana uses AI agents with self-healing tests on cloud browsers and devices, while Cypress is a JavaScript end-to-end testing framework running tests in a real browser."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["account_credentials", "app_builds", "test_secrets", "outbound_https"]
  trust_notes: "App builds, credentials, and test secrets flow through the hosted platform; Enterprise offers fixed IPs, SSO, and a SOC 2 report."
evidence:
  - id: "ev-001"
    claim: "Official site describes AI-powered E2E testing for mobile and web apps with self-healing tests, cloud devices, CLI/API/MCP, and real OTP handling."
    source_url: "https://autosana.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists Starter $0 ($25/mo credit), Team $500/mo, Enterprise custom, with $0.03/AI step and device-time rates."
    source_url: "https://autosana.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Autosana in the Summer 2025 batch."
    source_url: "https://www.ycombinator.com/companies/autosana"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:autosana: links.documentation (source: https://docs.autosana.ai/introduction).'
    source_url: https://docs.autosana.ai/introduction
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:autosana: license.spdx (source: https://autosana.ai/pricing).'
    source_url: https://autosana.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "CLI", "MCP"]
  auth_methods: ["account_login", "api_key"]
  regions_summary: null
  compliance_certifications: ["SOC 2 (Enterprise report)"]
  sla_uptime: null
  free_tier_limits: "$25/mo plan credit ($100 with a saved card), no credit card required to start"
  data_portability: "Tests-as-code flows live in your repo; run recordings and cloud device state are provider-hosted"
---

# Autosana

## Overview
Autosana is a hosted AI E2E testing platform for mobile and web apps. AI agents author and run flows on cloud browsers, Android emulators, iOS simulators, and real phones, with self-healing tests, cached replays, run recordings, and integrations for GitHub PRs, Slack, Linear, and Jira. Automation is exposed via CLI, API, and MCP so coding agents can write and run tests.

## When to use
- You want AI agents to author and run E2E flows across web browsers and mobile apps on cloud devices, with self-healing tests and no test code required.
- You want flows integrated into PRs and CI (GitHub PR bot, GitHub Actions, CLI/API/MCP) with run recordings.

## When to avoid
- You require fully self-hosted test execution with no cloud devices, or deterministic hand-written selectors only.

## Installation and setup
Start free on the Starter plan (no credit card required), then connect your app builds and browsers from the dashboard:

```bash
# Start at https://autosana.ai/pricing — Starter includes $25/mo plan credit
```

## Configuration and usage
Flows and suites live in your repo as tests-as-code; the CLI/API/MCP let your coding agent create and run them, with environments and secrets configured per flow. Usage is metered per AI step ($0.03, $0.003 cached) plus device time.

## Limitations and trade-offs
- Agent-authored flows reduce maintenance, traded against per-AI-step and device-minute usage charges.
- Plan credit does not carry over; usage past credit is prepaid or auto-reloaded.

## Security and trust
- App builds, credentials, and test secrets flow through the hosted platform; scope environments/secrets carefully.
- Enterprise adds fixed IPs, private network access, SSO, and a SOC 2 report.

## Version notes
- The hosted platform is `unversioned` here; no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AI E2E agents for mobile and web | autosana.ai | 2026-12-12 |
| `ev-002` | Starter $0, Team $500/mo, Enterprise custom | autosana.ai/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 company page | ycombinator.com/companies/autosana | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here.
