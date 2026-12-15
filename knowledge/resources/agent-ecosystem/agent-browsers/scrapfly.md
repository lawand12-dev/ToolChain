---
schema_version: "2.0.0"
id: tech:scrapfly
record_revision: 2
kind: cloud_service
name: Scrapfly
aliases: []
summary: "Managed web scraping API that fetches URLs with JavaScript rendering, proxy handling, and anti-blocking infrastructure, returning HTML or extracted data to agents and applications."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [managed-saas, web-scraping, browser-automation, api-first]
maintainer:
  name: Scrapfly
  type: company
  url: https://scrapfly.io
external_ids: {}
links:
  official_site: https://scrapfly.io
  documentation: https://scrapfly.io/docs
  repository: https://github.com/scrapfly/python-scrapfly
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free plan renews 1,000 credits/month with no credit card; paid plans include $30/mo for 200,000 credits and $100/mo for 1,000,000 credits, per official Scrapfly pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 1,000 credits every month; every product, no credit card.
    - name: Discovery
      price_usd_month: 30
      summary: $30/month prepaid for 200,000 API credits per month ($0.15 per 1,000 credits); 5 concurrent requests, 1-week log retention; no pay-as-you-go.
    - name: Pro
      price_usd_month: 100
      summary: $100/month prepaid for 1,000,000 API credits per month ($0.10 per 1,000 credits); 20 concurrent requests, 2-week log retention; extra usage $3.50 per 10,000 credits.
    - name: Startup
      price_usd_month: 250
      summary: $250/month prepaid for 2,500,000 API credits per month ($0.10 per 1,000 credits); 50 concurrent requests, 3-week log retention; extra usage $2.00 per 10,000 credits.
    - name: Enterprise
      price_usd_month: 500
      summary: $500/month prepaid for 5,500,000 API credits per month ($0.09 per 1,000 credits); 100 concurrent requests, 4-week log retention; extra usage $1.20 per 10,000 credits.
    - name: Custom
      price_usd_month: null
      summary: Negotiated volume contract with unlimited negotiated credits; committed concurrency, custom log retention, dedicated residential pools, and premium 24/7 support.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted Scrapfly scraping API; exact plan pricing, credit rates, and request limits were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your scrapers or agents need managed fetching that handles JavaScript rendering, proxies, and common blocking responses.
    evidence_ids: ["ev-002"]
  - statement: You want one API call to return page content or extracted data instead of running a crawler fleet yourself.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Crawling must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline pipeline.
    evidence_ids: ["ev-002"]
  - statement: Your agent must interactively drive a live browser session across many steps rather than fetch pages per request.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed rendering and anti-blocking remove fleet operations, at the cost of vendor pricing, limits, and target-site terms that must still be respected.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:zenrows
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide hosted web-scraping APIs for automation; Scrapfly and ZenRows differ in API shape, rendering options, pricing, and limits not pinned here.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:scrapingbee
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both fetch pages through a hosted API; Scrapfly centres scraping with rendering and extraction options, ScrapingBee centres a per-URL headless-browser API.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:firecrawl"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are managed web data APIs for agents and applications, Scrapfly for fetching pages with rendering and proxies and Firecrawl for crawling and extracting web content."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [scrapfly_api_key, outbound_https]
  trust_notes: "Requests leave your network for third-party fetching; use scoped API keys, avoid sending credentials or non-public target URLs, and check each target site's terms."
evidence:
- id: ev-001
  claim: Official Scrapfly site presents a managed web scraping API for fetching web pages and data at scale.
  source_url: https://scrapfly.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Scrapfly documentation describes API-based scraping with handling for JavaScript rendering, proxies, and blocking responses.
  source_url: https://scrapfly.io/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free plan renews 1,000 credits/month with no credit card; paid plans include $30/mo for 200,000 credits and $100/mo for 1,000,000 credits, per official Scrapfly pricing page. (accessed 2026-12-12)."
  source_url: https://scrapfly.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [rest_http, sdk]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Scrapfly

## Overview
Scrapfly is a managed web-scraping service accessed through an API. Applications submit a target URL and parameters, and Scrapfly handles the fetching infrastructure, including JavaScript rendering, proxies, and common blocking responses where configured, returning HTML or extracted data to the caller.

This record pins the hosted Scrapfly API. Self-hosted crawlers such as Scrapy, interactive browser-session services such as Browserless, and other hosted scraping APIs are separate operating models that may suit different workloads.

## When to use
- Your scrapers or agents need managed fetching that handles JavaScript rendering, proxies, and common blocking responses.
- You want one API call to return page content or extracted data instead of running a crawler fleet yourself.

## When to avoid
- Crawling must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline pipeline.
- Your agent must interactively drive a live browser session across many steps rather than fetch pages per request.

## Installation and setup
No server to run for the hosted service: install an official client library or call the REST API with a Scrapfly API key held in server-side environment config:

```bash
export SCRAPFLY_API_KEY="..."  # set in environment, never committed
```

## Configuration and usage
Request a target URL through the API with the rendering and extraction options your task needs, then parse the returned content in your own code. Keep the key server-side and scope it to the project that uses it:

```text
SCRAPFLY_API_KEY is set in the environment, never committed to the repository
```

## Limitations and trade-offs
- Vendor-hosted fetching: pricing, request limits, and success behaviour per target site were not pinned here.
- Managed bypass behaviour does not remove your obligation to respect site terms, robots directives, and rate limits.
- A per-request fetch shape suits extraction better than stateful multi-step browsing with a persistent session.

## Security and trust
- Requests leave your network for third-party fetching; use scoped API keys, avoid sending credentials or non-public target URLs, and check each target site's terms.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Scrapfly site presents a managed web scraping API for fetchin | Official primary source | 2026-12-11 |
| `ev-002` | Official Scrapfly documentation describes API-based scraping with hand | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
