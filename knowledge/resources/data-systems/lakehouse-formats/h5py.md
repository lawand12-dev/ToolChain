---
schema_version: "2.0.0"
id: "tech:h5py"
record_revision: 3
kind: "library"
name: "h5py"
aliases: []
summary: h5py is a thin, pythonic wrapper around HDF5 that runs on Python 3.11+.
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {pypi_package: "h5py", github_repo: "h5py/h5py"}
links:
  official_site: "https://docs.h5py.org/en/stable/"
  documentation: "https://docs.h5py.org/en/stable/quick.html"
  repository: "https://github.com/h5py/h5py"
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
  note: "Listed on the PyPI registry at version 3.16.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.16.0", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: null}, {major: "2", status: "unknown", released_at: "2014-02-01"}, {major: "3", status: "current", released_at: "2020-10-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Read and write HDF5 files from Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:xarray"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Xarray can read HDF5-based datasets stored through h5py-backed engines."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:zarr"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both handle chunked arrays, while h5py reads and writes HDF5 files and Zarr targets cloud and object storage."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official h5py LICENSE file contains BSD redistribution license terms for h5py.", source_url: "https://raw.githubusercontent.com/h5py/h5py/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.16.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official h5py Quick Start Guide introduces creating HDF5 files, groups and datasets with h5py.", source_url: "https://docs.h5py.org/en/stable/quick.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official h5py pyproject.toml defines the h5py package with BSD-3-Clause license metadata.", source_url: "https://raw.githubusercontent.com/h5py/h5py/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official h5py/h5py releases page publishes the project versioned release history."
    source_url: "https://github.com/h5py/h5py/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official h5py/h5py repository publishes the h5py source code."
    source_url: "https://github.com/h5py/h5py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official h5py pyproject.toml lists a numpy dependency requirement for h5py."
    source_url: "https://raw.githubusercontent.com/h5py/h5py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/h5py/h5py). README.rst: ''h5py is a thin, pythonic wrapper around HDF5, which runs on Python 3 (3.11+).'''
    source_url: https://github.com/h5py/h5py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official Xarray documentation presents Xarray for working with labelled multi-dimensional arrays in Python."
    source_url: "https://docs.xarray.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Zarr website presents Zarr as a specification and implementations for chunked array storage."
    source_url: "https://zarr.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "h5py"
  install_command: "pip install h5py"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: h5py
  type: company
  url: https://github.com/h5py
---

# h5py

## Overview
Read and write HDF5 files from Python.

## When to use
- You are working on a pypi project and need: Read and write HDF5 files from Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install h5py
```

## Configuration and usage
See the upstream documentation at https://docs.h5py.org/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.16.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists h5py version 3.16.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/h5py/json | 2026-12-12 |
| `ev-002` | Demand evidence: 37,900,422 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/h5py | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
