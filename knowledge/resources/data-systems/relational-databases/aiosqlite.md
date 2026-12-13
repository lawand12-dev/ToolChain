---
schema_version: "2.0.0"
id: "tech:aiosqlite"
record_revision: 2
kind: "library"
name: "aiosqlite"
aliases: []
summary: "asyncio bridge to the standard sqlite3 module."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "aiosqlite", github_repo: "omnilib/aiosqlite"}
links:
  official_site: "https://aiosqlite.omnilib.dev"
  documentation: null
  repository: "https://github.com/omnilib/aiosqlite"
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
  note: "Listed on the PyPI registry at version 0.22.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.22.1", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2017-05-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: asyncio bridge to the standard sqlite3 module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists aiosqlite version 0.22.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/aiosqlite/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.22.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 90,922,986 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/aiosqlite", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/aiosqlite/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms aiosqlite module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/aiosqlite/json","source_tier":"tier2_registry_advisory","version_scope":"0.22.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:aiosqlite: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/omnilib/aiosqlite).'
    source_url: https://github.com/omnilib/aiosqlite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:build for tech:aiosqlite: PyPI requires_dist of aiosqlite@0.22.1: build>=1.2; extra == "dev" (source: https://pypi.org/pypi/aiosqlite/json).'
    source_url: https://pypi.org/pypi/aiosqlite/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:aiosqlite: PyPI requires_dist of aiosqlite@0.22.1: coverage[toml]==7.10.7; extra == "dev" (source: https://pypi.org/pypi/aiosqlite/json).'
    source_url: https://pypi.org/pypi/aiosqlite/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:aiosqlite: PyPI requires_dist of aiosqlite@0.22.1: mypy==1.19.0; extra == "dev" (source: https://pypi.org/pypi/aiosqlite/json).'
    source_url: https://pypi.org/pypi/aiosqlite/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:aiosqlite: PyPI requires_dist of aiosqlite@0.22.1: sphinx==8.1.3; extra == "docs" (source: https://pypi.org/pypi/aiosqlite/json).'
    source_url: https://pypi.org/pypi/aiosqlite/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiosqlite"
  install_command: "pip install aiosqlite"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: omnilib
  type: company
  url: https://github.com/omnilib
---

# aiosqlite

## Overview
asyncio bridge to the standard sqlite3 module.

## When to use
- You are working on a pypi project and need: asyncio bridge to the standard sqlite3 module.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install aiosqlite
```

## Configuration and usage
See the upstream documentation at https://aiosqlite.omnilib.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.22.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiosqlite version 0.22.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/aiosqlite/json | 2026-12-12 |
| `ev-002` | Demand evidence: 90,922,986 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/aiosqlite | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
