---
schema_version: "2.0.0"
id: tech:sqlc
record_revision: 2
kind: library
name: "sqlc"
summary: "CLI that compiles SQL queries and schemas into type-safe application code for Go, Kotlin, Python, and TypeScript targets."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["sql", "go", "cli-first", "open-source", "typed"]
maintainer:
  name: "sqlc contributors"
  type: community
  url: "https://sqlc.dev"
external_ids:
  github_repo: sqlc-dev/sqlc
links:
  official_site: "https://sqlc.dev"
  documentation: "https://docs.sqlc.dev"
  repository: "https://github.com/sqlc-dev/sqlc"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "sqlc is MIT-licensed open source and runs locally during development and CI."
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
  latest_stable: "1.31.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: null
    - major: '1'
      status: current
      released_at: "2026-04-22"
fit:
  use_when:
    - {statement: "Your team wants SQL-first data access with compile-generated, type-checked query functions.", evidence_ids: ["ev-002"]}
    - {statement: "Schema and query changes should surface as code-generation diffs in review and CI.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your queries are highly dynamic at runtime and cannot be enumerated in SQL files ahead of time.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Every query must be authored in advance; dynamic filtering needs handwritten SQL escape hatches.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "sqlc generates code from PostgreSQL schemas and queries.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: works_with, status: conditional, conditions: "sqlc supports SQLite schemas and queries for embedded applications.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "sqlc generates typed Go code from MySQL schemas and queries using its MySQL engine."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "sqlc runs locally on your SQL files; review generated code like any dependency and pin the tool version."
lock_in:
  level: low
  notes: "Generated code is ordinary application source; dropping the tool leaves the code behind."
evidence:
  - {id: ev-001, claim: "sqlc GitHub repository publishes the SQL code generator under the MIT License.", source_url: "https://github.com/sqlc-dev/sqlc", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official sqlc documentation describes generating type-safe code from SQL queries and schemas.", source_url: "https://docs.sqlc.dev", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official sqlc-dev/sqlc release v1.31.1 confirms latest stable version 1.31.1 published 2026-04-22.", source_url: https://github.com/sqlc-dev/sqlc/releases/tag/v1.31.1, source_tier: "tier1_official_primary", version_scope: "1.31.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sqlc-dev/sqlc releases publish the 1.x release history used for tracked majors."
    source_url: https://github.com/sqlc-dev/sqlc/releases
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sqlc documentation lists MySQL, PostgreSQL, and SQLite code generation support, with MySQL stable for the Go plugin."
    source_url: https://docs.sqlc.dev/en/stable/reference/language-support.html
    source_tier: "tier1_official_primary"
    version_scope: "1.31.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact generated-code behavior for each sqlc version and dialect was not verified in this record."
spec:
  package_ecosystem: "Go"
  package_name: "github.com/sqlc-dev/sqlc"
  install_command: "go install github.com/sqlc-dev/sqlc/cmd/sqlc@latest"
  module_formats: ["binary"]
  typescript_types: "none"
---

# sqlc

## Overview
sqlc generates type-safe application code from SQL queries and database schemas instead of runtime query building. You write SQL, run sqlc generate, and call generated functions from your application.

## When to use
- Your team wants SQL-first data access with compile-generated, type-checked query functions.
- Schema and query changes should surface as code-generation diffs in review and CI.

## When to avoid
- Your queries are highly dynamic at runtime and cannot be enumerated in SQL files ahead of time.

## Installation and setup
```bash
go install github.com/sqlc-dev/sqlc/cmd/sqlc@latest
sqlc generate
```

## Configuration and usage
```sql
-- name: GetUser :one
SELECT id, email FROM users WHERE id = $1;
```

## Limitations and trade-offs
- Every query must be authored in advance; dynamic filtering needs handwritten SQL escape hatches.
- Generated code shape depends on sqlc version and configuration; pin versions in CI.

## Security and trust
- sqlc runs locally on your SQL files; review generated code like any dependency and pin the tool version.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- `latest_stable` is pinned to 1.31.1 from the official sqlc-dev/sqlc release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact generated-code behavior for each sqlc version and dialect was not verified in this record.
