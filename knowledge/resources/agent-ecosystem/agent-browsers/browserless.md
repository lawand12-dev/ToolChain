---
schema_version: "2.0.0"
id: tech:browserless
record_revision: 2
kind: cloud_service
name: Browserless
aliases: []
summary: "Managed and self-hostable browser service that runs headless Chrome sessions over HTTP and WebSocket for automation, scraping, and agent web tasks."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [managed-saas, browser-automation, api-first, web-scraping, self-hosted]
maintainer:
  name: Browserless
  type: company
  url: https://www.browserless.io
external_ids: {}
links:
  official_site: https://www.browserless.io
  documentation: https://docs.browserless.io
  repository: https://github.com/browserless/browserless
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0/mo with 1,000 units; Prototyping $25/mo, Starter $140/mo and Scale $350/mo with per-unit overages, per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month, billed annually; 1,000 units/month, 2 concurrent browsers, 2-minute maximum session, and requests pause when units run out.
    - name: Prototyping
      price_usd_month: 25
      summary: $25/month, billed annually; 20,000 units/month, 10 concurrent browsers, 15-minute maximum session, and $0.0020 per-unit overages.
    - name: Starter
      price_usd_month: 140
      summary: $140/month, billed annually; 180,000 units/month, 40 concurrent browsers, 30-minute maximum session, and $0.0017 per-unit overages.
    - name: Scale
      price_usd_month: 350
      summary: $350/month billed annually or $500 monthly; 500,000 units/month, 100 concurrent browsers, 60-minute maximum session, and $0.0015 per-unit overages.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for large-scale deployments; millions of units, hundreds or thousands of concurrent browsers, and custom deployment and usage limits.
platforms: [cloud]
languages: ["TypeScript", "Python"]
software_status:
  state: active
  replaced_by: null
  note: "Hosted Browserless service with self-hostable components; exact plan pricing, concurrency limits, and regions were not pinned here."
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
  - statement: Your agents or scrapers need on-demand headless Chrome sessions without running a browser fleet yourself.
    evidence_ids: ["ev-002"]
  - statement: You need browser endpoints for screenshots, PDFs, HTML fetching, or CDP connections behind a simple API.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Browsing must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline environment, unless you self-host it.
    evidence_ids: ["ev-002"]
  - statement: Your workload is a single local browser and hosted session minimums or per-session pricing would dominate cost.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Hosted Chrome removes fleet operations, at the cost of vendor-controlled pricing, concurrency limits, and regions that were not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:browserbase
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide hosted browsers for agents; Browserless centres HTTP/WebSocket browser endpoints and self-hosting, Browserbase centres managed agent browser sessions.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:playwright"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Browserless exposes hosted Chrome endpoints that Playwright can drive over the browser protocol."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:puppeteer"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Browserless provides headless Chrome endpoints for Puppeteer and other CDP-based automation."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [browserless_api_key, outbound_https]
  trust_notes: "Hosted sessions can observe pages and form data; use scoped tokens, short session lifetimes, and avoid entering production secrets."
evidence:
- id: ev-001
  claim: Official Browserless site describes a browser service for running headless Chrome at scale for automation and scraping.
  source_url: https://www.browserless.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Browserless documentation describes browser sessions and endpoints over HTTP and WebSocket/CDP, including hosted and self-hosted deployment.
  source_url: https://docs.browserless.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free $0/mo with 1,000 units; Prototyping $25/mo, Starter $140/mo and Scale $350/mo with per-unit overages, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.browserless.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles: [rest_http, websocket, sdk]
  auth_methods: [api_key, bearer_token]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Browserless

## Overview
Browserless is a browser-as-a-service platform that runs headless Chrome for automation, scraping, testing, and agent web tasks. Applications call HTTP endpoints or connect over WebSocket/CDP to a browser session instead of launching and babysitting local Chrome processes. Browserless also offers self-hostable components for teams that need browsers inside their own infrastructure.

This record pins the Browserless hosted browser service. Local browser-control libraries such as zendriver are alternatives where you operate the browser yourself.

## When to use
- Your agents or scrapers need on-demand headless Chrome sessions without running a browser fleet yourself.
- You need browser endpoints for screenshots, PDFs, HTML fetching, or CDP connections behind a simple API.

## When to avoid
- Browsing must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline environment, unless you self-host it.
- Your workload is a single local browser and hosted session minimums or per-session pricing would dominate cost.

## Installation and setup
No local server to run for the hosted service: install an official client or call the REST/WebSocket API with a Browserless token from environment config:

```bash
export BROWSERLESS_TOKEN="..."  # set in environment, never committed
```

## Configuration and usage
Create or connect to a browser session through the API endpoint for your plan, drive it with your automation client, and close the session when the task finishes:

```text
BROWSERLESS_TOKEN is set in the environment, never committed to the repository
```

## Limitations and trade-offs
- Vendor-hosted service in its hosted form: pricing, session limits, and regions were not pinned here.
- Self-hosting shifts browser patching, capacity, and anti-detection maintenance back to your team.

## Security and trust
- Hosted sessions can observe pages and form data; use scoped tokens, short session lifetimes, and avoid entering production secrets.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Browserless site describes a browser service for running headle | Official primary source | 2026-12-11 |
| `ev-002` | Official Browserless documentation describes browser sessions and endpo | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
