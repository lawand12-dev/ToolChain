---
schema_version: "2.0.0"
id: "tech:zarr"
record_revision: 3
kind: "library"
name: "zarr"
aliases: []
summary: "An implementation of chunked, compressed, N-dimensional arrays for Python."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {pypi_package: "zarr", github_repo: "zarr-developers/zarr-python"}
links:
  official_site: "https://zarr.readthedocs.io/"
  documentation: "https://github.com/zarr-developers/zarr-python/blob/HEAD/README.md"
  repository: "https://github.com/zarr-developers/zarr-python"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-12-18"},{"major":"1","status":"eol","released_at":"2016-05-17","snapshot_path":"knowledge/versions/tech-zarr/1.md","migration_url":"https://pypi.org/pypi/zarr/json"},{"major":"2","status":"unknown","released_at":"2016-09-02"},{"major":"3","status":"current","released_at":"2025-01-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An implementation of chunked, compressed, N-dimensional arrays for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:typer
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:fsspec
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official zarr-developers/zarr-python LICENSE.txt file states MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/zarr-developers/zarr-python/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official zarr-developers/zarr-python repository is the project repository presenting the zarr source.", source_url: "https://github.com/zarr-developers/zarr-python", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official zarr-developers/zarr-python release v3.4.2 publishes version 3.4.2 of the project.", source_url: "https://github.com/zarr-developers/zarr-python/releases/tag/v3.4.2", source_tier: "tier1_official_primary", version_scope: "3.4.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official zarr-developers/zarr-python releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/zarr-developers/zarr-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official zarr-developers/zarr-python pyproject.toml manifest at HEAD lists numpy in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/zarr-developers/zarr-python/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official zarr-developers/zarr-python pyproject.toml manifest at HEAD lists packaging in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/zarr-developers/zarr-python/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official zarr-developers/zarr-python pyproject.toml manifest at HEAD lists typer in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/zarr-developers/zarr-python/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official zarr-developers/zarr-python pyproject.toml manifest at HEAD lists fsspec in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/zarr-developers/zarr-python/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official zarr-developers/zarr-python releases page lists versioned releases of the zarr project."
    source_url: "https://github.com/zarr-developers/zarr-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "zarr"
  install_command: "pip install zarr"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jakirkham, Norman Rzepka, Ryan Abernathey, David Stansby, Deepak Cherian
  type: unknown
---

# zarr

## Overview
An implementation of chunked, compressed, N-dimensional arrays for Python.

## When to use
- You are working on a pypi project and need: An implementation of chunked, compressed, N-dimensional arrays for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install zarr
```

## Configuration and usage
See the upstream documentation at https://zarr.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists zarr version 3.4.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/zarr/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,774,954 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/zarr | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
