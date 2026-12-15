---
schema_version: "2.0.0"
id: "tech:pyproj"
record_revision: 3
kind: "library"
name: "pyproj"
aliases: []
summary: "Python interface to PROJ (cartographic projections and coordinate transformations library)."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "pyproj", github_repo: "pyproj4/pyproj"}
links:
  official_site: "https://pyproj4.github.io/pyproj/"
  documentation: "https://github.com/pyproj4/pyproj/blob/HEAD/README.md"
  repository: "https://github.com/pyproj4/pyproj"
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
  note: "Listed on the PyPI registry at version 3.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.8.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2006-10-20"},{"major":"2","status":"unknown","released_at":"2019-03-08"},{"major":"3","status":"current","released_at":"2020-11-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python interface to PROJ (cartographic projections and coordinate transformations library)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:shapely"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyproj's optional shapely dependency integrates PROJ transformations with Shapely geometry operations."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:pip"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyproj is distributed as a PyPI package installed with pip."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyproj4/pyproj LICENSE file is the license text for pyproj (MIT).", source_url: "https://github.com/pyproj4/pyproj/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyproj4/pyproj release 3.8.0 confirms version 3.8.0 of pyproj.", source_url: "https://github.com/pyproj4/pyproj/releases/tag/3.8.0", source_tier: "tier1_official_primary", version_scope: "3.8.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD declares pyproj: Python interface to PROJ (cartographic projections and coordinate transformations library).", source_url: "https://github.com/pyproj4/pyproj/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyproj4/pyproj release 3.8.0 is part of the published release history for pyproj."
    source_url: "https://github.com/pyproj4/pyproj/releases/tag/3.8.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.8.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README at HEAD presents pyproj as the Python interface to PROJ for cartographic projections and coordinate transformations."
    source_url: "https://github.com/pyproj4/pyproj/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD describes pyproj as the Python interface to PROJ for cartographic projections and coordinate transformations."
    source_url: "https://github.com/pyproj4/pyproj/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyproj"
  install_command: "pip install pyproj"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyproj contributors
  type: unknown
---

# pyproj

## Overview
Python interface to PROJ (cartographic projections and coordinate transformations library).

## When to use
- You are working on a pypi project and need: Python interface to PROJ (cartographic projections and coordinate transformations library).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyproj
```

## Configuration and usage
See the upstream documentation at https://pyproj4.github.io/pyproj/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyproj version 3.8.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pyproj/json | 2026-12-12 |
| `ev-002` | Demand evidence: 26,757,288 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/pyproj | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
