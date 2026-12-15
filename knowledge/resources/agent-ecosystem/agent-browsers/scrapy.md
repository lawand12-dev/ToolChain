---
schema_version: "2.0.0"
id: tech:scrapy
record_revision: 2
kind: library
name: Scrapy
aliases: []
summary: "Open-source Python crawling framework for building spiders that extract structured data from websites at scale with requests, pipelines, and selectors."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [open-source, python, web-scraping, extensible, cli-first]
maintainer:
  name: Scrapy contributors
  type: community
  url: https://scrapy.org
external_ids:
  context7_id: "/scrapy/scrapy"
  github_repo: scrapy/scrapy
  pypi_package: Scrapy
links:
  official_site: https://scrapy.org
  documentation: https://docs.scrapy.org
  repository: https://github.com/scrapy/scrapy
  changelog: https://github.com/scrapy/scrapy/releases
  pricing: null
  security_advisories: null
license:
  spdx: BSD-3-Clause
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "BSD-3-Clause open-source framework is free to run with your own infrastructure and target sites."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Python web-crawling framework from the Scrapy project; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.20.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2009-12-12'
    - major: '1'
      status: unknown
      released_at: '2015-06-19'
    - major: '2'
      status: current
      released_at: '2020-03-03'
fit:
  use_when:
  - statement: Your agents or pipelines need a self-hosted Python crawler that extracts structured data from many pages efficiently.
    evidence_ids: ["ev-002"]
  - statement: You want spider, middleware, and item-pipeline extension points instead of a hosted scraping API.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Targets require a full JavaScript-driven browser session rather than HTTP requests and HTML parsing.
    evidence_ids: ["ev-002"]
  - statement: You need a managed service to operate crawl infrastructure, proxies, and anti-blocking for you.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Self-hosted crawling gives full control and no per-request fees, at the cost of running schedulers, proxies, and site-change maintenance yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:browserless
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both fetch web content for automation; Scrapy is a self-hosted Python HTTP crawling framework, Browserless runs hosted headless Chrome sessions.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:zendriver
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are Python web-automation libraries; Scrapy crawls over HTTP, zendriver drives a real Chromium browser over CDP.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:twisted"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Scrapy is written with Twisted for its asynchronous networking core."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [outbound_https, outbound_http]
  trust_notes: "Spiders run under your OS user and fetch arbitrary URLs by design; allowlist target domains, respect robots and rate limits, and never follow URLs from untrusted input unchecked."
evidence:
- id: ev-001
  claim: scrapy/scrapy is licensed under BSD-3-Clause and provides the Scrapy crawling framework.
  source_url: https://github.com/scrapy/scrapy/blob/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Scrapy documentation describes building spiders to crawl websites and extract structured data with selectors and pipelines.
  source_url: https://docs.scrapy.org
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official scrapy/scrapy release 2.20.0 confirms latest stable version 2.20.0 (accessed 2026-12-12)."
  source_url: "https://github.com/scrapy/scrapy/releases/tag/2.20.0"
  source_tier: "tier1_official_primary"
  version_scope: "2.20.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official scrapy/scrapy releases page publishes the 2.x release history used for tracked majors."
  source_url: "https://github.com/scrapy/scrapy/releases"
  source_tier: "tier1_official_primary"
  version_scope: "2.x"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Scrapy documentation states Scrapy is written with Twisted, a popular event-driven networking framework for Python."
  source_url: "https://docs.scrapy.org/en/latest/topics/architecture.html"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
unknowns:
- JavaScript-rendering, proxy, and anti-blocking behaviour depends on extra middleware chosen by the operator.
spec:
  package_ecosystem: pypi
  package_name: Scrapy
  install_command: pip install Scrapy
  module_formats: [python-wheel]
  runtime_requirements: Python supported by current Scrapy releases
  typescript_types: none
---

# Scrapy

## Overview
Scrapy is an open-source Python framework for crawling websites and extracting structured data. Developers write spiders that issue concurrent requests, parse responses with CSS/XPath selectors, and pass items through pipelines for cleaning and storage.

This record pins the scrapy/scrapy library you run yourself. Hosted browser and scraping services are separate choices where a vendor operates the fetching infrastructure.

## When to use
- Your agents or pipelines need a self-hosted Python crawler that extracts structured data from many pages efficiently.
- You want spider, middleware, and item-pipeline extension points instead of a hosted scraping API.

## When to avoid
- Targets require a full JavaScript-driven browser session rather than HTTP requests and HTML parsing.
- You need a managed service to operate crawl infrastructure, proxies, and anti-blocking for you.

## Installation and setup
Install the library from PyPI into your Python project environment:

```bash
pip install Scrapy
```

## Configuration and usage
Create a project and spider, then run it from the command line per the official tutorial:

```bash
scrapy startproject exampleproj
scrapy genspider example example.org
scrapy crawl example
```

## Limitations and trade-offs
- Pure HTTP crawling does not execute JavaScript; JS-heavy targets need a browser driver or rendering middleware.
- You operate scheduling, retries, proxies, and adaptation when target sites change their markup.

## Security and trust
- Spiders run under your OS user and fetch arbitrary URLs by design; allowlist target domains, respect robots and rate limits, and never follow URLs from untrusted input unchecked.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check PyPI or the repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | scrapy/scrapy is licensed under BSD-3-Clause and provides the Scrapy | Official primary source | 2026-12-11 |
| `ev-002` | Official Scrapy documentation describes building spiders to crawl web | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check PyPI or repository releases.
