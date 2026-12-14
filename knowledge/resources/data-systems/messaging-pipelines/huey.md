---
schema_version: "2.0.0"
id: "tech:huey"
record_revision: 2
kind: "library"
name: "huey"
aliases: []
summary: Huey is a lightweight alternative task queue written in Python with a clean and simple API, supporting redis, postgres, sqlite, file-system, or in-memory storage.
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["python"]
external_ids: {pypi_package: "huey", github_repo: "coleifer/huey"}
links:
  official_site: "https://huey.readthedocs.io/"
  documentation: null
  repository: "https://github.com/coleifer/huey"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.5.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.5.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-01-04"},{"major":"1","status":"eol","released_at":"2016-01-06","snapshot_path":"knowledge/versions/tech-huey/1.md","migration_url":"https://pypi.org/pypi/huey/json"},{"major":"2","status":"unknown","released_at":"2019-04-01"},{"major":"3","status":"current","released_at":"2026-04-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A little task queue."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:peewee
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists huey version 3.5.5 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/huey/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.5.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 18,158,165 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list).", "source_url": "https://pypistats.org/packages/huey", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/coleifer/huey/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/coleifer/huey", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms huey module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/huey/json","source_tier":"tier2_registry_advisory","version_scope":"3.5.5","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:huey: versions.tracked_majors (source: https://pypi.org/pypi/huey/json).'
    source_url: https://pypi.org/pypi/huey/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:huey: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/coleifer/huey).'
    source_url: https://github.com/coleifer/huey
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:psycopg for tech:huey: PyPI requires_dist of huey@3.5.5: psycopg>=3.2; extra == "postgres" (source: https://pypi.org/pypi/huey/json).'
    source_url: https://pypi.org/pypi/huey/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:peewee for tech:huey: PyPI requires_dist of huey@3.5.5: peewee>=3.17; extra == "stats" (source: https://pypi.org/pypi/huey/json).'
    source_url: https://pypi.org/pypi/huey/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/huey/json). pypi releases: major 0 last published 2015-09-26; major 2 first published 2019-04-01; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/huey/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://huey.readthedocs.io/en/latest/). Official docs: ''a lightweight alternative. huey is: a task queue written in python clean and simple API'' and ''support for redis (or valkey/redict),…'
    source_url: https://huey.readthedocs.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "huey"
  install_command: "pip install huey"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: coleifer
  type: unknown
  url: https://github.com/coleifer
---

# huey

## Overview
A little task queue.

## When to use
- You are working on a pypi project and need: A little task queue.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install huey
```

## Configuration and usage
See the upstream documentation at https://huey.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists huey version 3.5.5 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/huey/json | 2026-12-12 |
| `ev-002` | Demand evidence: 18,158,165 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/huey | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
