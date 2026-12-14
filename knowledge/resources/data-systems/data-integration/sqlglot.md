---
schema_version: "2.0.0"
id: "tech:sqlglot"
record_revision: 2
kind: "library"
name: "sqlglot"
aliases: []
summary: "An easily customizable SQL parser and transpiler."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "sqlglot", github_repo: "tobymao/sqlglot"}
links:
  official_site: "https://sqlglot.com/sqlglot.html"
  documentation: https://sqlglot.com/
  repository: "https://github.com/tobymao/sqlglot"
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
  note: "Listed on the PyPI registry at version 30.40.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"30.40.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-03-18"},{"major":"1","status":"eol","released_at":"2021-07-24","snapshot_path":"knowledge/versions/tech-sqlglot/1.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"2","status":"eol","released_at":"2022-04-21","snapshot_path":"knowledge/versions/tech-sqlglot/2.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"3","status":"eol","released_at":"2022-06-24","snapshot_path":"knowledge/versions/tech-sqlglot/3.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"4","status":"eol","released_at":"2022-07-12","snapshot_path":"knowledge/versions/tech-sqlglot/4.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"5","status":"eol","released_at":"2022-08-24","snapshot_path":"knowledge/versions/tech-sqlglot/5.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"6","status":"eol","released_at":"2022-09-06","snapshot_path":"knowledge/versions/tech-sqlglot/6.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"7","status":"eol","released_at":"2022-10-12","snapshot_path":"knowledge/versions/tech-sqlglot/7.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"8","status":"eol","released_at":"2022-10-17","snapshot_path":"knowledge/versions/tech-sqlglot/8.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"9","status":"eol","released_at":"2022-10-20","snapshot_path":"knowledge/versions/tech-sqlglot/9.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"10","status":"eol","released_at":"2022-11-08","snapshot_path":"knowledge/versions/tech-sqlglot/10.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"11","status":"eol","released_at":"2023-02-08","snapshot_path":"knowledge/versions/tech-sqlglot/11.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"12","status":"eol","released_at":"2023-05-04","snapshot_path":"knowledge/versions/tech-sqlglot/12.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"13","status":"eol","released_at":"2023-05-15","snapshot_path":"knowledge/versions/tech-sqlglot/13.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"14","status":"eol","released_at":"2023-05-24","snapshot_path":"knowledge/versions/tech-sqlglot/14.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"15","status":"eol","released_at":"2023-06-02","snapshot_path":"knowledge/versions/tech-sqlglot/15.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"16","status":"eol","released_at":"2023-06-12","snapshot_path":"knowledge/versions/tech-sqlglot/16.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"17","status":"eol","released_at":"2023-07-04","snapshot_path":"knowledge/versions/tech-sqlglot/17.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"18","status":"eol","released_at":"2023-08-29","snapshot_path":"knowledge/versions/tech-sqlglot/18.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"19","status":"eol","released_at":"2023-10-30","snapshot_path":"knowledge/versions/tech-sqlglot/19.md","migration_url":"https://pypi.org/pypi/sqlglot/json"},{"major":"20","status":"unknown","released_at":"2023-12-07"},{"major":"21","status":"unknown","released_at":"2024-02-07"},{"major":"22","status":"unknown","released_at":"2024-02-26"},{"major":"23","status":"unknown","released_at":"2024-03-18"},{"major":"24","status":"unknown","released_at":"2024-05-21"},{"major":"25","status":"unknown","released_at":"2024-06-05"},{"major":"26","status":"unknown","released_at":"2024-12-10"},{"major":"27","status":"unknown","released_at":"2025-07-07"},{"major":"28","status":"unknown","released_at":"2025-11-17"},{"major":"29","status":"unknown","released_at":"2026-02-23"},{"major":"30","status":"current","released_at":"2026-03-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An easily customizable SQL parser and transpiler."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:postgresql
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:sqlite
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists sqlglot version 30.40.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/sqlglot/json", "source_tier": "tier2_registry_advisory", "version_scope": "30.40.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 104,246,454 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/sqlglot", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms sqlglot module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/sqlglot/json","source_tier":"tier2_registry_advisory","version_scope":"30.40.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sqlglot: versions.tracked_majors (source: https://pypi.org/pypi/sqlglot/json).'
    source_url: https://pypi.org/pypi/sqlglot/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:sqlglot: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tobymao/sqlglot).'
    source_url: https://github.com/tobymao/sqlglot
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:postgresql for tech:sqlglot: README documents translating PostgreSQL (e.g. STRING_AGG) via sqlglot dialect support. (source: https://raw.githubusercontent.com/tobymao/sqlglot/main/README.md).'
    source_url: https://raw.githubusercontent.com/tobymao/sqlglot/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:sqlite for tech:sqlglot: README dialect support table lists SQLite as an officially supported dialect. (source: https://raw.githubusercontent.com/tobymao/sqlglot/main/README.md).'
    source_url: https://raw.githubusercontent.com/tobymao/sqlglot/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:pandas for tech:sqlglot: README states "the foundation can be easily integrated with fast compute kernels, such as Arrow and Pandas". (source:…'
    source_url: https://raw.githubusercontent.com/tobymao/sqlglot/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/sqlglot/json). pypi releases: major 0 last published 2021-07-23; major 5 first published 2022-08-24; zero publishes since || pypi releases: major 1 la…'
    source_url: https://pypi.org/pypi/sqlglot/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sqlglot"
  install_command: "pip install sqlglot"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tobymao
  type: unknown
  url: https://github.com/tobymao
---

# sqlglot

## Overview
An easily customizable SQL parser and transpiler.

## When to use
- You are working on a pypi project and need: An easily customizable SQL parser and transpiler.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sqlglot
```

## Configuration and usage
See the upstream documentation at https://sqlglot.com/sqlglot.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 30.40.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sqlglot version 30.40.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/sqlglot/json | 2026-12-12 |
| `ev-002` | Demand evidence: 104,246,454 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/sqlglot | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
