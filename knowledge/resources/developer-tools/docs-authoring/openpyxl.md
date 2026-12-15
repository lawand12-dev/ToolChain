---
schema_version: "2.0.0"
id: "tech:openpyxl"
record_revision: 3
kind: "library"
name: "openpyxl"
aliases: []
summary: "Read and write Excel xlsx/xlsm spreadsheets in Python without external applications."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: [open-source]
external_ids: {pypi_package: "openpyxl"}
links:
  official_site: "https://openpyxl.readthedocs.io/en/stable/"
  documentation: "https://openpyxl.readthedocs.io/en/stable/usage.html"
  repository: https://foss.heptapod.net/openpyxl/openpyxl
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
  note: "Listed on the PyPI registry at version 3.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.5","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2010-08-11"},{"major":"2","status":"unknown","released_at":"2014-05-13"},{"major":"3","status":"current","released_at":"2019-09-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Read and write Excel xlsx/xlsm spreadsheets in Python without external applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:numpy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "openpyxl handles Excel files produced from numpy-backed data workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "openpyxl reads and writes the Excel files used with pandas dataframes."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the openpyxl repository states MIT terms.", source_url: "https://foss.heptapod.net/openpyxl/openpyxl/-/raw/stable/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official openpyxl repository README describes openpyxl and its usage.", source_url: "https://foss.heptapod.net/openpyxl/openpyxl/-/raw/stable/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official setup.py manifest in the openpyxl repository declares the openpyxl package.", source_url: "https://foss.heptapod.net/openpyxl/openpyxl/-/raw/stable/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official openpyxl documentation describes using openpyxl."
    source_url: "https://openpyxl.readthedocs.io/en/stable/usage.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openpyxl documentation describes using openpyxl."
    source_url: "https://openpyxl.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official openpyxl repository README page describes the openpyxl Excel library."
    source_url: "https://foss.heptapod.net/openpyxl/openpyxl/-/blob/stable/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "openpyxl"
  install_command: "pip install openpyxl"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: See AUTHORS
  type: unknown
---

# openpyxl

## Overview
Read and write Excel xlsx/xlsm spreadsheets in Python without external applications.

## When to use
- You are working on a pypi project and need: Read and write Excel xlsx/xlsm spreadsheets in Python without external applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install openpyxl
```

## Configuration and usage
See the upstream documentation at https://openpyxl.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists openpyxl version 3.1.5 under license MIT (accessed 2026-12-12). | pypi.org/pypi/openpyxl/json | 2026-12-12 |
| `ev-002` | Demand evidence: 392,648,987 PyPI downloads last month (pypistats.org). | pypistats.org/packages/openpyxl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
