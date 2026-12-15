---
schema_version: "2.0.0"
id: "tech:undetected-chromedriver"
record_revision: 3
kind: "library"
name: "undetected-chromedriver"
aliases: []
summary: "('Selenium.webdriver.Chrome replacement with compatiblity for Brave, and other Chromium based browsers.', 'Not triggered by CloudFlare/Imperva/hCaptcha and such.', 'NOTE: results may vary due to many factors."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source"]
external_ids: {pypi_package: "undetected-chromedriver", github_repo: "ultrafunkamsterdam/undetected-chromedriver"}
links:
  official_site: null
  documentation: https://github.com/UltrafunkAmsterdam/undetected-chromedriver
  repository: "https://github.com/ultrafunkamsterdam/undetected-chromedriver"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GNU General Public License v3 (GPLv3)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GNU General Public License v3 (GPLv3) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.5.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.5.5", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2020-09-03"}, {major: "2", status: "unknown", released_at: "2021-01-17"}, {major: "3", status: "current", released_at: "2021-05-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ('Selenium.webdriver.Chrome replacement with compatiblity for Brave, and other Chromium based browsers.', 'Not triggered by CloudFlare/Imperva/hCaptcha and such.', 'NOTE: results may vary due to many factors."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept GNU General Public License v3 (GPLv3) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:selenium
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "undetected-chromedriver patches Selenium ChromeDriver while Playwright automates browsers through its own drivers."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:puppeteer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "undetected-chromedriver automates Chrome through Selenium while Puppeteer automates Chrome through the DevTools Protocol."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official UltrafunkAmsterdam/undetected-chromedriver LICENSE file states GNU General Public License version 3 terms.", source_url: "https://raw.githubusercontent.com/UltrafunkAmsterdam/undetected-chromedriver/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official UltrafunkAmsterdam/undetected-chromedriver releases page publishes the 3.x release history for undetected-chromedriver.", source_url: "https://github.com/UltrafunkAmsterdam/undetected-chromedriver/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official UltrafunkAmsterdam/undetected-chromedriver repository presents undetected-chromedriver: a patched Selenium ChromeDriver replacement for Chromium-based browsers.", source_url: "https://github.com/UltrafunkAmsterdam/undetected-chromedriver", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official UltrafunkAmsterdam/undetected-chromedriver repository is the canonical source repository for undetected-chromedriver."
    source_url: "https://github.com/UltrafunkAmsterdam/undetected-chromedriver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official UltrafunkAmsterdam/undetected-chromedriver releases page lists versioned undetected-chromedriver releases."
    source_url: "https://github.com/UltrafunkAmsterdam/undetected-chromedriver/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official undetected-chromedriver README describes an optimized patched Selenium ChromeDriver."
    source_url: "https://raw.githubusercontent.com/UltrafunkAmsterdam/undetected-chromedriver/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "undetected-chromedriver"
  install_command: "pip install undetected-chromedriver"
  module_formats: ["sdist"]
maintainer:
  name: UltrafunkAmsterdam
  type: unknown
---

# undetected-chromedriver

## Overview
('Selenium.webdriver.Chrome replacement with compatiblity for Brave, and other Chromium based browsers.', 'Not triggered by CloudFlare/Imperva/hCaptcha and such.', 'NOTE: results may vary due to many factors.

## When to use
- You are working on a pypi project and need: ('Selenium.webdriver.Chrome replacement with compatiblity for Brave, and other Chromium based browsers.', 'Not triggered by CloudFlare/Imperva/hCaptcha and such.', 'NOTE: results may vary due to many factors.

## When to avoid
- Your license policy cannot accept GNU General Public License v3 (GPLv3) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install undetected-chromedriver
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists undetected-chromedriver version 3.5.5 under license GNU General Public License v3 (GPLv3) (accessed 2026-12-12). | pypi.org/pypi/undetected-chromedriver/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,549,609 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/undetected-chromedriver | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
