---
schema_version: "2.0.0"
id: "tech:rioxarray"
record_revision: 3
kind: "library"
name: "rioxarray"
aliases: []
summary: "Geospatial xarray extension powered by rasterio."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "rioxarray", github_repo: "vylor/rioxarray"}
links:
  official_site: "https://vylor.github.io/rioxarray/"
  documentation: "https://github.com/vylor/rioxarray/blob/HEAD/README.rst"
  repository: "https://github.com/vylor/rioxarray"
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
  note: "Listed on the PyPI registry at version 0.25.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.25.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-04-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Geospatial xarray extension powered by rasterio."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:rasterio
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:xarray
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:pyproj
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:scipy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vylor/rioxarray LICENSE file states Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/vylor/rioxarray/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vylor/rioxarray repository is the project repository presenting the rioxarray source.", source_url: "https://github.com/vylor/rioxarray", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official vylor/rioxarray release 0.25.2 publishes version 0.25.2 of the project.", source_url: "https://github.com/vylor/rioxarray/releases/tag/0.25.2", source_tier: "tier1_official_primary", version_scope: "0.25.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vylor/rioxarray releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/vylor/rioxarray/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vylor/rioxarray pyproject.toml manifest at HEAD lists rasterio in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/vylor/rioxarray/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official vylor/rioxarray pyproject.toml manifest at HEAD lists xarray in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/vylor/rioxarray/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official vylor/rioxarray pyproject.toml manifest at HEAD lists pyproj in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/vylor/rioxarray/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official vylor/rioxarray pyproject.toml manifest at HEAD lists numpy in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/vylor/rioxarray/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official vylor/rioxarray pyproject.toml manifest at HEAD lists scipy in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/vylor/rioxarray/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rioxarray"
  install_command: "pip install rioxarray"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: rioxarray Contributors
  type: unknown
---

# rioxarray

## Overview
Geospatial xarray extension powered by rasterio.

## When to use
- You are working on a pypi project and need: Geospatial xarray extension powered by rasterio.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rioxarray
```

## Configuration and usage
See the upstream documentation at https://vylor.github.io/rioxarray/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.25.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rioxarray version 0.25.2 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/rioxarray/json | 2026-12-12 |
| `ev-002` | Demand evidence: 963,475 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/rioxarray | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
