---
schema_version: "2.0.0"
id: tech:bright-data
record_revision: 2
kind: cloud_service
name: Bright Data Browser API
aliases: []
summary: Hosted Browser API from Bright Data that gives agents and scrapers managed browser sessions and page access through Bright Data infrastructure.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- managed-saas
- api-first
- browser-automation
- web-scraping
maintainer:
  name: Bright Data
  type: company
  url: https://brightdata.com
external_ids: {}
links:
  official_site: https://brightdata.com
  documentation: https://docs.brightdata.com
  repository: https://github.com/brightdata/brightdata-typescript-sdk
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "usage_based"
  summary: "Per-product usage/subscription pricing; Scraper Studio is pay-for-successful-requests with free tier available, per official pricing page (no single tier price in highlights)."
  status: verified
  tiers:
    - name: Free Tier
      price_usd_month: null
      summary: 5K credits/month; includes 1GB per month. No credit card required; expert support.
    - name: Pay as you go
      price_usd_month: null
      summary: Usage-based at $8/GB, with no monthly commitment; built-in proxies and unlocking, Puppeteer/Playwright/Selenium support, unlimited concurrent sessions, and expert support.
    - name: Scale
      price_usd_month: 499
      summary: $499/month; includes 71 GB, built-in proxies and unlocking, Puppeteer/Playwright/Selenium support, unlimited concurrent browsers, and expert support.
    - name: Enterprise
      price_usd_month: null
      summary: Custom packages with custom pricing; includes a dedicated account manager, Premium SLA, priority support, tailored onboarding, SSO, and audit logs.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted Browser API service from Bright Data; exact plans, pricing, and endpoint shapes were not pinned here.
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
  - statement: Your agents or scrapers need managed browser sessions and page access without running browser fleets.
    evidence_ids:
    - ev-002
  - statement: You want Bright Data-operated browser infrastructure, including its web-access ecosystem, behind one API.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Browser sessions must run only on infrastructure you operate; this Browser API is vendor-hosted.
    evidence_ids:
    - ev-002
  - statement: You only need a local deterministic browser test, where a local Playwright-style driver is simpler and cheaper.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Vendor-hosted access makes pricing, quotas, and target-site success rates vendor-controlled and not pinned here.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:browserbase
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide hosted browser sessions via API; Bright Data Browser API sits in its wider web-data platform, Browserbase focuses on agent browser infrastructure.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:apify"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both supply web data at scale; Bright Data centres proxies and scraping infrastructure, Apify centres runnable Actors and datasets."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:scrapingbee"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both fetch web content at scale through APIs; Bright Data centres proxy and scraping infrastructure, ScrapingBee centres a per-URL scraping API."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - bright_data_api_token
  - outbound_https
  trust_notes: Treat accessed pages as untrusted prompt surface, scope Bright Data credentials, and respect target-site terms and robots constraints where applicable.
evidence:
- id: ev-001
  claim: Official Bright Data site presents Bright Data web-data products including a hosted Browser API for browser access.
  source_url: https://brightdata.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Bright Data documentation covers its Browser API and managed browser access for scraping and automation.
  source_url: https://docs.brightdata.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Per-product usage/subscription pricing; Scraper Studio is pay-for-successful-requests with free tier available, per official pricing page (no single tier price in highlights). (accessed 2026-12-12)."
  source_url: https://brightdata.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact Browser API endpoint shapes, pricing, and plan limits were not pinned during this verification.
- Compliance certifications and data-retention terms were not pinned here.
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

# Bright Data Browser API

## Overview
The Bright Data Browser API is Bright Data's hosted browser-access service. Agents and scraping code obtain managed browser sessions and page content through Bright Data infrastructure instead of operating their own browser fleets, as part of Bright Data's wider web-data platform.

This record pins the hosted Browser API only, not Bright Data proxies, datasets, or scraping products as separate records.

## When to use
- Your agents or scrapers need managed browser sessions and page access without running browser fleets.
- You want Bright Data-operated browser infrastructure, including its web-access ecosystem, behind one API.

## When to avoid
- Browser sessions must run only on infrastructure you operate; this Browser API is vendor-hosted.
- You only need a local deterministic browser test, where a local Playwright-style driver is simpler and cheaper.

## Installation and setup
No local server to run: create a Bright Data account, enable the Browser API product, and expose its credential to your runtime through environment configuration.

```bash
export BRIGHT_DATA_API_TOKEN=...  # set from your Bright Data account, never committed
```

## Configuration and usage
Call the Browser API from your agent or scraper per the official docs, validate extracted page content, and keep credentials out of prompts and logs:

```text
browser_api_session  # created via the official Bright Data Browser API per its docs
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, quotas, and endpoint details were not pinned here, and self-hosting is not claimed.
- Managed browser access does not guarantee success against every target site; extraction checks and fallbacks remain necessary.

## Security and trust
- Treat accessed pages as untrusted prompt surface, scope Bright Data credentials, and respect target-site terms and robots constraints where applicable.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Bright Data site presents Bright Data web-data products includi | Official primary source | 2026-12-11 |
| `ev-002` | Official Bright Data documentation covers its Browser API and managed br | Official docs/site | 2026-12-11 |

**Unknowns:** Exact Browser API endpoint shapes, pricing, and plan limits were not pinned during this verification.
