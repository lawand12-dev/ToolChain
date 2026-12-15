---
schema_version: "2.0.0"
id: "tech:cartopy"
record_revision: 3
kind: "library"
name: "Cartopy"
aliases: []
summary: "A Python library for cartographic visualizations with Matplotlib."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "Cartopy", github_repo: "SciTools/cartopy"}
links:
  official_site: "https://cartopy.readthedocs.io/stable/"
  documentation: https://cartopy.readthedocs.io/
  repository: "https://github.com/SciTools/cartopy"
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
  note: "Listed on the PyPI registry at version 0.26.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python library for cartographic visualizations with Matplotlib."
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
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyproj
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fiona
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official SciTools/cartopy LICENSE at tag v0.26.0 states Cartopy is distributed under BSD-3-Clause terms.", source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.26.0", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,410,155 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/cartopy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official SciTools/cartopy release v0.26.0 confirms latest stable version 0.26.0.", source_url: "https://github.com/SciTools/cartopy/releases/tag/v0.26.0", source_tier: "tier1_official_primary", version_scope: "0.26.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SciTools/cartopy repository contains the Cartopy source code."
    source_url: "https://github.com/SciTools/cartopy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SciTools/cartopy GitHub repository hosts the Cartopy source code and README documentation."
    source_url: "https://github.com/SciTools/cartopy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares numpy>=1.26 as a core dependency."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares matplotlib>=3.8 as a core dependency."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares shapely>=2.0 as a core dependency."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares packaging>=21 as a core dependency."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares pyproj>=3.6 as a core dependency."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares sphinx under extra \"doc\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares fiona under extra \"speedups\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares pillow>=9.1 under extra \"ows\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares scipy>=1.11 under extra \"plotting\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares beautifulsoup4 under extra \"srtm\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares pytest>=5.1.2 under extra \"test\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares pytest-xdist under extra \"test\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official SciTools/cartopy pyproject.toml at tag v0.26.0 declares pytest-cov under extra \"test\"."
    source_url: "https://github.com/SciTools/cartopy/blob/v0.26.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.26.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "Cartopy"
  install_command: "pip install Cartopy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: UK Met Office
  type: unknown
---

# Cartopy

## Overview
A Python library for cartographic visualizations with Matplotlib.

## When to use
- You are working on a pypi project and need: A Python library for cartographic visualizations with Matplotlib.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Cartopy
```

## Configuration and usage
See the upstream documentation at https://cartopy.readthedocs.io/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Cartopy version 0.26.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/Cartopy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,410,155 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/cartopy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
