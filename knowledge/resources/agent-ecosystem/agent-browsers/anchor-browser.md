---
schema_version: "2.0.0"
id: tech:anchor-browser
record_revision: 2
kind: cloud_service
name: Anchor Browser
aliases: []
summary: Cloud browser infrastructure for AI agents that provides hosted browser sessions with automation-ready controls for web tasks.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- managed-saas
- api-first
- browser-automation
maintainer:
  name: Anchor Browser
  type: company
  url: https://www.anchorbrowser.io
external_ids: {}
links:
  official_site: https://www.anchorbrowser.io
  documentation: https://docs.anchorbrowser.io
  repository: https://github.com/anchorbrowser/AnchorBrowser-SDK-Typescript
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "freemium"
  summary: "Free plan includes 5 credits/month; $2,000/mo tier includes 2,000 credits/month and up to 200 concurrent browsers, per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 5 credits per month; 0.1 credits per completed task; up to 5 concurrent browsers and up to 500 browser sessions.
    - name: Starter
      price_usd_month: 50
      summary: $50/month; 50 credits per month, then $1.00 per credit overage; 0.1 credits per completed task; up to 25 concurrent browsers.
    - name: Team
      price_usd_month: 500
      summary: $500/month; 500 credits per month, then $1.00 per credit overage; 0.1 credits per completed task; up to 50 concurrent browsers.
    - name: Growth
      price_usd_month: 2000
      summary: $2,000/month; 2,000 credits per month, then $1.00 per credit overage; 0.1 credits per completed task; up to 200 concurrent browsers.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; 500+ concurrent browsers; includes implementation support and a dedicated Slack support channel.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted cloud browser service for agent automation; exact limits and pricing tiers were not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agents need a hosted browser session without running and patching your own browser fleet.
    evidence_ids:
    - ev-002
  - statement: You want a browser-automation API that external agents or tools call remotely over HTTPS.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Browsing sessions must run only on infrastructure you operate; Anchor Browser sessions are vendor-hosted.
    evidence_ids:
    - ev-002
  - statement: You need deterministic local browser tests with no remote session or vendor dependency.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Vendor-hosted sessions make pricing, quotas, and session behaviour vendor-controlled and not pinned here.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:browserbase
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud browsers for agents; Anchor Browser and Browserbase differ in session APIs and surrounding infrastructure.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:hyperbrowser"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud browsers for agents; Anchor Browser and Hyperbrowser differ in session APIs and scraping features."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:puppeteer"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Anchor Browser sessions can be driven through standard browser automation interfaces such as Puppeteer over CDP."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - anchor_browser_api_key
  - outbound_https
  trust_notes: Treat web pages as untrusted prompt surface, scope API keys, and require confirmation before submissions or purchases made through hosted sessions.
evidence:
- id: ev-001
  claim: Official Anchor Browser site presents a cloud browser platform for AI agents and browser automation.
  source_url: https://www.anchorbrowser.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Anchor Browser documentation describes API-driven hosted browser sessions for automation workflows.
  source_url: https://docs.anchorbrowser.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free plan includes 5 credits/month; $2,000/mo tier includes 2,000 credits/month and up to 200 concurrent browsers, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.anchorbrowser.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact pricing, session limits, and supported regions were not pinned during this verification.
- SDK languages and package names were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
  - rest_http
  - sdk
  auth_methods:
  - api_key
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Anchor Browser

## Overview
Anchor Browser is cloud browser infrastructure for AI agents. Instead of self-hosting and operating a fleet of browsers, an agent creates a hosted browser session through the API, navigates and interacts with web pages there, and extracts results, while Anchor Browser operates the underlying browser infrastructure.

This record pins the hosted Anchor Browser service only, not a self-hosted browser or a general web-scraping API.

## When to use
- Your agents need a hosted browser session without running and patching your own browser fleet.
- You want a browser-automation API that external agents or tools call remotely over HTTPS.

## When to avoid
- Browsing sessions must run only on infrastructure you operate; Anchor Browser sessions are vendor-hosted.
- You need deterministic local browser tests with no remote session or vendor dependency.

## Installation and setup
No local server to run: create an Anchor Browser account and expose its API key to your agent runtime through environment configuration.

```bash
export ANCHOR_BROWSER_API_KEY=...  # set from your Anchor Browser account, never committed
```

## Configuration and usage
Create a hosted session through the official SDK or REST API, point the agent at the target page, and constrain what the agent may submit:

```text
create_session()  # via the official SDK or REST API documented by Anchor Browser
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, quotas, regions, and session limits were not pinned here, and self-hosting the browser fleet is not claimed.
- Hosted sessions add network latency and a vendor trust boundary for every page the agent opens.

## Security and trust
- Treat web pages as untrusted prompt surface, scope API keys, and require confirmation before submissions or purchases made through hosted sessions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Anchor Browser site presents a cloud browser platform for AI ag | Official primary source | 2026-12-11 |
| `ev-002` | Official Anchor Browser documentation describes API-driven hosted browse | Official docs/site | 2026-12-11 |

**Unknowns:** Exact pricing, session limits, and supported regions were not pinned during this verification.
