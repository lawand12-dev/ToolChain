---
schema_version: "2.0.0"
id: "tech:gevent"
record_revision: 3
kind: "library"
name: "gevent"
aliases: []
summary: gevent is a coroutine-based Python networking library that uses greenlet to provide a high-level synchronous API on top of the libev or libuv event loop.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "gevent", github_repo: "gevent/gevent"}
links:
  official_site: null
  documentation: "https://github.com/gevent/gevent/blob/HEAD/README.rst"
  repository: "https://github.com/gevent/gevent"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LICENSE file is the MIT License text (permission granted free of charge to deal in the Software without restriction), per official repo LICENSE file."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.9.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-07-20"},{"major":"1","status":"eol","released_at":"2013-11-26","snapshot_path":"knowledge/versions/tech-gevent/1.md","migration_url":"https://pypi.org/pypi/gevent/json"},{"major":"20","status":"eol","released_at":"2020-04-22","snapshot_path":"knowledge/versions/tech-gevent/20.md","migration_url":"https://pypi.org/pypi/gevent/json"},{"major":"21","status":"eol","released_at":"2021-01-15","snapshot_path":"knowledge/versions/tech-gevent/21.md","migration_url":"https://pypi.org/pypi/gevent/json"},{"major":"22","status":"eol","released_at":"2022-10-08","snapshot_path":"knowledge/versions/tech-gevent/22.md","migration_url":"https://pypi.org/pypi/gevent/json"},{"major":"23","status":"eol","released_at":"2023-07-11","snapshot_path":"knowledge/versions/tech-gevent/23.md","migration_url":"https://pypi.org/pypi/gevent/json"},{"major":"24","status":"unknown","released_at":"2024-02-14"},{"major":"25","status":"unknown","released_at":"2025-04-17"},{"major":"26","status":"current","released_at":"2026-04-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Coroutine-based network library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:greenlet
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official gevent/gevent LICENSE file presents the license terms for gevent.", source_url: "https://github.com/gevent/gevent/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official gevent/gevent README describes gevent and its usage.", source_url: "https://github.com/gevent/gevent/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official gevent/gevent LICENSE file text identifies the license terms for gevent.", source_url: "https://github.com/gevent/gevent/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: LICENSE file is the MIT License text (permission granted free of charge to deal in the Software without restriction), per official repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/gevent/gevent/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official gevent/gevent release 26.9.0 confirms version 26.9.0 of gevent.", source_url: "https://github.com/gevent/gevent/releases/tag/26.9.0", source_tier: "tier1_official_primary", version_scope: "26.9.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official gevent/gevent releases page publishes the 26.x release history for gevent."
    source_url: "https://github.com/gevent/gevent/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official gevent/gevent pyproject.toml manifest lists greenlet as a dependency, supporting the requires relationship with tech:greenlet."
    source_url: "https://github.com/gevent/gevent/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official gevent/gevent setup.py manifest lists dnspython as a dependency, supporting the requires relationship with tech:dnspython."
    source_url: "https://github.com/gevent/gevent/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official gevent/gevent setup.py manifest lists psutil as a dependency, supporting the requires relationship with tech:psutil."
    source_url: "https://github.com/gevent/gevent/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official gevent/gevent setup.py manifest lists sphinx as a dependency, supporting the requires relationship with tech:sphinx."
    source_url: "https://github.com/gevent/gevent/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official gevent/gevent setup.py manifest lists requests as a dependency, supporting the requires relationship with tech:requests."
    source_url: "https://github.com/gevent/gevent/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official gevent/gevent setup.py manifest lists coverage as a dependency, supporting the requires relationship with tech:coverage."
    source_url: "https://github.com/gevent/gevent/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official gevent/gevent releases page lists versioned gevent releases across its history."
    source_url: "https://github.com/gevent/gevent/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/gevent/gevent/blob/master/docs/_about.rst). README.rst includes docs/_about.rst: ''gevent is a coroutine-based Python networking library that uses greenlet to provide a h…'
    source_url: https://github.com/gevent/gevent/blob/master/docs/_about.rst
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "gevent"
  install_command: "pip install gevent"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jason Madden
  type: unknown
---

# gevent

## Overview
Coroutine-based network library.

## When to use
- You are working on a pypi project and need: Coroutine-based network library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install gevent
```

## Configuration and usage
See the upstream documentation at http://www.gevent.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists gevent version 26.9.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/gevent/json | 2026-12-12 |
| `ev-002` | Demand evidence: 27,512,626 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/gevent | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
