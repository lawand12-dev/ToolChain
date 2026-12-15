---
schema_version: "2.0.0"
id: "tech:pysam"
record_revision: 3
kind: "library"
name: "pysam"
aliases: []
summary: "Package for reading, manipulating, and writing genomic data."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "pysam", github_repo: "pysam-developers/pysam"}
links:
  official_site: "https://pysam.readthedocs.io/"
  documentation: https://pysam.readthedocs.io/en/latest/
  repository: "https://github.com/pysam-developers/pysam"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.24.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.24.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2011-02-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Package for reading, manipulating, and writing genomic data."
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
    evidence_ids: ["ev-008"]
  - target_id: "tech:biopython"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pysam and Biopython are both Python bioinformatics libraries; Pysam focuses on SAM/BAM files while Biopython provides broader sequence and molecular-biology tools."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:numpy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Alignment records read by Pysam can be converted into NumPy arrays for downstream numeric analysis."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pysam-developers/pysam release v0.24.1 confirms latest stable version 0.24.1.", source_url: "https://github.com/pysam-developers/pysam/releases/tag/v0.24.1", source_tier: "tier1_official_primary", version_scope: "0.24.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pysam-developers/pysam COPYING states The MIT License terms.", source_url: "https://raw.githubusercontent.com/pysam-developers/pysam/HEAD/COPYING", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD lists project name pysam described as a package for reading, manipulating, and writing genomic data, licensed MIT.", source_url: "https://raw.githubusercontent.com/pysam-developers/pysam/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/pysam-developers/pysam", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pysam-developers/pysam repository contains the pysam source code.", source_url: "https://github.com/pysam-developers/pysam", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official pysam-developers/pysam releases page publishes the 0.x release history."
    source_url: "https://github.com/pysam-developers/pysam/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for pysam is published at https://pysam.readthedocs.io/."
    source_url: "https://pysam.readthedocs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official README.rst describes Pysam as a Python module for reading and manipulating files in SAM/BAM format."
    source_url: "https://raw.githubusercontent.com/pysam-developers/pysam/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pysam"
  install_command: "pip install pysam"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Andreas Heger
  type: unknown
---

# pysam

## Overview
Package for reading, manipulating, and writing genomic data.

## When to use
- You are working on a pypi project and need: Package for reading, manipulating, and writing genomic data.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pysam
```

## Configuration and usage
See the upstream documentation at https://pysam.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.24.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pysam version 0.24.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pysam/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,994,079 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/pysam | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
