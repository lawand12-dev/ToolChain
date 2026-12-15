---
schema_version: "2.0.0"
id: "tech:xarray"
record_revision: 3
kind: "library"
name: "xarray"
aliases: []
summary: "N-D labeled arrays and datasets in Python."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "xarray", github_repo: "pydata/xarray"}
links:
  official_site: "https://docs.xarray.dev"
  documentation: https://xarray.dev
  repository: "https://github.com/pydata/xarray"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2026.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.12.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-01-22"},{"major":"2022","status":"eol","released_at":"2022-03-02","snapshot_path":"knowledge/versions/tech-xarray/2022.md","migration_url":"https://pypi.org/pypi/xarray/json"},{"major":"2023","status":"eol","released_at":"2023-01-18","snapshot_path":"knowledge/versions/tech-xarray/2023.md","migration_url":"https://pypi.org/pypi/xarray/json"},{"major":"2024","status":"unknown","released_at":"2024-01-17"},{"major":"2025","status":"unknown","released_at":"2025-01-03"},{"major":"2026","status":"current","released_at":"2026-01-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: N-D labeled arrays and datasets in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:scipy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:numba
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:zarr
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:fsspec
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:arrow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:dask
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:cartopy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:matplotlib
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pydata/xarray LICENSE at tag v2026.12.0 states xarray is distributed under Apache-2.0 terms.", source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "2026.12.0", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,050,740 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/xarray", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official pydata/xarray release v2026.12.0 confirms latest stable version 2026.12.0.", source_url: "https://github.com/pydata/xarray/releases/tag/v2026.12.0", source_tier: "tier1_official_primary", version_scope: "2026.12.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pydata/xarray releases page publishes the xarray release history used for tracked majors, including the 2026.x line."
    source_url: "https://github.com/pydata/xarray/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pydata/xarray repository contains the xarray source code."
    source_url: "https://github.com/pydata/xarray"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares numpy>=2.2 as a core dependency."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares packaging>=25.0 as a core dependency."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares pandas>=2.3 as a core dependency."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares scipy>=1.16 under extra \"accel\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares numba>=0.62 under extra \"accel\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares zarr>=3.1 under extra \"io\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares fsspec under extra \"io\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares pyarrow under extra \"arrow\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares dask[complete] under extra \"parallel\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares cartopy>=0.25 under extra \"viz\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pydata/xarray pyproject.toml at tag v2026.12.0 declares matplotlib>=3.10 under extra \"viz\"."
    source_url: "https://github.com/pydata/xarray/blob/v2026.12.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pydata/xarray releases page lists xarray releases with their publication dates."
    source_url: "https://github.com/pydata/xarray/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "xarray"
  install_command: "pip install xarray"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pydata
  type: company
  url: https://github.com/pydata
---

# xarray

## Overview
N-D labeled arrays and datasets in Python.

## When to use
- You are working on a pypi project and need: N-D labeled arrays and datasets in Python.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install xarray
```

## Configuration and usage
See the upstream documentation at https://docs.xarray.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2026.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xarray version 2026.12.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/xarray/json | 2026-12-12 |
| `ev-002` | Demand evidence: 13,050,740 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/xarray | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
