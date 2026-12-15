---
schema_version: "2.0.0"
id: "tech:anndata"
record_revision: 3
kind: "library"
name: "anndata"
aliases: []
summary: anndata is a Python package for handling annotated data matrices in memory and on disk, positioned between pandas and xarray, with sparse data support and lazy operations.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "anndata", github_repo: "scverse/anndata"}
links:
  official_site: "https://anndata.scverse.org/"
  documentation: "https://anndata.scverse.org/en/stable/"
  repository: "https://github.com/scverse/anndata"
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
  note: "Listed on the PyPI registry at version 0.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.14.0", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2017-11-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Annotated data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:zarr
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official scverse/anndata LICENSE file sets out the license terms for anndata.", source_url: "https://github.com/scverse/anndata/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official scverse/anndata repository contains the anndata source code and README documentation.", source_url: "https://github.com/scverse/anndata", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official scverse/anndata releases page publishes the anndata release history, including the 0.x line.", source_url: "https://github.com/scverse/anndata/releases", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official scverse/anndata pyproject.toml describes the anndata package configuration.", source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official scverse/anndata pyproject.toml defines the anndata package configuration."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official scverse/anndata pyproject.toml lists h5py in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official scverse/anndata pyproject.toml lists numpy in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official scverse/anndata pyproject.toml lists packaging in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official scverse/anndata pyproject.toml lists pandas in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official scverse/anndata pyproject.toml lists scipy in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official scverse/anndata pyproject.toml lists zarr in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official scverse/anndata pyproject.toml lists dask in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official scverse/anndata pyproject.toml lists aiohttp in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official scverse/anndata pyproject.toml lists requests in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official scverse/anndata pyproject.toml lists xarray in its dependency declarations for anndata."
    source_url: "https://github.com/scverse/anndata/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-016
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/scverse/anndata). README: ''anndata is a Python package for handling annotated data matrices in memory and on disk, positioned between pandas and xarray. anndata offers a…'
    source_url: https://github.com/scverse/anndata
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "anndata"
  install_command: "pip install anndata"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Philipp Angerer, Alex Wolf, Isaac Virshup, Sergei Rybakov, Ilan Gold
  type: unknown
---

# anndata

## Overview
Annotated data.

## When to use
- You are working on a pypi project and need: Annotated data.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install anndata
```

## Configuration and usage
See the upstream documentation at https://anndata.scverse.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists anndata version 0.14.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/anndata/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,253,862 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/anndata | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
