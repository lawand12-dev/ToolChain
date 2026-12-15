---
schema_version: "2.0.0"
id: "tech:asyncpg"
record_revision: 3
kind: "library"
name: "asyncpg"
aliases: []
summary: asyncpg is a database interface library designed specifically for PostgreSQL and Python/asyncio, implementing the PostgreSQL server binary protocol efficiently.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "asyncpg", github_repo: "MagicStack/asyncpg"}
links:
  official_site: null
  documentation: "https://github.com/MagicStack/asyncpg/blob/HEAD/README.rst"
  repository: "https://github.com/MagicStack/asyncpg"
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
  note: "Listed on the PyPI registry at version 0.32.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.32.0", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2016-07-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An asyncio PostgreSQL driver."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "asyncpg is a Python asyncio PostgreSQL driver."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "asyncpg provides an efficient PostgreSQL interface for Python asyncio applications."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MagicStack/asyncpg LICENSE contains the license text for asyncpg.", source_url: "https://raw.githubusercontent.com/MagicStack/asyncpg/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MagicStack/asyncpg release v0.32.0 confirms latest stable asyncpg version 0.32.0.", source_url: "https://github.com/MagicStack/asyncpg/releases/tag/v0.32.0", source_tier: "tier1_official_primary", version_scope: "0.32.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official MagicStack/asyncpg release v0.32.0 is a 0.x release of asyncpg used for tracked majors.", source_url: "https://github.com/MagicStack/asyncpg/releases/tag/v0.32.0", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official MagicStack/asyncpg pyproject.toml declares the package name asyncpg.", source_url: "https://raw.githubusercontent.com/MagicStack/asyncpg/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official MagicStack/asyncpg repository hosts the asyncpg source code."
    source_url: "https://github.com/MagicStack/asyncpg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MagicStack/asyncpg pyproject.toml declares a dependency on async_timeout for asyncpg."
    source_url: "https://raw.githubusercontent.com/MagicStack/asyncpg/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/MagicStack/asyncpg). README.rst: ''asyncpg is a database interface library designed specifically for PostgreSQL and Python/asyncio.'' and ''asyncpg is an efficient, clean i…'
    source_url: https://github.com/MagicStack/asyncpg
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "asyncpg"
  install_command: "pip install asyncpg"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: MagicStack
  type: company
  url: https://github.com/MagicStack
---

# asyncpg

## Overview
An asyncio PostgreSQL driver.

## When to use
- You are working on a pypi project and need: An asyncio PostgreSQL driver.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install asyncpg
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
- Latest stable recorded at creation: 0.32.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists asyncpg version 0.32.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/asyncpg/json | 2026-12-12 |
| `ev-002` | Demand evidence: 162,305,590 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/asyncpg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
