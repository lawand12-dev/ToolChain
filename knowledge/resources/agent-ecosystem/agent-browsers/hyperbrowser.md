---
schema_version: "2.0.0"
id: tech:hyperbrowser
record_revision: 2
kind: cloud_service
name: Hyperbrowser
aliases: []
summary: Cloud browser API for AI agents providing managed browser sessions, scraping and automation endpoints without self-hosted browser fleets.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- managed-saas
- api-first
- browser-automation
- web-scraping
maintainer:
  name: Hyperbrowser
  type: company
  url: https://www.hyperbrowser.ai
external_ids: {}
links:
  official_site: https://www.hyperbrowser.ai
  documentation: https://docs.hyperbrowser.ai
  repository: https://github.com/hyperbrowserai/python-sdk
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
  summary: "Free plan $0 with 5,000 credits; Startup at $30 and Scale $100/month with 100,000 credits, Enterprise on request; browser usage $0.10/hour, per official pricing page."
  status: verified
  tiers:
    - name: Startup
      price_usd_month: 30
      summary: $30 per month; includes $30 in usage (30,000 credits) each month for all four products, 25 concurrent sessions, and 30 days of data retention.
    - name: Scale
      price_usd_month: 100
      summary: $100 per month; includes $100 in usage (100,000 credits) each month for all four products, 100 concurrent sessions, and 30 days of data retention.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing and capacity, with volume pricing; custom credit allocations for all four products, 1,000+ concurrent sessions, and 180+ days of data retention.
    - name: Free
      price_usd_month: 0
      summary: $0 to start; 5,000 credits included across all four products, 1 concurrent session, and 7 days of data retention.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted cloud browser API for agents and scrapers; exact pricing tiers and limits were not pinned here.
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
  - statement: Your agents need managed browser sessions without operating browser infrastructure themselves.
    evidence_ids:
    - ev-002
  - statement: You need cloud browser, scraping, or automation endpoints callable from your agent code over HTTPS.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Browser sessions must run only on infrastructure you operate; Hyperbrowser sessions are vendor-hosted.
    evidence_ids:
    - ev-002
  - statement: Page content must never leave your environment for a vendor cloud browser, for privacy or compliance reasons.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Vendor-hosted sessions make pricing, quotas, and anti-bot behaviour vendor-controlled and not pinned here.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:browserbase
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud browser sessions for agents; Hyperbrowser and Browserbase differ in APIs, scraping features, and pricing.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:anchor-browser"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud browser sessions for agents; Hyperbrowser and Anchor Browser differ in session APIs and scraping features."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:browserless"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide hosted browsers for automation; Hyperbrowser focuses on managed agent browser sessions, Browserless centres HTTP and WebSocket browser endpoints with self-hosting."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - hyperbrowser_api_key
  - outbound_https
  trust_notes: Treat web pages as untrusted prompt surface, scope API keys to least privilege, and require confirmation before purchases or submissions.
evidence:
- id: ev-001
  claim: Official Hyperbrowser site presents Hyperbrowser as a cloud browser platform for AI agents and automation.
  source_url: https://www.hyperbrowser.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Hyperbrowser documentation describes managed browser sessions and APIs for automation and scraping workflows.
  source_url: https://docs.hyperbrowser.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free plan $0 with 5,000 credits; Startup at $30 and Scale $100/month with 100,000 credits, Enterprise on request; browser usage $0.10/hour, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.hyperbrowser.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact pricing, free-tier limits, and session quotas were not pinned during this verification.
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

# Hyperbrowser

## Overview
Hyperbrowser is a cloud browser API for AI agents and automation. Client code creates managed browser sessions through Hyperbrowser APIs instead of running browser fleets locally, then navigates, extracts, or automates web pages in the hosted sessions.

This record pins the hosted Hyperbrowser API only; it does not claim a self-hosted browser product.

## When to use
- Your agents need managed browser sessions without operating browser infrastructure themselves.
- You need cloud browser, scraping, or automation endpoints callable from your agent code over HTTPS.

## When to avoid
- Browser sessions must run only on infrastructure you operate; Hyperbrowser sessions are vendor-hosted.
- Page content must never leave your environment for a vendor cloud browser, for privacy or compliance reasons.

## Installation and setup
No local server to run: create a Hyperbrowser account and expose its API key to your agent runtime through environment configuration.

```bash
export HYPERBROWSER_API_KEY=...  # set from your Hyperbrowser account, never committed
```

## Configuration and usage
Create a session through the official SDK or REST API, run the browser task, and keep write actions behind confirmation:

```text
create_session()  # via the official SDK or REST API documented by Hyperbrowser
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, quotas, and regions were not pinned here, and self-hosting is not claimed.
- Scraping and automation outcomes depend on target-site defences, so retries and extraction validation still matter.

## Security and trust
- Treat web pages as untrusted prompt surface, scope API keys to least privilege, and require confirmation before purchases or submissions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Hyperbrowser site presents Hyperbrowser as a cloud browser plat | Official primary source | 2026-12-11 |
| `ev-002` | Official Hyperbrowser documentation describes managed browser sessions a | Official docs/site | 2026-12-11 |

**Unknowns:** Exact pricing, free-tier limits, and session quotas were not pinned during this verification.
