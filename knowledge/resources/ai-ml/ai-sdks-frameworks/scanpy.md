---
schema_version: "2.0.0"
id: "tech:scanpy"
record_revision: 3
kind: "library"
name: "scanpy"
aliases: []
summary: Scanpy is a scalable toolkit for analyzing single-cell gene expression data built jointly with anndata, including preprocessing, visualization, clustering, trajectory inference and differential expression testing.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "scanpy", github_repo: "scverse/scanpy"}
links:
  official_site: "https://scanpy.scverse.org/"
  documentation: "https://scanpy.scverse.org/en/stable/"
  repository: "https://github.com/scverse/scanpy"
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
  note: "Listed on the PyPI registry at version 1.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.13.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2017-07-24"}, {major: "1", status: "current", released_at: "2018-03-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Single-Cell Analysis in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anndata
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:h5py
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:joblib
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:matplotlib
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:networkx
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:numba
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:pandas
    relation: requires
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:scikit-learn
    relation: requires
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:scipy
    relation: requires
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:statsmodels
    relation: requires
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:tqdm
    relation: requires
    status: verified
    evidence_ids: ["ev-018"]
  - target_id: tech:zarr
    relation: requires
    status: verified
    evidence_ids: ["ev-019"]
  - target_id: tech:dask
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-020"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official scverse/scanpy LICENSE file sets out the license terms for scanpy.", source_url: "https://github.com/scverse/scanpy/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official scverse/scanpy repository contains the scanpy source code and README documentation.", source_url: "https://github.com/scverse/scanpy", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official scverse/scanpy pyproject.toml describes the scanpy package configuration.", source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official scverse/scanpy releases page publishes the scanpy release history, including the 1.x line."
    source_url: "https://github.com/scverse/scanpy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official scverse/scanpy pyproject.toml defines the scanpy package configuration."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official scverse/scanpy pyproject.toml lists anndata in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official scverse/scanpy pyproject.toml lists h5py in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official scverse/scanpy pyproject.toml lists joblib in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official scverse/scanpy pyproject.toml lists matplotlib in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official scverse/scanpy pyproject.toml lists networkx in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official scverse/scanpy pyproject.toml lists numba in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official scverse/scanpy pyproject.toml lists numpy in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official scverse/scanpy pyproject.toml lists packaging in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official scverse/scanpy pyproject.toml lists pandas in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official scverse/scanpy pyproject.toml lists scikit-learn in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official scverse/scanpy pyproject.toml lists scipy in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official scverse/scanpy pyproject.toml lists statsmodels in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official scverse/scanpy pyproject.toml lists tqdm in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official scverse/scanpy pyproject.toml lists zarr in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official scverse/scanpy pyproject.toml lists dask in its dependency declarations for scanpy."
    source_url: "https://github.com/scverse/scanpy/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-021
    claim: 'Staging draft evidence: summary enriched from official page (source: https://scanpy.scverse.org/). Official site: ''Scanpy is a scalable toolkit for analyzing single-cell gene expression data built jointly with anndata. It includes preprocessing, visualizati…'
    source_url: https://scanpy.scverse.org/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "scanpy"
  install_command: "pip install scanpy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: scverse
  type: company
  url: https://github.com/scverse
---

# scanpy

## Overview
Single-Cell Analysis in Python.

## When to use
- You are working on a pypi project and need: Single-Cell Analysis in Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install scanpy
```

## Configuration and usage
See the upstream documentation at https://scanpy.scverse.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists scanpy version 1.13.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/scanpy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,289,813 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/scanpy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
