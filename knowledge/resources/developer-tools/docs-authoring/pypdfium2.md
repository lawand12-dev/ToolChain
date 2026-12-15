---
schema_version: "2.0.0"
id: "tech:pypdfium2"
record_revision: 3
kind: "library"
name: "pypdfium2"
aliases: []
summary: pypdfium2 is an ABI-level Python 3 binding to PDFium, a library for PDF rendering, inspection, manipulation and creation.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["python"]
external_ids: {pypi_package: "pypdfium2", github_repo: "pypdfium2-team/pypdfium2"}
links:
  official_site: "https://pypdfium2.readthedocs.io"
  documentation: "https://pypdfium2.readthedocs.io/en/stable/"
  repository: "https://github.com/pypdfium2-team/pypdfium2"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0 OR BSD-3-Clause
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Licensing section: pypdfium2 itself is available under Apache-2.0 / BSD-3-Clause (documentation/examples CC-BY-4.0); no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.15.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.15.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-12-03"},{"major":"1","status":"eol","released_at":"2022-03-14","snapshot_path":"knowledge/versions/tech-pypdfium2/1.md","migration_url":"https://pypi.org/pypi/pypdfium2/json"},{"major":"2","status":"eol","released_at":"2022-06-09","snapshot_path":"knowledge/versions/tech-pypdfium2/2.md","migration_url":"https://pypi.org/pypi/pypdfium2/json"},{"major":"3","status":"eol","released_at":"2022-09-24","snapshot_path":"knowledge/versions/tech-pypdfium2/3.md","migration_url":"https://pypi.org/pypi/pypdfium2/json"},{"major":"4","status":"unknown","released_at":"2023-02-28"},{"major":"5","status":"current","released_at":"2025-10-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python bindings to PDFium."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "pypdfium2 is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-010"]
  - target_id: "tech:pypdf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pypdfium2 and pypdf both read PDF files in Python, via PDFium bindings and pure Python respectively."
    status: "conditional"
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pypdfium2-team/pypdfium2 pyproject.toml header declares SPDX Apache-2.0 OR BSD-3-Clause for pypdfium2.", source_url: "https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pypdfium2-team/pypdfium2 README describes pypdfium2 and its usage.", source_url: "https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "Official pricing page states: Licensing section: pypdfium2 itself is available under Apache-2.0 / BSD-3-Clause (documentation/examples CC-BY-4.0); no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/pypdfium2-team/pypdfium2", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official pypdfium2-team/pypdfium2 pyproject.toml declares the pypdfium2 package metadata.", source_url: "https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official pypdfium2-team/pypdfium2 releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/pypdfium2-team/pypdfium2/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pypdfium2 README lists NumPy helpers for converting raw bitmaps to NumPy arrays."
    source_url: "https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pypdfium2-team/pypdfium2 pyproject.toml header declares SPDX Apache-2.0 OR BSD-3-Clause for pypdfium2."
    source_url: "https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pypdfium2-team/pypdfium2 release 5.15.2 publishes pypdfium2 version 5.15.2."
    source_url: "https://github.com/pypdfium2-team/pypdfium2/releases/tag/5.15.2"
    source_tier: "tier1_official_primary"
    version_scope: "5.15.2"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pypdfium2-team/pypdfium2). README: ''pypdfium2 is an ABI-level Python 3 binding to PDFium, a powerful and liberal-licensed library for PDF rendering, inspection, manipula…'
    source_url: https://github.com/pypdfium2-team/pypdfium2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official py-pdf/pypdf repository contains a pure-Python PDF library."
    source_url: "https://github.com/py-pdf/pypdf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pypdfium2"
  install_command: "pip install pypdfium2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pypdfium2-team
  type: unknown
---

# pypdfium2

## Overview
Python bindings to PDFium.

## When to use
- You are working on a pypi project and need: Python bindings to PDFium.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pypdfium2
```

## Configuration and usage
See the upstream documentation at https://pypdfium2.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.15.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pypdfium2 version 5.15.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pypdfium2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 149,250,022 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pypdfium2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
