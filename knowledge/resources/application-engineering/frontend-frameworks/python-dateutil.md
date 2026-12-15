---
schema_version: "2.0.0"
id: "tech:python-dateutil"
record_revision: 3
kind: "library"
name: "python-dateutil"
aliases: []
summary: "Extensions to the standard datetime module including parsing and relativedelta."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "python-dateutil", github_repo: "dateutil/dateutil"}
links:
  official_site: "https://dateutil.readthedocs.io/en/stable/"
  documentation: "https://dateutil.readthedocs.io/en/stable/parser.html"
  repository: "https://github.com/dateutil/dateutil"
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
  note: "Listed on the PyPI registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":null},{"major":"1","status":"eol","released_at":"2008-08-06","snapshot_path":"knowledge/versions/tech-python-dateutil/1.md","migration_url":"https://pypi.org/pypi/python-dateutil/json"},{"major":"2","status":"unknown","released_at":"2012-03-28"},{"major":"3","status":"unknown","released_at":"2026-10-21"},{"major":"4","status":"current","released_at":"2026-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extensions to the standard datetime module including parsing and relativedelta."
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
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:pandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "dateutil parsers are commonly used alongside pandas datetime handling in Python data pipelines."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "python-dateutil can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dateutil/dateutil LICENSE states BSD-3-Clause license terms for python-dateutil.", source_url: "https://raw.githubusercontent.com/dateutil/dateutil/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dateutil/dateutil README describes python-dateutil and its usage.", source_url: "https://raw.githubusercontent.com/dateutil/dateutil/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official dateutil/dateutil pyproject.toml declares the python-dateutil package metadata.", source_url: "https://raw.githubusercontent.com/dateutil/dateutil/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dateutil/dateutil releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/dateutil/dateutil/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dateutil/dateutil repository contains the python-dateutil source code."
    source_url: "https://github.com/dateutil/dateutil"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dateutil/dateutil release 4.0.0 publishes python-dateutil version 4.0.0."
    source_url: "https://github.com/dateutil/dateutil/releases/tag/4.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dateutil README describes dateutil extensions to Python's standard datetime module."
    source_url: "https://raw.githubusercontent.com/dateutil/dateutil/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pandas site describes pandas as a Python library for data analysis."
    source_url: "https://pandas.pydata.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-dateutil"
  install_command: "pip install python-dateutil"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: dateutil
  type: company
  url: https://github.com/dateutil
---

# python-dateutil

## Overview
Extensions to the standard datetime module including parsing and relativedelta.

## When to use
- You are working on a pypi project and need: Extensions to the standard datetime module including parsing and relativedelta.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-dateutil
```

## Configuration and usage
See the upstream documentation at https://dateutil.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-dateutil version 4.0.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/python-dateutil/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.20B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
