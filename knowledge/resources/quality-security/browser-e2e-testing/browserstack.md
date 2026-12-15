---
schema_version: "2.0.0"
id: "tech:browserstack"
record_revision: 2
kind: "cloud_service"
name: "BrowserStack"
aliases: ["browserstack-automate"]
summary: "BrowserStack is a cloud cross-browser testing platform that runs Selenium/WebDriver and mobile app tests on real browsers and devices via hosted grids and APIs."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["managed-saas", "browser-automation", "e2e-testing", "testing", "ci-cd", "frontend", "mobile"]
maintainer: {"name": "BrowserStack", "type": "company", "url": "https://www.browserstack.com"}
links:
  official_site: "https://www.browserstack.com"
  documentation: "https://www.browserstack.com/automate"
  repository: null
  changelog: null
  pricing: "https://www.browserstack.com/pricing"
  security_advisories: null
license: {"spdx": "Proprietary", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "paid", "summary": "Commercial subscription platform with trial access; exact plan terms are BrowserStack's and not pinned here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"], "tiers": [{name: "Freelancer", price_usd_month: 12.5, summary: "$12.50/month billed annually as displayed ($19 month-to-month also displayed): 100 minutes of Live desktop & mobile, only 1 user/account, screenshots not included"}, {name: "Team", price_usd_month: 150, summary: "Live section: $150/month billed annually as displayed (annual cycle): test on 3500+ real desktop & mobile browser combinations, 5 users at $30/user per page detail"}, {name: "Team Pro", price_usd_month: 249, summary: "Live section: $249/month billed annually as displayed: Live manual testing with access to more device features / real device features, 5 users at $50/user per page detail"}, {name: "Team Ultimate", price_usd_month: 375, summary: "Live section: $375/month billed annually as displayed: Live manual testing top tier, 3 users (5 users at $75/user per page detail)"}, {name: "Volume", price_usd_month: null, summary: "Inquire/contact only as displayed (Live section): simplified access for entire team at significantly lower costs; no fixed monthly price shown — 'Inquire for pricing / Contact Sales'"}, {name: "Device Cloud", price_usd_month: 199, summary: "App Automate section: $199/month billed annually as displayed: automated mobile app testing on real devices (30,000+ iOS & Android units), 1 parallel test base"}, {name: "Device Cloud Pro", price_usd_month: 249, summary: "App Automate section: $249/month billed annually as displayed: automated mobile app testing on real devices with advanced features over Device Cloud"}, {name: "Enterprise", price_usd_month: null, summary: "Inquire/contact only as displayed in both Live and App Automate sections: enterprise-grade testing for large teams; 'Inquire for pricing / Contact Sales', no fixed monthly price shown"}]}
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Automate (WebDriver/Selenium), App Automate, and related products run tests on hosted real-device and browser infrastructure reached over the network."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Cross-browser and real-device coverage is needed without buying devices or running a browser farm."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Tests that must drive internal-only apps with no tunnelling/SSO setup, or workloads where sending test traffic to a third-party cloud is not acceptable."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Instant device/browser matrix and maintenance handled by the vendor, at the cost of subscription pricing, network dependence, and egress of test traffic."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:selenium", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "BrowserStack Automate executes standard Selenium WebDriver sessions on hosted browsers and devices.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:playwright", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Playwright suites can target BrowserStack's hosted browsers through its Playwright integration endpoints.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:browserbase", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "BrowserStack and Browserbase both provide hosted browser infrastructure for automated testing and browser agents.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "ci_token"]
  trust_notes: "Tests, capabilities, and access keys reach BrowserStack's cloud; run only staging apps with dummy data and throwaway accounts, and protect keys like CI secrets."
evidence:
  - {"id": "ev-001", "claim": "BrowserStack is a commercial hosted cross-browser testing platform; no SPDX licence is pinned here.", "source_url": "https://www.browserstack.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official BrowserStack pages describe hosted WebDriver/Selenium testing across browsers and real devices.", "source_url": "https://www.browserstack.com/automate", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official BrowserStack pricing page presents pricing plans for BrowserStack testing products."
    source_url: "https://www.browserstack.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://www.browserstack.com/release-notes/en). Release notes are dated feature entries: ''December 02, 2026'', ''BrowserStack Accessibility Toolkit now avail…'
    source_url: https://www.browserstack.com/release-notes/en
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact current pricing, parallel-session limits, and free-trial terms were not pinned here; confirm with BrowserStack."
  - "Supported browser/device versions and Playwright support vary by product and plan; verify for your plan before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest", "webdriver"]
  auth_methods: ["token"]
---

# BrowserStack

## Overview
BrowserStack is a managed testing cloud. Suites keep their existing WebDriver/Selenium (or Playwright/Appium) client code but point the remote endpoint at BrowserStack, which allocates a real browser or mobile device, runs the session, and returns screenshots, logs, video, and network traces through its dashboard and APIs.

## When to use
- Cross-browser and real-device coverage is needed without buying devices or running a browser farm.
- CI pipelines needing a broad browser/device matrix (including real mobile devices) without operating infrastructure.

## When to avoid
- Tests that must drive internal-only apps with no tunnelling/SSO setup, or workloads where sending test traffic to a third-party cloud is not acceptable.
- Air-gapped or compliance-bound environments that cannot send test sessions to a hosted grid, unless tunnels and data terms are approved.

## Installation and setup
No local install: create a BrowserStack account, take credentials from the dashboard, and point your test client at the hosted endpoint:

```bash
# WebDriver capability pattern (values from your BrowserStack dashboard/CI secrets)
BS_USER=$BROWSERSTACK_USERNAME BS_KEY=$BROWSERSTACK_ACCESS_KEY
# Remote URL pattern per BrowserStack Automate docs for your pinned client
```

Keep access keys in CI secrets only; rotate them per pipeline and scope parallel sessions to the plan you actually bought.

## Configuration and usage
Set the remote hub and capabilities in test configuration, keeping local defaults for developers:

```text
hub: https://<user>:<access-key>@hub-cloud.browserstack.com/wd/hub
capabilities: {browser: chrome, browser_version: latest, os: OS X}
# Never commit real keys; inject them from CI secret storage
```

Prefer capability objects from your framework (Playwright/Selenium options) and pin browser versions in representative matrix jobs instead of latest-everywhere.

## Limitations and trade-offs
- Instant device/browser matrix and maintenance handled by the vendor, at the cost of subscription pricing, network dependence, and egress of test traffic.
- Hosted concurrency is plan-gated, so large suites need queuing/budget planning; vendor-side browser updates can also change rendering between runs.

## Security and trust
- Tests, capabilities, and access keys reach BrowserStack's cloud; run only staging apps with dummy data and throwaway accounts, and protect keys like CI secrets.
- Test traffic, page content, and credentials typed into apps traverse a third-party cloud; use staging data only and review BrowserStack's data terms for regulated apps.

## Version notes
- BrowserStack continuously updates device/browser images; pin requested versions where reproducibility matters and diff failures after vendor image changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BrowserStack is a commercial hosted cross-browser testing platform; no SPDX licence is pinned here. | https://www.browserstack.com/pricing | 2026-12-11 |
| `ev-002` | Official BrowserStack pages describe hosted WebDriver/Selenium testing across browsers and real devices. | https://www.browserstack.com/automate | 2026-12-11 |

**Unknowns:** Exact current pricing, parallel-session limits, and free-trial terms were not pinned here; confirm with BrowserStack. Supported browser/device versions and Playwright support vary by product and plan; verify for your plan before rollout.
