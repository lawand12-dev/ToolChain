---
schema_version: "2.0.0"
id: tech:browserbase
record_revision: 2
kind: cloud_service
name: Browserbase
aliases: []
summary: Managed cloud browser platform for AI agents and automation, providing hosted Chromium sessions with debugging and session tooling over an API.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- managed-saas
- browser-automation
- api-first
- typescript
- python
maintainer:
  name: Browserbase
  type: company
  url: https://www.browserbase.com
external_ids: {}
links:
  official_site: https://www.browserbase.com
  documentation: https://docs.browserbase.com
  repository: https://github.com/browserbase/sdk-python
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
  summary: "Free plan $0/mo; Developer $20/mo then $0.12/browser hr and Startup $99/mo then $0.10/browser hr, Scale custom, per official pricing page."
  status: verified
  tiers:
    - name: Free Plan
      price_usd_month: 0
      summary: $0/month. Includes 3 concurrent browsers, 1 browser hour, 3 agent runs, 1,000 search calls, 1,000 fetch calls, and 15 minutes per session.
    - name: Developer Plan
      price_usd_month: 20
      summary: $20/month. Includes 25 concurrent browsers, 100 browser hours (then $0.12/browser hour, billed per ms), 15 agent runs, 1,000 search calls, 1,000 fetch calls, and 1 GB of proxies; additional usage is billed at stated rates.
    - name: Startup Plan
      price_usd_month: 99
      summary: $99/month. Includes 100 concurrent browsers, 500 browser hours (then $0.10/browser hour, billed per ms), 50 agent runs, 1,000 search calls, 10,000 fetch calls, and 5 GB of proxies; additional usage is billed at stated rates.
    - name: Scale Plan
      price_usd_month: null
      summary: Custom pricing; contact sales. Includes 250+ concurrent browsers, 500+ browser hours, custom agent runs, 10,000+ search calls, 10,000+ fetch calls, and 5+ GB of proxies; several limits are usage-based.
platforms:
- cloud
languages:
- TypeScript
- Python
software_status:
  state: active
  replaced_by: null
  note: Hosted cloud browser service; exact pricing, plans, and session limits were not pinned here.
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
  - statement: Your agents need scalable hosted Chromium sessions without operating a browser fleet or proxy infrastructure yourself.
    evidence_ids:
    - ev-002
  - statement: You need hosted session features such as live view, replay, or debugging tooling around agent browser runs.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Browsing must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline environment.
    evidence_ids:
    - ev-002
  - statement: Your workload is a single local browser and hosting, session minimums, or per-minute pricing would dominate cost.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Cloud browser pricing, concurrency limits, and regions are vendor-controlled and were not pinned here.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:codesandbox-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are managed infrastructure for agents; Browserbase hosts browsers, CodeSandbox SDK hosts cloud development sandboxes.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:anchor-browser"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud browsers for agents; Browserbase focuses on managed agent browser sessions, Anchor Browser differs in session APIs and infrastructure."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:hyperbrowser"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud browser sessions for agents; Browserbase and Hyperbrowser differ in APIs, scraping features, and pricing."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - browserbase_api_key
  - outbound_https
  trust_notes: Hosted sessions can observe pages and form data; use scoped project keys, short session lifetimes, and avoid entering production secrets.
evidence:
- id: ev-001
  claim: Official Browserbase site describes a cloud platform for running hosted browsers for AI agents and automation.
  source_url: https://www.browserbase.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Browserbase documentation describes creating and controlling browser sessions through its API and SDKs.
  source_url: https://docs.browserbase.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free plan $0/mo; Developer $20/mo then $0.12/browser hr and Startup $99/mo then $0.10/browser hr, Scale custom, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.browserbase.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact Browserbase pricing, plan limits, concurrency, and regions were not pinned here.
- Service license terms for the hosted offering were not verified from a LICENSE file; recorded as unknown.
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

# Browserbase

## Overview
Browserbase is a managed cloud browser platform built for AI agents and automation. It provides hosted Chromium sessions through an API and SDKs, so agent frameworks can rent browsers on demand instead of running and babysitting a fleet of headless Chrome instances.

## When to use
- Your agents need scalable hosted Chromium sessions without operating a browser fleet or proxy infrastructure yourself.
- You need hosted session features such as live view, replay, or debugging tooling around agent browser runs.

## When to avoid
- Browsing must stay entirely on infrastructure you operate, for example inside a restricted VPC or offline environment.
- Your workload is a single local browser and hosting, session minimums, or per-minute pricing would dominate cost.

## Installation and setup
No local server to run: install an official SDK or call the REST API with a Browserbase API key from environment config.

```bash
npm install @browserbasehq/sdk
```

## Configuration and usage
Create a session through the API or SDK, connect your automation client (for example Playwright or Stagehand) to the returned session endpoint, and close the session when the task finishes:

```text
BROWSERBASE_API_KEY is set in the environment, never committed to the repository
```

## Limitations and trade-offs
- Vendor-hosted service: pricing, session limits, and regions were not pinned here, and self-hosting is not claimed.

## Security and trust
- Hosted sessions can observe pages and form data; use scoped project keys, short session lifetimes, and avoid entering production secrets.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Browserbase site describes a cloud platform for running hosted browse | Official primary source | 2026-12-11 |
| `ev-002` | Official Browserbase documentation describes creating and controlling browser s | Official docs/site | 2026-12-11 |

**Unknowns:** Exact Browserbase pricing, plan limits, concurrency, and regions were not pinned here.
