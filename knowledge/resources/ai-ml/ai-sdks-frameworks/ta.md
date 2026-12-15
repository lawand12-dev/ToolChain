---
schema_version: "2.0.0"
id: "tech:ta"
record_revision: 3
kind: "library"
name: "ta"
aliases: []
summary: ta is a Technical Analysis library in Python for feature engineering from financial time series datasets (Open, Close, High, Low, Volume), built on Pandas and NumPy.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "ta", github_repo: "bukosabino/ta"}
links:
  official_site: null
  documentation: https://technical-analysis-library-in-python.readthedocs.io/en/latest/
  repository: "https://github.com/bukosabino/ta"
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
  note: "Listed on the PyPI registry at version 0.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.11.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-04-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Technical Analysis Library in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pandas
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:ta-lib"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ta and TA-Lib both provide technical-analysis indicators for financial time series, with ta implemented in pure Python on Pandas and NumPy."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "ta is a Python technical-analysis library for feature engineering from financial time series datasets."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official bukosabino/ta LICENSE file states the MIT license terms for ta.", source_url: "https://raw.githubusercontent.com/bukosabino/ta/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official bukosabino/ta README presents the ta project.", source_url: "https://raw.githubusercontent.com/bukosabino/ta/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official bukosabino/ta release 0.11.0 confirms ta version 0.11.0.", source_url: "https://github.com/bukosabino/ta/releases/tag/0.11.0", source_tier: "tier1_official_primary", version_scope: "0.11.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official bukosabino/ta releases page publishes the versioned release history for ta."
    source_url: "https://github.com/bukosabino/ta/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official ta documentation site presents ta."
    source_url: "https://technical-analysis-library-in-python.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official bukosabino/ta README states the library is built on Pandas and Numpy."
    source_url: "https://raw.githubusercontent.com/bukosabino/ta/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official bukosabino/ta README states the library is built on NumPy for numerical feature engineering."
    source_url: "https://raw.githubusercontent.com/bukosabino/ta/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/bukosabino/ta). README: ''It is a Technical Analysis library useful to do feature engineering from financial time series datasets (Open, Close, High, Low, Volume). It is…'
    source_url: https://github.com/bukosabino/ta
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official TA-Lib/ta-lib repository presents TA-Lib."
    source_url: "https://github.com/TA-Lib/ta-lib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official python/cpython repository presents Python."
    source_url: "https://github.com/python/cpython"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ta"
  install_command: "pip install ta"
  module_formats: ["sdist"]
maintainer:
  name: Dario Lopez Padial (Bukosabino)
  type: unknown
---

# ta

## Overview
Technical Analysis Library in Python.

## When to use
- You are working on a pypi project and need: Technical Analysis Library in Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ta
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
- Latest stable recorded at creation: 0.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ta version 0.11.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/ta/json | 2026-12-12 |
| `ev-002` | Demand evidence: 915,161 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/ta | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
