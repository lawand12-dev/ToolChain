---
schema_version: "2.0.0"
id: "tech:selectolax"
record_revision: 3
kind: "library"
name: "selectolax"
aliases: []
summary: "A fast HTML5 parser with CSS selectors, written in Cython, using the Lexbor engine."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "selectolax", github_repo: "rushter/selectolax"}
links:
  official_site: "https://selectolax.readthedocs.io/en/latest/lexbor.html"
  documentation: https://selectolax.readthedocs.io/en/latest/index.html
  repository: "https://github.com/rushter/selectolax"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-05-14"}, {major: "1", status: "current", released_at: "2026-10-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A fast HTML5 parser with CSS selectors, written in Cython, using the Lexbor engine."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cython
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:beautifulsoup4"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "selectolax and Beautiful Soup both parse HTML in Python; selectolax focuses on speed with CSS selectors on the Lexbor engine."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:scrapy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "selectolax is used as a fast HTML parser in Python web-scraping pipelines such as those built with Scrapy."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rushter/selectolax LICENSE file states MIT License terms for selectolax.", source_url: "https://raw.githubusercontent.com/rushter/selectolax/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rushter/selectolax release v1.0.2 confirms selectolax version 1.0.2.", source_url: "https://github.com/rushter/selectolax/releases/tag/v1.0.2", source_tier: "tier1_official_primary", version_scope: "1.0.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official rushter/selectolax repository presents selectolax: a fast HTML5 parser with CSS selectors written in Cython using the Lexbor engine.", source_url: "https://github.com/rushter/selectolax", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official selectolax documentation describes a fast HTML5 parser with CSS selectors written in Cython using the Lexbor engine."
    source_url: "https://selectolax.readthedocs.io/en/latest/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rushter/selectolax repository is the canonical source repository for selectolax."
    source_url: "https://github.com/rushter/selectolax"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official selectolax README describes a fast HTML5 parser written in Cython using Lexbor, with an optional selectolax cython extra."
    source_url: "https://raw.githubusercontent.com/rushter/selectolax/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "selectolax"
  install_command: "pip install selectolax"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Artem Golubin
  type: unknown
---

# selectolax

## Overview
A fast HTML5 parser with CSS selectors, written in Cython, using the Lexbor engine.

## When to use
- You are working on a pypi project and need: A fast HTML5 parser with CSS selectors, written in Cython, using the Lexbor engine.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install selectolax
```

## Configuration and usage
See the upstream documentation at https://selectolax.readthedocs.io/en/latest/lexbor.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists selectolax version 1.0.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/selectolax/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,024,200 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/selectolax | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
