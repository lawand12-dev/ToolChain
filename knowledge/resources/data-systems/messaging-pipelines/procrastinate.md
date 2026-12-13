---
schema_version: "2.0.0"
id: "tech:procrastinate"
record_revision: 2
kind: "library"
name: "procrastinate"
aliases: []
summary: "Postgres-based distributed task processing library."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "procrastinate", github_repo: "procrastinate-org/procrastinate"}
links:
  official_site: "https://procrastinate.readthedocs.io/"
  documentation: null
  repository: "https://github.com/procrastinate-org/procrastinate"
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
  note: "Listed on the PyPI registry at version 3.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.12.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-08-15"}, {major: "1", status: "unknown", released_at: "2024-01-13"}, {major: "2", status: "unknown", released_at: "2024-03-10"}, {major: "3", status: "current", released_at: "2025-01-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Postgres-based distributed task processing library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:asgiref
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:croniter
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists procrastinate version 3.12.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/procrastinate/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.12.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,547,907 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list).", "source_url": "https://pypistats.org/packages/procrastinate", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms procrastinate module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/procrastinate/json","source_tier":"tier2_registry_advisory","version_scope":"3.12.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:procrastinate: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:asgiref for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: asgiref (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: attrs (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:croniter for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: croniter>=6.1 (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: packaging (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:psycopg for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: psycopg[pool] (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: python-dateutil (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:psycopg2-binary for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: psycopg2-binary; extra == "aiopg" (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:alembic for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: alembic; extra == "alembic" (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:django for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: django>=2.2; extra == "django" (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: sphinx; extra == "sphinx" (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:procrastinate: PyPI requires_dist of procrastinate@3.12.0: sqlalchemy~=2.0; extra == "sqlalchemy" (source: https://pypi.org/pypi/procrastinate/json).'
    source_url: https://pypi.org/pypi/procrastinate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "procrastinate"
  install_command: "pip install procrastinate"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Eric Lemoine, Kai Schlamp
  type: unknown
---

# procrastinate

## Overview
Postgres-based distributed task processing library.

## When to use
- You are working on a pypi project and need: Postgres-based distributed task processing library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install procrastinate
```

## Configuration and usage
See the upstream documentation at https://procrastinate.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists procrastinate version 3.12.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/procrastinate/json | 2026-12-12 |
| `ev-002` | Demand evidence: 4,547,907 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/procrastinate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
