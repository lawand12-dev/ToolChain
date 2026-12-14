---
schema_version: "2.0.0"
id: "tech:undetected-chromedriver"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists undetected-chromedriver version 3.5.5 under license GNU General Public License v3 (GPLv3) (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/undetected-chromedriver/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.5.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,549,609 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/undetected-chromedriver", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms undetected-chromedriver module formats sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/undetected-chromedriver/json","source_tier":"tier2_registry_advisory","version_scope":"3.5.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:undetected-chromedriver: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/undetected-chromedriver/json).'
    source_url: https://pypi.org/pypi/undetected-chromedriver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:undetected-chromedriver: links.documentation (source: https://github.com/ultrafunkamsterdam/undetected-chromedriver).'
    source_url: https://github.com/ultrafunkamsterdam/undetected-chromedriver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:selenium for tech:undetected-chromedriver: README first lines: "Optimized Selenium Chromedriver patch which does not trigger anti-bot services" - a patched Selenium chromedriver. (source:…'
    source_url: https://raw.githubusercontent.com/UltrafunkAmsterdam/undetected-chromedriver/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
