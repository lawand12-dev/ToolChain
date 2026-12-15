---
schema_version: "2.0.0"
id: tech:apify
record_revision: 2
kind: cloud_service
name: Apify
aliases: []
summary: "Cloud platform for web scraping and automation that hosts Actors and datasets, giving agents runnable scraping jobs and structured web data over an API."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [managed-saas, web-scraping, browser-automation, api-first]
maintainer:
  name: Apify
  type: company
  url: https://apify.com
external_ids: {}
links:
  official_site: https://apify.com
  documentation: https://docs.apify.com
  repository: https://github.com/apify/apify-client-js
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0 plan with $5/month free usage and no credit card; Starter $19/mo + pay-as-you-go, Scale $199/mo and Business $999/mo, per official Apify pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Monthly plan; includes $5 prepaid usage, 16 GB Actor RAM, and 5 max concurrent runs.
    - name: Starter
      price_usd_month: 19
      summary: $19/month plus pay as you go; includes $19 prepaid usage, 64 GB Actor RAM, and 32 max concurrent runs.
    - name: Scale
      price_usd_month: 199
      summary: $199/month plus pay as you go; includes $199 prepaid usage, 256 GB Actor RAM, and 128 max concurrent runs.
    - name: Business
      price_usd_month: 999
      summary: $999/month plus pay as you go; includes $999 prepaid usage, 512 GB Actor RAM, and 256 max concurrent runs.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited prepaid usage, with custom compute-unit pricing, Actor RAM, and concurrent runs.
platforms: [cloud]
languages: ["JavaScript", "Python"]
software_status:
  state: active
  replaced_by: null
  note: "Hosted actor/scraping platform; exact pricing, actor-run limits, and proxy terms were not pinned here."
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
  - statement: Your agent needs structured data from websites without you writing and operating scrapers and proxy infrastructure.
    evidence_ids: ["ev-002"]
  - statement: You want to run existing Apify Actors as jobs, or publish your own Actor for scraping or automation tasks.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Pages and target data must never leave infrastructure you operate; hosted Apify runs are vendor-operated.
    evidence_ids: ["ev-002"]
  - statement: You need interactive live browser control for an agent session rather than batch actor runs and datasets.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: A catalogue of ready Actors and managed proxies speeds up scraping, at the cost of usage-based pricing and vendor-hosted execution.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:bright-data
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both supply web data at scale; Apify centres runnable Actors and datasets, Bright Data centres proxies and scraping infrastructure.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:scrapingbee"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both fetch web content at scale through APIs; Apify centres runnable Actors and datasets, ScrapingBee centres a per-URL scraping API."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:zenrows"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both supply web data at scale through APIs; Apify centres runnable Actors and datasets, ZenRows centres managed fetching with anti-blocking handling."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [apify_api_token, outbound_https]
  trust_notes: "Actor runs execute code and fetch target sites with your token; use scoped tokens, pin trusted Actors, and review Actor inputs before running them."
evidence:
- id: ev-001
  claim: Official Apify site describes a platform for web scraping, automation, and Actors that extract structured data from websites.
  source_url: https://apify.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Apify documentation describes running Actors, storing datasets, and integrating Apify runs over its API and SDKs.
  source_url: https://docs.apify.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free $0 plan with $5/month free usage and no credit card; Starter $19/mo + pay-as-you-go, Scale $199/mo and Business $999/mo, per official Apify pricing page. (accessed 2026-12-12)."
  source_url: https://apify.com/pricing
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
  auth_methods: [api_key, bearer_token]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Apify

## Overview
Apify is a cloud platform for web scraping and automation built around Actors: packaged, runnable jobs that visit websites or APIs and return structured datasets. Agents and applications run Actors through the Apify API or SDKs instead of operating browsers, proxies, and storage themselves. The Apify Store catalogue also provides ready-made Actors for common sites and tasks.

This record pins the hosted Apify platform. Interactive hosted browser sessions such as Browserbase are a different shape: Apify is batch actor runs and datasets, not a live browser you drive step by step.

## When to use
- Your agent needs structured data from websites without you writing and operating scrapers and proxy infrastructure.
- You want to run existing Apify Actors as jobs, or publish your own Actor for scraping or automation tasks.

## When to avoid
- Pages and target data must never leave infrastructure you operate; hosted Apify runs are vendor-operated.
- You need interactive live browser control for an agent session rather than batch actor runs and datasets.

## Installation and setup
No local server to run for the hosted platform: install an official SDK or call the API with an Apify token from environment config:

```bash
export APIFY_TOKEN="..."  # set in environment, never committed
```

## Configuration and usage
Run an Actor with its input object, wait for the run to finish, then read its dataset items; keep tokens scoped and review third-party Actor code before running it:

```text
APIFY_TOKEN is set in the environment, never committed to the repository
```

## Limitations and trade-offs
- Usage-based pricing and Actor quality vary by publisher; a store Actor is third-party code running with your token.
- Batch actor runs fit extraction jobs poorly when an agent needs conversational, step-by-step browser control.

## Security and trust
- Actor runs execute code and fetch target sites with your token; use scoped tokens, pin trusted Actors, and review Actor inputs before running them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Apify site describes a platform for web scraping, automation, a | Official primary source | 2026-12-11 |
| `ev-002` | Official Apify documentation describes running Actors, storing datasets | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
