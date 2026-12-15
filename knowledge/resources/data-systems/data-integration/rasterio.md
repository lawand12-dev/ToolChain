---
schema_version: "2.0.0"
id: "tech:rasterio"
record_revision: 3
kind: "library"
name: "rasterio"
aliases: []
summary: "Fast and direct raster I/O for use with NumPy."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "rasterio", github_repo: "rasterio/rasterio"}
links:
  official_site: "https://rasterio.readthedocs.io/"
  documentation: "https://github.com/rasterio/rasterio/blob/HEAD/README.rst"
  repository: "https://github.com/rasterio/rasterio"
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
  note: "Listed on the PyPI registry at version 1.5.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.5.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-11-19"}, {major: "1", status: "current", released_at: "2018-07-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast and direct raster I/O for use with NumPy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pyparsing
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:ipython
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:matplotlib
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rasterio/rasterio LICENSE.txt file states BSD-3-Clause license terms for rasterio.", source_url: "https://github.com/rasterio/rasterio/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rasterio/rasterio README presents rasterio: Fast and direct raster I/O for use with NumPy.", source_url: "https://github.com/rasterio/rasterio/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official rasterio/rasterio release 1.5.2 confirms version 1.5.2 of rasterio.", source_url: "https://github.com/rasterio/rasterio/releases/tag/1.5.2", source_tier: "tier1_official_primary", version_scope: "1.5.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rasterio/rasterio releases page publishes the release history used for tracked majors of rasterio."
    source_url: "https://github.com/rasterio/rasterio/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rasterio/rasterio pyproject.toml lists attrs among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official rasterio/rasterio pyproject.toml lists click among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official rasterio/rasterio pyproject.toml lists numpy among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official rasterio/rasterio pyproject.toml lists pyparsing among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official rasterio/rasterio pyproject.toml lists ipython among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official rasterio/rasterio pyproject.toml lists matplotlib among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official rasterio/rasterio pyproject.toml lists boto3 among the dependencies of rasterio."
    source_url: "https://github.com/rasterio/rasterio/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rasterio"
  install_command: "pip install rasterio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Rasterio contributors
  type: unknown
---

# rasterio

## Overview
Fast and direct raster I/O for use with NumPy.

## When to use
- You are working on a pypi project and need: Fast and direct raster I/O for use with NumPy.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rasterio
```

## Configuration and usage
See the upstream documentation at https://rasterio.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.5.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rasterio version 1.5.2 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/rasterio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,057,181 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/rasterio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
