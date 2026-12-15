---
schema_version: "2.0.0"
id: tech:zenrows
record_revision: 2
kind: cloud_service
name: ZenRows
aliases: []
summary: "Managed web-scraping API that fetches pages through anti-blocking infrastructure and returns HTML or structured data for scrapers and agents."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [managed-saas, web-scraping, api-first, browser-automation]
maintainer:
  name: ZenRows
  type: company
  url: https://www.zenrows.com
external_ids: {}
links:
  official_site: https://www.zenrows.com
  documentation: https://docs.zenrows.com
  repository: https://github.com/ZenRows/zenrows-python-sdk
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0/mo with 5,000 credits/month and no card; Launch $58/mo billed yearly $690 and Scale $458/mo billed yearly $5,490, per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; 5,000 credits/month, 5 concurrent requests, community support, and no rollover.
    - name: Build
      price_usd_month: 16
      summary: $16/month on annual billing ($190 billed yearly); 540K credits/year, 20 concurrent requests, email support, and top-ups.
    - name: Launch
      price_usd_month: 58
      summary: $58/month on annual billing ($690 billed yearly); 3M credits/year, 50 concurrent requests, chat support, and top-ups.
    - name: Growth
      price_usd_month: 166
      summary: $166/month on annual billing ($1,990 billed yearly); 14.4M credits/year, 100 concurrent requests, priority support, and residential network at scale.
    - name: Scale
      price_usd_month: 458
      summary: $458/month on annual billing ($5,490 billed yearly); 60M credits/year, 200 to 400 concurrent requests, priority support, and committed capacity options.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing on committed volume; unlimited volume, custom concurrency (500 to 1000+), SLA, and dedicated account manager with premium support.
platforms: [cloud]
languages: ["TypeScript", "Python"]
software_status:
  state: active
  replaced_by: null
  note: "Hosted ZenRows scraping API; exact plan pricing, credit rates, and limits were not pinned here."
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
  - statement: Your scrapers or agents need managed fetching that handles blocking, proxies, and JavaScript rendering for them.
    evidence_ids: ["ev-002"]
  - statement: You want a single API call to return page HTML or extracted data instead of running a crawler fleet yourself.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Crawling must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline pipeline.
    evidence_ids: ["ev-002"]
  - statement: Workloads are high-volume simple fetches where per-request hosted pricing would dominate cost.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed anti-blocking and rendering remove fleet operations, at the cost of vendor pricing, limits, and target-site terms that must still be respected.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:browserless
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide hosted web fetching for automation; ZenRows centres a scraping API with anti-blocking, Browserless centres headless Chrome sessions over HTTP/WebSocket.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:scrapingbee"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both fetch web content through managed APIs; ZenRows centres anti-blocking fetching and data extraction, ScrapingBee centres a per-URL scraping API."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:bright-data"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both supply web data at scale; ZenRows centres a scraping API with anti-blocking handling, Bright Data centres proxies and scraping infrastructure."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [zenrows_api_key, outbound_https]
  trust_notes: "Requests leave your network for third-party fetching; use scoped API keys, avoid sending credentials or non-public target URLs, and check each target site's terms."
evidence:
- id: ev-001
  claim: Official ZenRows site presents a managed web scraping API for fetching web pages and data at scale.
  source_url: https://www.zenrows.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official ZenRows documentation describes API-based scraping with handling for blocking, proxies, and rendered pages.
  source_url: https://docs.zenrows.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free $0/mo with 5,000 credits/month and no card; Launch $58/mo billed yearly $690 and Scale $458/mo billed yearly $5,490, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.zenrows.com/pricing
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

# ZenRows

## Overview
ZenRows is a managed web-scraping service accessed through an API. Applications submit a target URL and parameters, and ZenRows handles the fetching infrastructure — including proxies, blocking challenges, and rendered pages where configured — returning HTML or extracted data.

This record pins the hosted ZenRows API. Self-hosted crawlers such as Scrapy, and hosted headless-browser services such as Browserless, are separate operating models.

## When to use
- Your scrapers or agents need managed fetching that handles blocking, proxies, and JavaScript rendering for them.
- You want a single API call to return page HTML or extracted data instead of running a crawler fleet yourself.

## When to avoid
- Crawling must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline pipeline.
- Workloads are high-volume simple fetches where per-request hosted pricing would dominate cost.

## Installation and setup
No server to run for the hosted service: install an official client library or call the REST API with a ZenRows API key from environment config:

```bash
export ZENROWS_API_KEY="..."  # set in environment, never committed
```

## Configuration and usage
Request a target URL through the API with the rendering and extraction options your task needs, then parse the returned content in your own code:

```text
ZENROWS_API_KEY is set in the environment, never committed to the repository
```

## Limitations and trade-offs
- Vendor-hosted fetching: pricing, request limits, and success guarantees per target site were not pinned here.
- Managed bypass behaviour does not remove your obligation to respect site terms, robots directives, and rate limits.

## Security and trust
- Requests leave your network for third-party fetching; use scoped API keys, avoid sending credentials or non-public target URLs, and check each target site's terms.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ZenRows site presents a managed web scraping API for fetchin | Official primary source | 2026-12-11 |
| `ev-002` | Official ZenRows documentation describes API-based scraping with handl | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
