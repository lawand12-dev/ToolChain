---
schema_version: "2.0.0"
id: "tech:w3lib"
record_revision: 3
kind: "library"
name: "w3lib"
aliases: []
summary: w3lib is a Python library of web-related functions, such as removing comments or tags from HTML, extracting base URLs, translating entities, sanitizing URLs and converting pages to unicode.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "w3lib", github_repo: "scrapy/w3lib"}
links:
  official_site: "https://w3lib.readthedocs.io/en/latest/"
  documentation: "https://w3lib.readthedocs.io/en/latest/w3lib.html"
  repository: "https://github.com/scrapy/w3lib"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.6.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-04-17"},{"major":"2","status":"current","released_at":"2022-08-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Library of web-related functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:scrapy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "w3lib is authored by the Scrapy project per the official pyproject authors."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: tech:beautifulsoup4
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: "w3lib provides web-related HTML helper functions that complement BeautifulSoup4 HTML parsing."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official w3lib LICENSE file contains the three-condition BSD redistribution terms for w3lib and Scrapy developers.", source_url: "https://github.com/scrapy/w3lib/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst presents w3lib with GitHub Actions build and codecov badges.", source_url: "https://github.com/scrapy/w3lib/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml names w3lib, described as Library of web-related functions, licensed BSD-3-Clause.", source_url: "https://github.com/scrapy/w3lib/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official w3lib 2.6.0 documentation provides a w3lib module page in the latest docs."
    source_url: "https://w3lib.readthedocs.io/en/latest/w3lib.html"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists the Scrapy project as author of w3lib."
    source_url: "https://github.com/scrapy/w3lib/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official scrapy/w3lib GitHub release v2.6.0 exists for w3lib."
    source_url: "https://github.com/scrapy/w3lib/releases/tag/v2.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README.rst overview presents w3lib as a Python library of web-related functions."
    source_url: "https://github.com/scrapy/w3lib/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/scrapy/w3lib). README.rst Overview: ''This is a Python library of web-related functions, such as:'' followed by removing comments/tags from HTML, extracting base url, tran…'
    source_url: https://github.com/scrapy/w3lib
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "w3lib"
  install_command: "pip install w3lib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: scrapy
  type: company
  url: https://github.com/scrapy
---

# w3lib

## Overview
Library of web-related functions.

## When to use
- You are working on a pypi project and need: Library of web-related functions.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install w3lib
```

## Configuration and usage
See the upstream documentation at https://w3lib.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists w3lib version 2.6.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/w3lib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,014,585 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/w3lib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
