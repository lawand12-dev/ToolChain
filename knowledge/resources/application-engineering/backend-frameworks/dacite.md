---
schema_version: "2.0.0"
id: "tech:dacite"
record_revision: 3
kind: "library"
name: "dacite"
aliases: []
summary: "Simple creation of data classes from dictionaries."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "dacite", github_repo: "konradhalas/dacite"}
links:
  official_site: null
  documentation: "https://github.com/konradhalas/dacite/blob/master/README.md"
  repository: "https://github.com/konradhalas/dacite"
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
  note: "Listed on the PyPI registry at version 1.9.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-03-03"}, {major: "1", status: "current", released_at: "2019-05-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Simple creation of data classes from dictionaries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dacite LICENSE file states MIT terms.", source_url: "https://raw.githubusercontent.com/konradhalas/dacite/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official konradhalas/dacite repository presents dacite as simple creation of data classes from dictionaries.", source_url: "https://github.com/konradhalas/dacite", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official konradhalas/dacite release v1.9.3 confirms dacite version 1.9.3.", source_url: "https://github.com/konradhalas/dacite/releases/tag/v1.9.3", source_tier: "tier1_official_primary", version_scope: "1.9.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official konradhalas/dacite repository is the project repository for dacite."
    source_url: "https://github.com/konradhalas/dacite"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dacite setup.py lists pytest>=5 in the dev extra."
    source_url: "https://raw.githubusercontent.com/konradhalas/dacite/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dacite setup.py lists pytest-cov in the dev extra."
    source_url: "https://raw.githubusercontent.com/konradhalas/dacite/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dacite setup.py lists mypy in the dev extra."
    source_url: "https://raw.githubusercontent.com/konradhalas/dacite/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "dacite"
  install_command: "pip install dacite"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Konrad Hałas
  type: unknown
---

# dacite

## Overview
Simple creation of data classes from dictionaries.

## When to use
- You are working on a pypi project and need: Simple creation of data classes from dictionaries.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install dacite
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.9.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official dacite LICENSE file states MIT terms. | https://raw.githubusercontent.com/konradhalas/dacite/HEAD/LICENSE | 2026-12-15 |
| `ev-002` | Official konradhalas/dacite repository presents dacite as simple creation of data classes from dictionaries. | https://github.com/konradhalas/dacite | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
