---
schema_version: "2.0.0"
id: tech:scrapingbee
record_revision: 2
kind: cloud_service
name: ScrapingBee
aliases: []
summary: "Web scraping API that fetches pages with headless browsers, proxies, and JavaScript rendering, returning HTML or extracted data to agents and applications."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [managed-saas, web-scraping, browser-automation, api-first]
maintainer:
  name: ScrapingBee
  type: company
  url: https://www.scrapingbee.com
external_ids: {}
links:
  official_site: https://www.scrapingbee.com
  documentation: https://www.scrapingbee.com/documentation
  repository: https://github.com/ScrapingBee/scrapingbee-python
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Credit-based plans: Freelance $49/mo (250,000 credits), Startup $99/mo, Business $249/mo and Business + $599/mo, per official pricing page."
  status: verified
  tiers:
    - name: Hobby
      price_usd_month: 19
      summary: Monthly plan; 75,000 API credits and 25 concurrent requests.
    - name: Freelance
      price_usd_month: 49
      summary: Monthly plan; 250,000 API credits and 50 concurrent requests.
    - name: Startup
      price_usd_month: 99
      summary: Monthly plan; 1,000,000 API credits and 100 concurrent requests.
    - name: Business
      price_usd_month: 249
      summary: Monthly plan; 3,000,000 API credits and 200 concurrent requests.
    - name: Business +
      price_usd_month: 599
      summary: Monthly plan; 8,000,000 API credits and 400 concurrent requests.
    - name: Enterprise 14
      price_usd_month: 999
      summary: Monthly plan; 14,000,000 API credits and 500 concurrent requests.
    - name: Enterprise 24
      price_usd_month: 1599
      summary: Monthly plan; 24,000,000 API credits and 600 concurrent requests.
    - name: Enterprise 41
      price_usd_month: 2399
      summary: Monthly plan; 41,000,000 API credits and 700 concurrent requests.
    - name: Enterprise 69
      price_usd_month: 3599
      summary: Monthly plan; 69,000,000 API credits and 800 concurrent requests.
    - name: Enterprise 120
      price_usd_month: 5799
      summary: Monthly plan; 120,000,000 API credits and 900 concurrent requests.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted scraping API; exact pricing, API credit costs, and headless-browser limits were not pinned here."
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
  - statement: Your agent needs page HTML or rendered content from JavaScript-heavy sites without operating browsers or proxies.
    evidence_ids: ["ev-002"]
  - statement: You want a single API call for fetching a URL with options such as screenshots, extractions, or premium proxies.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your agent must interactively drive a live browser session across many steps rather than fetch pages per request.
    evidence_ids: ["ev-002"]
  - statement: Target pages or credentials must never leave infrastructure you operate; ScrapingBee fetches are vendor-operated.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: One-call scraping with rendering and proxies removes fleet work, at the cost of per-request pricing and vendor-controlled fetch behaviour.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:bright-data
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both fetch web content at scale; ScrapingBee centres a simple per-URL scraping API, Bright Data centres proxy and scraping infrastructure.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:zenrows"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both fetch web content through managed APIs; ScrapingBee centres a per-URL scraping API, ZenRows centres anti-blocking fetching and data extraction."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:apify"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both supply web data through APIs; ScrapingBee centres a per-URL scraping API, Apify centres runnable Actors and datasets."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [scrapingbee_api_key, outbound_https]
  trust_notes: "Requests pass target URLs through a vendor service; keep API keys server-side, avoid sending credentials or sensitive URLs, and respect target sites' terms."
evidence:
- id: ev-001
  claim: Official ScrapingBee site describes a web scraping API using headless browsers and proxies to fetch web pages.
  source_url: https://www.scrapingbee.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official ScrapingBee documentation describes API parameters for rendering JavaScript, screenshots, extractions, and proxy options.
  source_url: https://www.scrapingbee.com/documentation
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Credit-based plans: Freelance $49/mo (250,000 credits), Startup $99/mo, Business $249/mo and Business + $599/mo, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.scrapingbee.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [rest_http]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# ScrapingBee

## Overview
ScrapingBee is a web scraping API that fetches URLs for you and returns the page content. Requests can render JavaScript with headless browsers, route through managed proxies, and ask for extras such as screenshots or structured extraction, so callers do not operate browser fleets or proxy pools themselves.

This record pins the hosted ScrapingBee API. It is a per-request page-fetch service, not an interactive browser session you drive step by step.

## When to use
- Your agent needs page HTML or rendered content from JavaScript-heavy sites without operating browsers or proxies.
- You want a single API call for fetching a URL with options such as screenshots, extractions, or premium proxies.

## When to avoid
- Your agent must interactively drive a live browser session across many steps rather than fetch pages per request.
- Target pages or credentials must never leave infrastructure you operate; ScrapingBee fetches are vendor-operated.

## Installation and setup
No local server to run: call the HTTPS API with your ScrapingBee API key from server-side environment config:

```bash
export SCRAPINGBEE_API_KEY="..."  # set in environment, never committed
```

## Configuration and usage
Request the target URL with the rendering and extraction options your task needs, and keep the key server-side:

```text
GET https://app.scrapingbee.com/api/v1/?api_key=$SCRAPINGBEE_API_KEY&url=https://example.com&render_js=true
```

## Limitations and trade-offs
- Per-request pricing and credit costs were not pinned here; rendering and premium proxies typically cost more per call.
- Fetch-and-return shape suits extraction, not stateful multi-step browsing with a persistent session.

## Security and trust
- Requests pass target URLs through a vendor service; keep API keys server-side, avoid sending credentials or sensitive URLs, and respect target sites' terms.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ScrapingBee site describes a web scraping API using headless b | Official primary source | 2026-12-11 |
| `ev-002` | Official ScrapingBee documentation describes API parameters for renderi | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
