---
schema_version: "2.0.0"
id: "tech:itemloaders"
record_revision: 3
kind: "library"
name: "itemloaders"
aliases: []
summary: itemloaders is a library that helps collect data from HTML and XML sources, supporting data extraction using CSS and XPath selectors.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "itemloaders", github_repo: "scrapy/itemloaders"}
links:
  official_site: "https://itemloaders.readthedocs.io/"
  documentation: "https://github.com/scrapy/itemloaders/blob/HEAD/README.rst"
  repository: "https://github.com/scrapy/itemloaders"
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
  note: "Listed on the PyPI registry at version 1.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.5.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-05-04"}, {major: "1", status: "current", released_at: "2020-05-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Base library for scrapy's ItemLoader."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jmespath
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:parsel
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:scrapy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "itemloaders is a Scrapy library for collecting data from HTML and XML sources."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official scrapy/itemloaders LICENSE at HEAD states BSD-3-Clause terms for itemloaders.", source_url: "https://raw.githubusercontent.com/scrapy/itemloaders/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official scrapy/itemloaders release v1.5.0 confirms itemloaders version 1.5.0.", source_url: "https://github.com/scrapy/itemloaders/releases/tag/v1.5.0", source_tier: "tier1_official_primary", version_scope: "1.5.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official scrapy/itemloaders pyproject.toml manifest at HEAD identifies the itemloaders package.", source_url: "https://raw.githubusercontent.com/scrapy/itemloaders/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official scrapy/itemloaders releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/scrapy/itemloaders/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official scrapy/itemloaders repository is published under the scrapy GitHub account and hosts the itemloaders source."
    source_url: "https://github.com/scrapy/itemloaders"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official scrapy/itemloaders pyproject.toml manifest at HEAD lists jmespath for the itemloaders package."
    source_url: "https://raw.githubusercontent.com/scrapy/itemloaders/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official scrapy/itemloaders pyproject.toml manifest at HEAD lists parsel for the itemloaders package."
    source_url: "https://raw.githubusercontent.com/scrapy/itemloaders/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/scrapy/itemloaders). README.rst: ''itemloaders is a library that helps you collect data from HTML and XML sources.'' and ''it supports data extraction using CSS and XPath S…'
    source_url: https://github.com/scrapy/itemloaders
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Scrapy site describes Scrapy as an open-source Python crawling framework."
    source_url: "https://scrapy.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "itemloaders"
  install_command: "pip install itemloaders"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: scrapy
  type: company
  url: https://github.com/scrapy
---

# itemloaders

## Overview
Base library for scrapy's ItemLoader.

## When to use
- You are working on a pypi project and need: Base library for scrapy's ItemLoader.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install itemloaders
```

## Configuration and usage
See the upstream documentation at https://itemloaders.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists itemloaders version 1.5.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/itemloaders/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,562,455 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/itemloaders | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
