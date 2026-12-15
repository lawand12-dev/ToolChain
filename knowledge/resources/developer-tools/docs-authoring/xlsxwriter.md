---
schema_version: "2.0.0"
id: "tech:xlsxwriter"
record_revision: 3
kind: "library"
name: "xlsxwriter"
aliases: []
summary: "A Python module for creating Excel XLSX files."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "xlsxwriter", github_repo: "jmcnamara/XlsxWriter"}
links:
  official_site: "https://xlsxwriter.readthedocs.io"
  documentation: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/README.rst"
  repository: "https://github.com/jmcnamara/XlsxWriter"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.3.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-02-17"},{"major":"1","status":"unknown","released_at":"2017-09-15"},{"major":"2","status":"unknown","released_at":"2021-08-09"},{"major":"3","status":"current","released_at":"2021-08-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python module for creating Excel XLSX files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pandas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:polars
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "XlsxWriter README presents it as a Python module for writing XLSX files."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official XlsxWriter LICENSE.txt is the BSD 2-Clause License, copyright John McNamara.", source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst presents XlsxWriter as a Python module for writing files in the Excel 2007+ XLSX file format.", source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml describes xlsxwriter as a Python module for creating Excel XLSX files, licensed BSD-2-Clause.", source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official README.rst lists XlsxWriter features including formatting, formulas and charts."
    source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists John McNamara as author of xlsxwriter."
    source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official XlsxWriter pyproject.toml at HEAD records xlsxwriter version 3.3.6."
    source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official XlsxWriter README.rst features list includes pandas integration."
    source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official XlsxWriter README.rst features list includes polars integration."
    source_url: "https://github.com/jmcnamara/XlsxWriter/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "xlsxwriter"
  install_command: "pip install xlsxwriter"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jmcnamara
  type: unknown
  url: https://github.com/jmcnamara
---

# xlsxwriter

## Overview
A Python module for creating Excel XLSX files.

## When to use
- You are working on a pypi project and need: A Python module for creating Excel XLSX files.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install xlsxwriter
```

## Configuration and usage
See the upstream documentation at https://xlsxwriter.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xlsxwriter version 3.3.5 under license BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/xlsxwriter/json | 2026-12-12 |
| `ev-002` | Demand evidence: 186,746,555 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/xlsxwriter | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
