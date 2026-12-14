---
schema_version: "2.0.0"
id: "tech:boolean-py"
record_revision: 2
kind: "library"
name: "boolean.py"
aliases: []
summary: "Define boolean algebras, create and parse boolean expressions and create custom boolean DSL."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "boolean-py", github_repo: "bastikr/boolean.py"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/bastikr/boolean.py"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section gives SPDX-License-Identifier BSD-2-Clause; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-04-06"},{"major":"2","status":"eol","released_at":"2016-05-11","snapshot_path":"knowledge/versions/tech-boolean-py/2.md","migration_url":"https://pypi.org/pypi/boolean-py/json"},{"major":"3","status":"eol","released_at":"2016-12-19","snapshot_path":"knowledge/versions/tech-boolean-py/3.md","migration_url":"https://pypi.org/pypi/boolean-py/json"},{"major":"4","status":"eol","released_at":"2022-05-05","snapshot_path":"knowledge/versions/tech-boolean-py/4.md","migration_url":"https://pypi.org/pypi/boolean-py/json"},{"major":"5","status":"current","released_at":"2025-04-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Define boolean algebras, create and parse boolean expressions and create custom boolean DSL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pycodestyle
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists boolean-py version 5.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/boolean-py/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 57,404,576 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/boolean-py", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies BSD-2-Clause terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/bastikr/boolean.py/HEAD/LICENSE.txt", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section gives SPDX-License-Identifier BSD-2-Clause; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/bastikr/boolean.py", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms boolean-py module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/boolean-py/json","source_tier":"tier2_registry_advisory","version_scope":"5.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:boolean-py: maintainer.name, maintainer.type (source: https://pypi.org/pypi/boolean-py/json).'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:boolean-py: PyPI requires_dist of boolean-py@5.0: pytest!=7.0.0,>=6; extra == "testing" (source: https://pypi.org/pypi/boolean-py/json).'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:boolean-py: PyPI requires_dist of boolean-py@5.0: pytest-xdist>=2; extra == "testing" (source: https://pypi.org/pypi/boolean-py/json).'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:build for tech:boolean-py: PyPI requires_dist of boolean-py@5.0: build; extra == "dev" (source: https://pypi.org/pypi/boolean-py/json).'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pycodestyle for tech:boolean-py: PyPI requires_dist of boolean-py@5.0: pycodestyle; extra == "linting" (source: https://pypi.org/pypi/boolean-py/json).'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:boolean-py: PyPI requires_dist of boolean-py@5.0: Sphinx>=3.3.1; extra == "docs" (source: https://pypi.org/pypi/boolean-py/json).'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/boolean-py/json). pypi releases: major 1 last published 2016-04-06; major 4 first published 2022-05-05; zero publishes since || pypi releases: major 2…'
    source_url: https://pypi.org/pypi/boolean-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "boolean-py"
  install_command: "pip install boolean-py"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Sebastian Kraemer
  type: unknown
---

# boolean.py

## Overview
Define boolean algebras, create and parse boolean expressions and create custom boolean DSL.

## When to use
- You are working on a pypi project and need: Define boolean algebras, create and parse boolean expressions and create custom boolean DSL.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install boolean-py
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
- Latest stable recorded at creation: 5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists boolean-py version 5.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/boolean-py/json | 2026-12-12 |
| `ev-002` | Demand evidence: 57,404,576 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/boolean-py | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
