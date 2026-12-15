---
schema_version: "2.0.0"
id: "tech:uvloop"
record_revision: 3
kind: "library"
name: "uvloop"
aliases: []
summary: "Fast implementation of asyncio event loop on top of libuv."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "uvloop", github_repo: "MagicStack/uvloop"}
links:
  official_site: null
  documentation: "https://github.com/MagicStack/uvloop/blob/HEAD/README.rst"
  repository: "https://github.com/MagicStack/uvloop"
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
  note: "Listed on the PyPI registry at version 0.24.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.24.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-04-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast implementation of asyncio event loop on top of libuv."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:cython"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "uvloop builds its Cython extension modules with Cython for CPython."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: tech:python
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE-APACHE file in the uvloop repository states Apache-2.0 terms.", source_url: "https://github.com/MagicStack/uvloop/blob/HEAD/LICENSE-APACHE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official uvloop repository README describes uvloop and its usage.", source_url: "https://github.com/MagicStack/uvloop/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official setup.py manifest in the uvloop repository declares the uvloop package.", source_url: "https://github.com/MagicStack/uvloop/blob/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official MagicStack/uvloop releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/MagicStack/uvloop/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MagicStack/uvloop releases page lists published uvloop releases."
    source_url: "https://github.com/MagicStack/uvloop/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official setup.py manifest in the uvloop repository declares the uvloop package and its dependencies."
    source_url: "https://github.com/MagicStack/uvloop/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official uvloop repository README describes uvloop usage and integration."
    source_url: "https://github.com/MagicStack/uvloop/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "uvloop"
  install_command: "pip install uvloop"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: MagicStack
  type: company
  url: https://github.com/MagicStack
---

# uvloop

## Overview
Fast implementation of asyncio event loop on top of libuv.

## When to use
- You are working on a pypi project and need: Fast implementation of asyncio event loop on top of libuv.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install uvloop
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
- Latest stable recorded at creation: 0.24.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists uvloop version 0.24.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/uvloop/json | 2026-12-12 |
| `ev-002` | Demand evidence: 302,712,791 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/uvloop | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
