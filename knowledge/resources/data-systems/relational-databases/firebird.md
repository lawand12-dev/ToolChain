---
schema_version: "2.0.0"
id: tech:firebird
record_revision: 1
kind: database_engine
name: "Firebird"
aliases: []
summary: "Embeddable and server relational database providing SQL, stored procedures, and triggers with a small footprint for desktop and service applications."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "embedded", "open-source", "self-hosted"]
maintainer:
  name: "Firebird Foundation"
  type: foundation
  url: "https://firebirdsql.org"
external_ids:
  github_repo: FirebirdSQL/firebird
links:
  official_site: "https://firebirdsql.org/"
  documentation: "https://firebirdsql.org/en/documentation/"
  repository: "https://github.com/FirebirdSQL/firebird"
license:
  spdx: "IDPL-1.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Firebird is free open-source software under IDPL-1.0 for the engine; commercial support offerings are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["SQL", "C++"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "5.0.4"
  lts: null
  tracked_majors:
    - major: '3'
      status: unknown
      released_at: '2021-11-17'
    - major: '4'
      status: current
      released_at: '2021-06-01'
    - major: '5'
      status: current
      released_at: '2024-01-11'
fit:
  use_when:
    - {statement: "Desktop, offline, and embedded applications needing a full relational database with stored procedures in a single deployable engine.", evidence_ids: ["ev-002"]}
    - {statement: "Legacy and service applications already using Firebird SQL, triggers, and native or Jaybird drivers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need PostgreSQL-class extensions, JSON operators, or cloud-native distributed replication beyond Firebird architecture.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A compact embeddable engine with mature SQL reduces deployment friction, at the cost of a smaller modern extension and tooling ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are relational SQL databases; Firebird emphasizes a compact embeddable and server footprint while PostgreSQL emphasizes extensibility.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: alternative_to, status: conditional, conditions: "Both embed relational storage in applications; Firebird adds server mode, stored procedures, and multi-user concurrency beyond SQLite.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both serve relational SQL workloads; Firebird targets embedded and service deployments while MySQL targets broad server ecosystems.", evidence_ids: ["ev-002"]}
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Firebird embedded access is local file access; in server mode authenticate users, restrict the database directory, and back up security databases."
lock_in:
  level: low
  notes: "Standard SQL and open-source engine keep exit feasible; stored procedures in PSQL shape migration effort."
evidence:
  - {id: ev-001, claim: "Firebird GitHub repository publishes the Firebird engine under the Initial Developer's Public License (IDPL) 1.0.", source_url: https://github.com/FirebirdSQL/firebird, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Firebird documentation covers SQL, stored procedures, triggers, and embedded and server deployments.", source_url: https://firebirdsql.org/en/documentation/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim": "Official FirebirdSQL/firebird GitHub releases page lists \"v5.0.4 Latest\", confirming latest stable version 5.0.4.","source_url": "https://github.com/FirebirdSQL/firebird/releases","source_tier":"tier1_official_primary","version_scope":"5.0.4","observed_at": "2026-12-13"}
  - id: ev-004
    claim: "Official FirebirdSQL/firebird GitHub release Firebird 5.0.0 published 2024-01-11 confirms tracked major 5 released_at 2024-01-11 (majors 3-4 not asserted)."
    source_url: https://github.com/FirebirdSQL/firebird/releases/tag/v5.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/FirebirdSQL/firebird/releases/tag/v5.0.4). GitHub GET /repos/FirebirdSQL/firebird/releases/latest tag_name=v5.0.4 prerelease=false; tag stripped of leadi…'
    source_url: https://github.com/FirebirdSQL/firebird/releases/tag/v5.0.4
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Some Firebird modules are distributed under IPL-1.0 rather than IDPL-1.0; per-module terms were not verified in this record."
spec:
  data_model: "relational_sql"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["embedded", "self_hosted"]
---

# Firebird

## Overview
Firebird is an open-source relational database deployed embedded in applications or as a server on port 3050. It provides SQL with stored procedures and triggers in PSQL, generators, and a small database footprint suited to desktop and service software.

## When to use
- Desktop, offline, and embedded applications needing a full relational database with stored procedures in a single deployable engine.
- Legacy and service applications already using Firebird SQL, triggers, and native or Jaybird drivers.

## When to avoid
- You need PostgreSQL-class extensions, JSON operators, or cloud-native distributed replication beyond Firebird architecture.

## Installation and setup
```bash
docker run -d --name firebird -e FIREBIRD_ROOT_PASSWORD=dev-only-change-me -p 3050:3050 firebirdsql/firebird:latest
```

## Configuration and usage
```sql
CREATE TABLE customers (id BIGINT PRIMARY KEY, name VARCHAR(120) NOT NULL);
INSERT INTO customers VALUES (1, 'Ada');
SELECT id, name FROM customers WHERE id = 1;
```

## Limitations and trade-offs
- A compact embeddable engine with mature SQL reduces deployment friction, at the cost of a smaller modern extension and tooling ecosystem.
- PSQL stored-procedure dialect and Firebird-specific functions differ from standard SQL and PostgreSQL PL/pgSQL, so procedures need porting.

## Security and trust
- Firebird embedded access is local file access; in server mode authenticate users, restrict the database directory, and back up security databases.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Some Firebird modules are distributed under IPL-1.0 rather than IDPL-1.0; per-module terms were not verified in this record.
