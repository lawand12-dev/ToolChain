---
schema_version: "2.0.0"
id: "tech:xxhash"
record_revision: 3
kind: "library"
name: "xxhash"
aliases: []
summary: xxhash is a Python binding for the xxHash library by Yann Collet, installed with pip install xxhash or conda install -c conda-forge python-xxhash.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "xxhash", github_repo: "ifduyue/python-xxhash"}
links:
  official_site: null
  documentation: https://pypi.org/project/xxhash/
  repository: "https://github.com/ifduyue/python-xxhash"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "python-xxhash repo states Licensed under BSD 2-Clause License, per official repo page."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-07-30"},{"major":"1","status":"eol","released_at":"2017-02-10","snapshot_path":"knowledge/versions/tech-xxhash/1.md","migration_url":"https://pypi.org/pypi/xxhash/json"},{"major":"2","status":"eol","released_at":"2020-08-03","snapshot_path":"knowledge/versions/tech-xxhash/2.md","migration_url":"https://pypi.org/pypi/xxhash/json"},{"major":"3","status":"unknown","released_at":"2022-02-24"},{"major":"4","status":"current","released_at":"2026-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python binding for xxHash."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: "tech:pip"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "xxhash is installed with pip as a Python extension package."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:setuptools"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "xxhash builds its C extension through setuptools in its setup.py."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ifduyue/python-xxhash release v4.1.0 confirms xxhash version 4.1.0.", source_url: "https://github.com/ifduyue/python-xxhash/releases/tag/v4.1.0", source_tier: "tier1_official_primary", version_scope: "4.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-xxhash README documents installing xxhash with pip.", source_url: "https://raw.githubusercontent.com/ifduyue/python-xxhash/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-xxhash LICENSE file states BSD 2-Clause redistribution terms for xxhash.", source_url: "https://raw.githubusercontent.com/ifduyue/python-xxhash/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: python-xxhash repo states Licensed under BSD 2-Clause License, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/ifduyue/python-xxhash", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official python-xxhash setup.py at v4.1.0 builds the _xxhash Python extension module.", source_url: "https://raw.githubusercontent.com/ifduyue/python-xxhash/v4.1.0/setup.py", source_tier: "tier1_official_primary", version_scope: "4.1.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official ifduyue/python-xxhash releases page publishes the 4.x release history for xxhash."
    source_url: "https://github.com/ifduyue/python-xxhash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ifduyue/python-xxhash repository is the canonical source repository for the xxhash Python binding."
    source_url: "https://github.com/ifduyue/python-xxhash"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ifduyue/python-xxhash releases page lists versioned xxhash releases by major series."
    source_url: "https://github.com/ifduyue/python-xxhash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-xxhash README describes xxhash as a Python binding for the xxHash library by Yann Collet."
    source_url: "https://raw.githubusercontent.com/ifduyue/python-xxhash/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/ifduyue/python-xxhash). README.rst: ''xxhash is a Python binding for the xxHash library by Yann Collet.''; installation shows ''pip install xxhash'' and ''conda install -c co…'
    source_url: https://github.com/ifduyue/python-xxhash
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "xxhash"
  install_command: "pip install xxhash"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Yue Du
  type: unknown
---

# xxhash

## Overview
Python binding for xxHash.

## When to use
- You are working on a pypi project and need: Python binding for xxHash.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install xxhash
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xxhash version 4.1.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/xxhash/json | 2026-12-12 |
| `ev-002` | Demand evidence: 163,866,758 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/xxhash | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
