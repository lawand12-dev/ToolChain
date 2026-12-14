---
schema_version: "2.0.0"
id: "tech:pymssql"
record_revision: 2
kind: "library"
name: "pymssql"
aliases: []
summary: "DB-API interface to Microsoft SQL Server for Python."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["python"]
external_ids: {pypi_package: "pymssql", github_repo: "pymssql/pymssql"}
links:
  official_site: null
  documentation: https://pymssql.readthedocs.io/en/latest/
  repository: "https://github.com/pymssql/pymssql"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "LGPL-2.1-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states LGPL-2.1 license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.4.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.4.7", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: null}, {major: "1", status: "unknown", released_at: "2009-01-30"}, {major: "2", status: "current", released_at: "2013-10-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: DB-API interface to Microsoft SQL Server for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:mssql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pymssql version 2.4.7 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pymssql/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.4.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 37,385,603 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/pymssql", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies LGPL-2.1-only terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/pymssql/pymssql/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states LGPL-2.1 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/pymssql/pymssql", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms pymssql module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pymssql/json","source_tier":"tier2_registry_advisory","version_scope":"2.4.7","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pymssql: versions.tracked_majors (source: https://pypi.org/pypi/pymssql/json).'
    source_url: https://pypi.org/pypi/pymssql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:pymssql: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pymssql/pymssql).'
    source_url: https://github.com/pymssql/pymssql
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:mssql for tech:pymssql: README title: "pymssql - DB-API interface to Microsoft SQL Server". (source: https://raw.githubusercontent.com/pymssql/pymssql/HEAD/README.rst).'
    source_url: https://raw.githubusercontent.com/pymssql/pymssql/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pymssql"
  install_command: "pip install pymssql"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pymssql
  type: company
  url: https://github.com/pymssql
---

# pymssql

## Overview
DB-API interface to Microsoft SQL Server for Python.

## When to use
- You are working on a pypi project and need: DB-API interface to Microsoft SQL Server for Python.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pymssql
```

## Configuration and usage
See the upstream documentation at http://pymssql.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.4.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pymssql version 2.4.7 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pymssql/json | 2026-12-12 |
| `ev-002` | Demand evidence: 37,385,603 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/pymssql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
