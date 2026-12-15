---
schema_version: "2.0.0"
id: tech:zendriver
record_revision: 2
kind: library
name: zendriver
aliases: []
summary: "Python browser-automation library that drives Chromium over the Chrome DevTools Protocol for scraping and agent web tasks without WebDriver."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [open-source, python, browser-automation, gpl]
maintainer:
  name: cdpdriver contributors
  type: community
  url: https://github.com/cdpdriver
external_ids:
  github_repo: cdpdriver/zendriver
  pypi_package: zendriver
links:
  official_site: https://zendriver.dev
  documentation: https://zendriver.dev/tutorials/cdp/
  repository: https://github.com/cdpdriver/zendriver
  changelog: https://github.com/cdpdriver/zendriver/releases
  pricing: null
  security_advisories: null
license:
  spdx: AGPL-3.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "AGPL-3.0 licensed open-source library is free to use under its copyleft terms."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Actively maintained fork based on ultrafunkamsterdam/nodriver; repository was not archived at verification."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.20.1"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2024-10-28"}]
fit:
  use_when:
  - statement: Your Python automation must drive a real Chromium browser over CDP with no WebDriver or Selenium layer.
    evidence_ids: ["ev-002"]
  - statement: You need async browser control for scraping, testing, or agent web tasks from Python code.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your stack is TypeScript-first, where a Playwright or Stagehand library avoids a Python service boundary.
    evidence_ids: ["ev-002"]
  - statement: You need LLM-driven natural-language browsing rather than explicit browser-control code.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: CDP-direct control avoids WebDriver overhead, at the cost of the AGPL-3.0 licence and maintaining browser-profile and detection behaviour yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:browser-use
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are Python browser libraries for agents; zendriver gives explicit CDP control, browser-use adds an LLM browsing loop.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:playwright
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both automate browsers for testing and scraping; zendriver drives Chromium directly over CDP from Python while Playwright provides cross-browser drivers.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:puppeteer
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both drive Chromium over the Chrome DevTools Protocol; zendriver is a Python library while Puppeteer is a Node.js library.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [outbound_https, local_chrome_profile_access]
  trust_notes: "Automation runs under your OS user and can act on any site the browser opens; use isolated profiles, scope credentials, and confirm consequential submissions."
evidence:
- id: ev-001
  claim: cdpdriver/zendriver is licensed under AGPL-3.0 and provides the zendriver Python browser-automation library.
  source_url: https://github.com/cdpdriver/zendriver/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Zendriver site describes an async-first CDP browser automation and web-scraping framework based on nodriver.
  source_url: https://zendriver.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official cdpdriver/zendriver release v0.20.1 confirms latest stable version 0.20.1."
  source_url: https://github.com/cdpdriver/zendriver/releases/tag/v0.20.1
  source_tier: tier1_official_primary
  version_scope: "0.20.1"
  observed_at: '2026-12-15'
- id: ev-004
  claim: "Official cdpdriver/zendriver releases page publishes the 0.x release history used for tracked majors."
  source_url: https://github.com/cdpdriver/zendriver/releases
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-15'
unknowns:
- Served-page behaviour against specific bot-detection systems was not pinned here.
spec:
  package_ecosystem: pypi
  package_name: zendriver
  install_command: pip install zendriver
  module_formats: [python-wheel]
  runtime_requirements: Python and a local Chromium or Chrome browser
  typescript_types: none
---

# zendriver

## Overview
zendriver is a Python library for browser automation built directly on the Chrome DevTools Protocol, based on ultrafunkamsterdam/nodriver. Applications start a browser, open pages, and interact with elements in async Python without a WebDriver or Selenium layer, which makes it a low-level control surface for scrapers, tests, and agent tools.

This record pins the cdpdriver/zendriver library. It is a control library you program against, not an LLM browsing agent or a hosted browser service.

## When to use
- Your Python automation must drive a real Chromium browser over CDP with no WebDriver or Selenium layer.
- You need async browser control for scraping, testing, or agent web tasks from Python code.

## When to avoid
- Your stack is TypeScript-first, where a Playwright or Stagehand library avoids a Python service boundary.
- You need LLM-driven natural-language browsing rather than explicit browser-control code.

## Installation and setup
Install the library from PyPI into your Python project environment, with a Chromium or Chrome browser available locally:

```bash
pip install zendriver
```

## Configuration and usage
Start the browser, open the target page, and constrain what the automation may submit:

```text
import zendriver as zd
browser = await zd.start()
page = await browser.get("https://example.org")  # per official docs
```

## Limitations and trade-offs
- AGPL-3.0 copyleft terms apply to distributed or network-served modifications; check compatibility before embedding it.
- Stealth and detection behaviour depends on the target site and browser profile; no bypass outcome is promised here.

## Security and trust
- Automation runs under your OS user and can act on any site the browser opens; use isolated profiles, scope credentials, and confirm consequential submissions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | cdpdriver/zendriver is licensed under AGPL-3.0 and provides the zendrive | Official primary source | 2026-12-11 |
| `ev-002` | Official Zendriver site describes an async-first CDP browser automation  | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check PyPI or repository releases.
