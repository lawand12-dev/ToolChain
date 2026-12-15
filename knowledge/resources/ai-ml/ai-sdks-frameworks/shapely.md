---
schema_version: "2.0.0"
id: "tech:shapely"
record_revision: 3
kind: "library"
name: "shapely"
aliases: []
summary: "Manipulation and analysis of geometric objects."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "shapely", github_repo: "shapely/shapely"}
links:
  official_site: "https://shapely.readthedocs.io/"
  documentation: https://shapely.readthedocs.io/en/stable/
  repository: "https://github.com/shapely/shapely"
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
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.0", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2008-01-18"}, {major: "2", status: "current", released_at: "2022-12-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Manipulation and analysis of geometric objects."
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
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:geopandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GeoPandas builds its vector geometry operations on Shapely geometries."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:matplotlib"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Shapely geometries are plotted alongside Matplotlib charts in Python geospatial workflows."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official shapely/shapely LICENSE.txt file states BSD 3-Clause License terms for Shapely.", source_url: "https://raw.githubusercontent.com/shapely/shapely/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official shapely/shapely release 2.2.0 confirms shapely version 2.2.0.", source_url: "https://github.com/shapely/shapely/releases/tag/2.2.0", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official shapely/shapely repository presents shapely: manipulation and analysis of geometric objects in Python.", source_url: "https://github.com/shapely/shapely", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official shapely documentation describes manipulation and analysis of geometric objects in Python."
    source_url: "https://shapely.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official shapely/shapely repository is the canonical source repository for shapely."
    source_url: "https://github.com/shapely/shapely"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Shapely documentation describes Shapely as a Python package for manipulation and analysis of geometric objects, built on NumPy."
    source_url: "https://shapely.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "shapely"
  install_command: "pip install shapely"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Shapely contributors
  type: unknown
---

# shapely

## Overview
Manipulation and analysis of geometric objects.

## When to use
- You are working on a pypi project and need: Manipulation and analysis of geometric objects.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install shapely
```

## Configuration and usage
See the upstream documentation at https://shapely.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists shapely version 2.2.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/shapely/json | 2026-12-12 |
| `ev-002` | Demand evidence: 79,660,996 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/shapely | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
