---
schema_version: "2.0.0"
id: tech:gorm
record_revision: 2
kind: library
name: "GORM"
summary: "Object-relational mapper for Go providing CRUD, associations, migrations, and hooks over SQL databases with developer-friendly APIs."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["go", "orm", "sql", "open-source"]
maintainer:
  name: "GORM contributors"
  type: community
  url: "https://gorm.io"
external_ids:
  context7_id: "/go-gorm/gorm"
  github_repo: go-gorm/gorm
links:
  official_site: "https://gorm.io"
  documentation: "https://gorm.io/docs/"
  repository: "https://github.com/go-gorm/gorm"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "GORM is MIT-licensed open source."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.31.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: null
    - major: '1'
      status: current
      released_at: "2026-06-22"
fit:
  use_when:
    - {statement: "A Go service needs a productive ORM over PostgreSQL, MySQL, or SQLite with migrations and associations.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers convention-based models over handwritten SQL everywhere.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your queries are highly analytical or need exact SQL control that code-generated clients provide.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Magic conventions (naming, hooks, eager loading) hide generated SQL; N+1 and unexpected eager loads need query-logging discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "GORM commonly targets PostgreSQL through its dedicated driver in Go services.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: works_with, status: conditional, conditions: "GORM supports SQLite for embedded applications and local development data access.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GORM connects to MySQL through its official MySQL driver."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "GORM builds SQL from your models; use parameterized APIs and never interpolate user input into Raw or Expr strings."
lock_in:
  level: low
  notes: "MIT-licensed Go library; models remain ordinary structs, but GORM conventions permeate data-access code."
evidence:
  - {id: ev-001, claim: "GORM GitHub repository publishes the Go ORM under the MIT License.", source_url: "https://github.com/go-gorm/gorm", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official GORM documentation describes models, CRUD, associations, migrations, and database drivers.", source_url: "https://gorm.io/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official go-gorm/gorm release v1.31.2 confirms latest stable version 1.31.2 published 2026-06-25.", source_url: https://github.com/go-gorm/gorm/releases/tag/v1.31.2, source_tier: "tier1_official_primary", version_scope: "1.31.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official go-gorm/gorm releases publish the 1.x release history used for tracked majors."
    source_url: https://github.com/go-gorm/gorm/releases
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GORM documentation provides a MySQL driver and connection configuration for MySQL databases."
    source_url: https://gorm.io/docs/connecting_to_the_database.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Exact driver behavior differs per database and driver versions were not verified in this record."
spec:
  package_ecosystem: "Go"
  package_name: "gorm.io/gorm"
  install_command: "go get gorm.io/gorm"
  module_formats: ["library"]
  typescript_types: "none"
---

# GORM

## Overview
GORM is the most widely used ORM for Go, mapping structs to tables with CRUD, associations, hooks, transactions, and AutoMigrate schema sync. Separate drivers connect it to PostgreSQL, MySQL, SQLite, and SQL Server.

## When to use
- A Go service needs a productive ORM over PostgreSQL, MySQL, or SQLite with migrations and associations.
- Your team prefers convention-based models over handwritten SQL everywhere.

## When to avoid
- Your queries are highly analytical or need exact SQL control that code-generated clients provide.

## Installation and setup
```bash
go get gorm.io/gorm
# Add a database driver, for example for SQLite local development:
go get gorm.io/driver/sqlite
```

## Configuration and usage
```go
type User struct { ID uint; Email string }

db, _ := gorm.Open(sqlite.Open("app.db"), &gorm.Config{})
db.AutoMigrate(&User{})
db.Create(&User{Email: "ada@example.com"})
```

## Limitations and trade-offs
- Magic conventions (naming, hooks, eager loading) hide generated SQL; N+1 and unexpected eager loads need query-logging discipline.
- Soft deletes, hooks, and callbacks run application logic during persistence; audit callbacks for hidden side effects.

## Security and trust
- GORM builds SQL from your models; use parameterized APIs and never interpolate user input into Raw or Expr strings.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- `latest_stable` is pinned to 1.31.2 from the official go-gorm/gorm release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact driver behavior differs per database and driver versions were not verified in this record.
