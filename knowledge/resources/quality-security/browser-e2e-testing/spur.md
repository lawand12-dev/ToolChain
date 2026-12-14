---
schema_version: "2.0.0"
id: "tech:spur"
record_revision: 2
kind: "cloud_service"
name: "Spur"
aliases: []
summary: "AI QA validation infrastructure where natural-language test intents run as agentic end-to-end tests across web, iOS and Android on vendor-hosted browsers and real devices, with no codebase access."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["managed-saas", "e2e-testing", "browser-automation", "testing", "y-combinator"]
maintainer:
  name: "Spur"
  type: "company"
  url: "https://www.spurtest.com"
links:
  official_site: "https://www.spurtest.com"
  documentation: "https://docs.spurtest.com"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Agentic QA platform sold as annual test-run-volume plans quoted via Book a Demo per the official homepage FAQ; no public plan amounts are listed (official /pricing returns 404)."
  status: "unknown"
  evidence_ids: ["ev-001","ev-005"]
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: Annual volume-based plans quoted via demo; amount genuinely not listed on official pages checked, so null.
platforms: ["browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted validation service rolls continuously; service license recorded as unknown."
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
    - statement: "You validate web/mobile user journeys but selector-based suites break on UI changes, and you want intent written in plain English executed by agents on hosted browsers/real devices."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You need pre-merge, pre-release or always-on production validation without Spur accessing your codebase (it tests deployed URLs/app builds)."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You require code-defined tests running in your own CI/device farm, or deterministic selector-level control over every step."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Intent tests that adapt to UI changes with video/step evidence, traded against agent nondeterminism, vendor-hosted execution and demo-based pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:autosana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Spur runs natural-language test intents as agentic end-to-end tests on hosted browsers and real devices, while Autosana runs self-healing AI E2E tests on cloud browsers, emulators and real phones."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "deployed_url_or_app_build", "test_accounts", "outbound_network"]
  trust_notes: "Spur states it never needs codebase access and runs sessions in isolation; provide least-privilege test accounts, whitelist egress IPs only if your bot protection requires it, and note the homepage FAQ claims SOC 2 Type II with configurable retention/deletion."
evidence:
  - id: "ev-001"
    claim: "Official Spur site presents validation infrastructure with agentic testing across web and native mobile (iOS/Android real devices), triggered pre-merge, pre-release, at launch and always-on; pricing is via Book a Demo annual plans by run volume."
    source_url: "https://www.spurtest.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official documentation describes Spur as an AI QA engineer: plain-English steps, no selectors or code, no codebase access, testing deployed URLs/app builds from Spur cloud with per-step pass/fail evidence."
    source_url: "https://docs.spurtest.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC directory lists Spur as Summer 2024, Active, building validation infrastructure where specialized agents test the real product (functional, visual, content, iOS/Android, accessibility/compliance)."
    source_url: "https://www.ycombinator.com/companies/spur"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:spur: license.spdx (source: https://www.spurtest.com).'
    source_url: https://www.spurtest.com
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to enterprise from official pricing page (source: https://www.spurtest.com/). Spur homepage FAQ fetched this session states under ''How does pricing work?'': ''Annual plans based on test-run volume - not per seat... Bo…'
    source_url: https://www.spurtest.com/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "No public pricing tiers were pinned (homepage: annual plans by test-run volume, Book a Demo for a quote), so pricing model is recorded as unknown."
  - "Exact API/MCP auth surface beyond docs/homepage mentions of API-triggered runs and an MCP interface was not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "MCP"]
  auth_methods: ["api_key"]
  regions_summary: "Tests can run from multiple countries/regions with traffic exiting from each location (per homepage); exact region list was not pinned here"
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: "99.9% uptime claimed on the official homepage"
  free_tier_limits: null
  data_portability: "Tests are natural-language intents plus run evidence (video/screenshots/console/network logs) hosted by Spur; they do not convert into portable Playwright/Selenium scripts"
---

# Spur

## Overview
Spur is AI QA validation infrastructure: you describe a user journey in plain English and Spur's agents execute it like a real user on vendor-hosted browsers and real iOS/Android devices, reporting per-step pass/fail with screenshots, video and agent reasoning. There are no selectors or code and Spur never accesses your codebase — it tests deployed URLs or uploaded app builds from its own cloud, across functional, visual, localization, accessibility and AI-feature checks.

## When to use
- You validate web/mobile user journeys but selector-based suites break on UI changes, and you want intent written in plain English executed by agents on hosted browsers/real devices.
- You need pre-merge, pre-release or always-on production validation without Spur accessing your codebase (it tests deployed URLs/app builds).

## When to avoid
- You require code-defined tests running in your own CI/device farm, or deterministic selector-level control over every step.

## Installation and setup
Sign in, invite your team, add the site/app to test, and write a first short test (three to five plain-English steps) from the dashboard; no local install is described in the docs:

```bash
# Hosted service: create a workspace at https://www.spurtest.com (Book a Demo / app login), add your deployed URL or app build, write intent steps in plain English.
```

## Configuration and usage
Organize tests into folders/suites/Test Plans, schedule plans (or trigger on pull requests/releases via GitHub Actions checks), and teach Spur which warnings are expected so cosmetic noise stops failing runs. Logged-in flows use test accounts; bot-protected sites may need Spur's static egress IPs whitelisted.

## Limitations and trade-offs
- Agent execution adapts to pop-ups/promos and UI changes, but pass/fail ultimately rests on agent judgment over screenshots/DOM, so review flagged steps and evidence.
- Pricing is annual by test-run volume via demo quote (no per-seat list price pinned), and tests live as hosted intents rather than portable code.

## Security and trust
- Spur tests from the outside like a real user and states SOC 2 Type II compliance with configurable retention/deletion and isolated sessions.
- Use disposable test accounts, never production credentials with real user data, and agree IP-whitelisting/analytics User-Agent filtering with your security team.

## Version notes
- The hosted service is `unversioned` here; no pinned release version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Validation infrastructure across web/mobile; annual run-volume plans via Book a Demo. | spurtest.com | 2026-12-12 |
| `ev-002` | Docs: plain-English AI QA engineer, no selectors/code or codebase access, per-step evidence. | docs.spurtest.com | 2026-12-12 |
| `ev-003` | YC Summer 2024 listing for agentic validation infrastructure. | ycombinator.com/companies/spur | 2026-12-12 |

**Unknowns:** No public pricing tiers were pinned (homepage: annual plans by test-run volume, Book a Demo for a quote), so pricing model is recorded as unknown. Exact API/MCP auth surface beyond docs/homepage mentions of API-triggered runs and an MCP interface was not pinned here.
