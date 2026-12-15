---
schema_version: "2.0.0"
id: "tech:trio"
record_revision: 5
kind: "library"
name: "trio"
aliases: []
summary: "A friendly Python library for async concurrency and I/O."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "trio", github_repo: "python-trio/trio"}
links:
  official_site: "https://trio.readthedocs.io/"
  documentation: "https://github.com/python-trio/trio/blob/HEAD/README.rst"
  repository: "https://github.com/python-trio/trio"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT OR Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT OR Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.35.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.35.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-01-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A friendly Python library for async concurrency and I/O."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT OR Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:anyio", relation: "alternative_to", status: "conditional", conditions: "Trio is a Python library for async concurrency and I/O with its own API, while AnyIO presents a unified asyncio and Trio API for high-level concurrency networking.", evidence_ids: ["ev-001"]}
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sortedcontainers
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official trio LICENSE file states the software is made available under either of the licenses found in LICENSE.APACHE2 or LICENSE.MIT.", source_url: "https://raw.githubusercontent.com/python-trio/trio/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-trio/trio repository presents trio as a friendly Python library for async concurrency and I/O.", source_url: "https://github.com/python-trio/trio", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-trio/trio release v0.35.0 confirms trio version 0.35.0.", source_url: "https://github.com/python-trio/trio/releases/tag/v0.35.0", source_tier: "tier1_official_primary", version_scope: "0.35.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-trio/trio releases page publishes the trio release history used for tracked majors."
    source_url: "https://github.com/python-trio/trio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-trio/trio repository is the project repository for trio."
    source_url: "https://github.com/python-trio/trio"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official trio pyproject.toml at v0.35.0 lists attrs >= 23.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/python-trio/trio/v0.35.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.35.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official trio pyproject.toml at v0.35.0 lists sortedcontainers as a dependency."
    source_url: "https://raw.githubusercontent.com/python-trio/trio/v0.35.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.35.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "trio"
  install_command: "pip install trio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-trio
  type: company
  url: https://github.com/python-trio
---

# trio

## Overview
A friendly Python library for async concurrency and I/O.

## When to use
- You are working on a pypi project and need: A friendly Python library for async concurrency and I/O.

## When to avoid
- Your license policy cannot accept MIT OR Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install trio
```

## Configuration and usage
See the upstream documentation at https://trio.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.35.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official trio LICENSE file states the software is made available under either of the licenses found in LICENSE.APACHE2 or LICENSE.MIT. | https://raw.githubusercontent.com/python-trio/trio/HEAD/LICENSE | 2026-12-15 |
| `ev-002` | Official python-trio/trio repository presents trio as a friendly Python library for async concurrency and I/O. | https://github.com/python-trio/trio | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
