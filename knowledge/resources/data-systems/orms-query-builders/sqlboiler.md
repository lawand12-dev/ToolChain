---
schema_version: "2.0.0"
id: tech:sqlboiler
record_revision: 2
kind: library
name: "sqlboiler"
aliases: ["SQLBoiler"]
summary: "Go code generator producing type-safe CRUD models from a live database schema so queries stay explicit SQL under generated Go types."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["go", "sql", "orm", "open-source", "compiler"]
maintainer:
  name: "sqlboiler contributors"
  type: community
  url: "https://github.com/volatiletech/sqlboiler"
external_ids:
  github_repo: volatiletech/sqlboiler
links:
  official_site: null
  documentation: "https://github.com/volatiletech/sqlboiler/blob/master/README.md"
  repository: "https://github.com/volatiletech/sqlboiler"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "sqlboiler is MIT-licensed open source."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.19.5"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2026-01-01"
fit:
  use_when:
    - {statement: "A Go service wants compile-time checked database models generated from its real PostgreSQL or MySQL schema.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers explicit SQL queries with generated types over runtime reflection-based ORM magic.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no stable schema to generate from, or you want an ORM that owns migrations and associations at runtime.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Generated models must be regenerated on schema change and checked in; stale generation silently drifts from the database.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "sqlboiler commonly generates Go models by introspecting a live PostgreSQL database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "sqlboiler supports MySQL drivers when generating models from a live MySQL schema.", evidence_ids: ["ev-002"]}
  - target_id: "tech:sqlite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Generate Go models from a SQLite schema using the sqlite3 driver."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "Generation needs database credentials with schema read access; generated code still runs parameterized queries, so never interpolate user input into raw SQL."
lock_in:
  level: low
  notes: "MIT-licensed generator; generated Go models are ordinary code you keep, though regeneration workflow is sqlboiler-specific."
evidence:
  - {id: ev-001, claim: "sqlboiler GitHub repository publishes the Go code generator under the MIT License.", source_url: "https://github.com/volatiletech/sqlboiler", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official sqlboiler documentation describes schema-driven model generation for PostgreSQL, MySQL, and SQLite.", source_url: "https://github.com/volatiletech/sqlboiler/blob/master/README.md", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official aarondl/sqlboiler release v4.19.5 (repository renamed from volatiletech/sqlboiler) corresponds to recorded latest stable version 4.19.5.", source_url: "https://github.com/aarondl/sqlboiler/releases/tag/v4.19.5", source_tier: "tier1_official_primary", version_scope: "4.19.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official aarondl/sqlboiler releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/aarondl/sqlboiler/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sqlboiler README driver table lists the SQLite3 driver (sqlboiler-sqlite3) alongside PostgreSQL, MySQL, and MSSQL drivers."
    source_url: "https://raw.githubusercontent.com/aarondl/sqlboiler/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Supported driver versions and template customization points were not verified in this record."
spec:
  package_ecosystem: "Go"
  package_name: "github.com/volatiletech/sqlboiler/v4"
  install_command: "go install github.com/volatiletech/sqlboiler/v4@latest"
  module_formats: ["library"]
  typescript_types: "none"
---

# sqlboiler

## Overview
sqlboiler is a Go code generator that introspects a live database schema and emits type-safe models for CRUD operations. Queries remain largely explicit SQL, while generated structs and methods catch schema drift at compile time.

## When to use
- A Go service wants compile-time checked database models generated from its real PostgreSQL or MySQL schema.
- Your team prefers explicit SQL queries with generated types over runtime reflection-based ORM magic.

## When to avoid
- You have no stable schema to generate from, or you want an ORM that owns migrations and associations at runtime.

## Installation and setup
```bash
go install github.com/volatiletech/sqlboiler/v4@latest
sqlboiler --help
```

## Configuration and usage
```bash
sqlboiler psql --no-tests -o models -p models github.com/example/app/models
```

```go
orders, err := models.Orders(models.OrderWhere.Shipping.Eq("car")).All(ctx, db)
```

## Limitations and trade-offs
- Generated models must be regenerated on schema change and checked in; stale generation silently drifts from the database.
- Complex reporting queries still need handwritten SQL next to the generated CRUD layer.

## Security and trust
- Generation needs database credentials with schema read access; generated code still runs parameterized queries, so never interpolate user input into raw SQL.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Supported driver versions and template customization points were not verified in this record.
