---
schema_version: "2.0.0"
id: tech:nodriver
record_revision: 2
kind: library
name: nodriver
aliases: []
summary: "Python web-automation framework that drives Chrome directly over CDP, successor to Undetected-Chromedriver, for scraping and bot workflows."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [open-source, python, browser-automation, gpl]
maintainer:
  name: ultrafunkamsterdam
  type: individual
  url: https://github.com/ultrafunkamsterdam
external_ids:
  github_repo: ultrafunkamsterdam/nodriver
  pypi_package: nodriver
links:
  official_site: null
  documentation: https://ultrafunkamsterdam.github.io/nodriver/
  repository: https://github.com/ultrafunkamsterdam/nodriver
  changelog: https://github.com/ultrafunkamsterdam/nodriver/releases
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
  state: maintenance
  replaced_by: null
  note: "Upstream maintenance-mode project: repository was not archived at verification, but its maintained zendriver fork builds on it, so check release cadence before long-term reliance."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.50.99"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-07-01"
fit:
  use_when:
  - statement: Your Python code must automate Chrome over CDP without WebDriver, in the style of the original nodriver API.
    evidence_ids: ["ev-002"]
  - statement: You are maintaining existing nodriver-based scrapers or bots and need the upstream library.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You are starting new work and prefer the actively developed zendriver fork built on nodriver.
    evidence_ids: ["ev-002"]
  - statement: Your stack is TypeScript-first, where a Playwright-based library avoids a Python service boundary.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Staying on upstream nodriver preserves existing code, at the cost of slower upstream development relative to its maintained fork.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:browser-use
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both target agent browser work from Python; nodriver is explicit CDP control, browser-use adds an LLM browsing loop over Playwright.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:selenium"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "nodriver drives Chrome directly over CDP without Selenium or a chromedriver binary."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:undetected-chromedriver"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "nodriver is the official successor of Undetected-Chromedriver, rewritten as an asynchronous framework."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [outbound_https, local_chrome_profile_access]
  trust_notes: "Automation runs under your OS user and can act on any site the browser opens; use isolated profiles, scope credentials, and confirm consequential submissions."
evidence:
- id: ev-001
  claim: ultrafunkamsterdam/nodriver is licensed under AGPL-3.0 and is described as the successor of Undetected-Chromedriver.
  source_url: https://github.com/ultrafunkamsterdam/nodriver/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official nodriver repository describes a framework for web automation, web scraping, bots, and related workflows over Chrome.
  source_url: https://github.com/ultrafunkamsterdam/nodriver
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "The ultrafunkamsterdam/nodriver pyproject.toml manifest declares nodriver version 0.50.99."
  source_url: "https://github.com/ultrafunkamsterdam/nodriver/blob/main/pyproject.toml"
  source_tier: "tier1_official_primary"
  version_scope: "0.50.99"
  observed_at: "2026-12-15"
unknowns:
- Upstream release cadence and any future maintenance plans were not pinned beyond the repository state at verification.
spec:
  package_ecosystem: pypi
  package_name: nodriver
  install_command: pip install nodriver
  module_formats: [python-wheel]
  runtime_requirements: Python and a local Chromium or Chrome browser
  typescript_types: none
---

# nodriver

## Overview
nodriver is a Python web-automation framework that controls Chrome directly over the Chrome DevTools Protocol, described by its author as the successor of Undetected-Chromedriver. Applications use it for web scraping, bots, and automation workflows without a WebDriver layer.

This record pins the upstream ultrafunkamsterdam/nodriver library in maintenance state. New work may prefer zendriver, the maintained fork based on nodriver, but existing nodriver code bases target this upstream API.

## When to use
- Your Python code must automate Chrome over CDP without WebDriver, in the style of the original nodriver API.
- You are maintaining existing nodriver-based scrapers or bots and need the upstream library.

## When to avoid
- You are starting new work and prefer the actively developed zendriver fork built on nodriver.
- Your stack is TypeScript-first, where a Playwright-based library avoids a Python service boundary.

## Installation and setup
Install the library from PyPI into your Python project environment, with a Chromium or Chrome browser available locally:

```bash
pip install nodriver
```

## Configuration and usage
Start the browser and open the target page, following the upstream API in the official repository examples:

```text
import nodriver as uc
browser = uc.start()  # then await browser.get(url) per official docs
```

## Limitations and trade-offs
- Maintenance state: upstream development is slower than the zendriver fork built on this codebase, so check release cadence before committing long-term.
- AGPL-3.0 copyleft terms apply; check compatibility before embedding it in distributed or network-served products.

## Security and trust
- Automation runs under your OS user and can act on any site the browser opens; use isolated profiles, scope credentials, and confirm consequential submissions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ultrafunkamsterdam/nodriver is licensed under AGPL-3.0 and is described  | Official primary source | 2026-12-11 |
| `ev-002` | Official nodriver repository describes a framework for web automation, w | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check PyPI or repository releases.
