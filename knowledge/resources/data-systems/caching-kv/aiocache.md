---
schema_version: "2.0.0"
id: "tech:aiocache"
record_revision: 3
kind: "library"
name: "aiocache"
aliases: []
summary: aiocache is an asyncio cache supporting multiple backends including memory, redis, and memcached, aiming for simplicity over specialization.
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["python"]
external_ids: {pypi_package: "aiocache", github_repo: "aio-libs/aiocache"}
links:
  official_site: null
  documentation: "https://github.com/aio-libs/aiocache/blob/HEAD/README.rst"
  repository: "https://github.com/aio-libs/aiocache"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo lists a LICENSE file (commit message 'Add Apache 2 licences'); no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.12.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12.3", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2016-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Multi backend asyncio cache."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "aiocache is imported from Python asyncio code as a caching toolkit."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:redis"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "aiocache supports Redis as a cache backend alongside in-memory caching."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the aiocache repository states BSD-3-Clause terms.", source_url: "https://github.com/aio-libs/aiocache/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aiocache repository README describes aiocache and its usage.", source_url: "https://github.com/aio-libs/aiocache/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aio-libs/aiocache repository presents the aiocache project.", source_url: "https://github.com/aio-libs/aiocache", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official aio-libs/aiocache releases page publishes the 0.x release history used for tracked majors.", source_url: "https://github.com/aio-libs/aiocache/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo lists a LICENSE file (commit message 'Add Apache 2 licences'); no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/aio-libs/aiocache", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-006", claim: "Official pyproject.toml manifest in the aiocache repository declares the aiocache package.", source_url: "https://github.com/aio-libs/aiocache/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-007"
    claim: "Official aio-libs/aiocache releases page lists published aiocache releases."
    source_url: "https://github.com/aio-libs/aiocache/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the aiocache repository declares the aiocache package and its dependencies."
    source_url: "https://github.com/aio-libs/aiocache/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/aio-libs/aiocache). README.rst: ''Asyncio cache supporting multiple backends (memory, redis, memcached, etc.).'' and ''This library aims for simplicity over specialization.'''
    source_url: https://github.com/aio-libs/aiocache
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiocache"
  install_command: "pip install aiocache"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Manuel Miranda
  type: unknown
---

# aiocache

## Overview
Multi backend asyncio cache.

## When to use
- You are working on a pypi project and need: Multi backend asyncio cache.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install aiocache
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.12.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiocache version 0.12.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/aiocache/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,046,194 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/aiocache | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
