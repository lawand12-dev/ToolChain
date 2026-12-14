---
schema_version: "2.0.0"
id: tech:diesel
record_revision: 1
kind: library
name: "Diesel"
aliases: []
summary: "Type-safe Rust ORM and query builder providing schema-defined tables, DSL queries, migrations, and connection pooling."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "rust", "sql", "postgresql", "open-source", "typed", "sqlite"]
maintainer:
  name: "Diesel contributors"
  type: community
  url: "https://diesel.rs"
external_ids:
  context7_id: "/diesel-rs/diesel"
  github_repo: diesel-rs/diesel
links:
  official_site: "https://diesel.rs/"
  documentation: "https://diesel.rs/guides/getting-started/"
  repository: "https://github.com/diesel-rs/diesel"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Diesel is dual-licensed under Apache-2.0 and MIT; this record records the Apache-2.0 SPDX identifier."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "SQL"]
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
  latest_stable: "2.4.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-11-29'
    - major: '1'
      status: unknown
      released_at: '2018-01-02'
    - major: '2'
      status: current
      released_at: '2022-08-29'
fit:
  use_when:
    - {statement: "Rust applications need a type-safe query DSL over schema-defined PostgreSQL, MySQL, or SQLite tables.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want Diesel migrations and compile-time checked expressions instead of raw SQL strings.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer writing raw SQL with compile-time verification (SQLx), or your stack is not Rust.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The DSL yields strong compile-time safety, at the cost of learning Diesel expressions and schema code generation.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Diesel queries PostgreSQL through its PostgreSQL backend with type-safe DSL expressions.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlx, relation: alternative_to, status: conditional, conditions: "Both provide type-safe Rust SQL access; Diesel uses a schema DSL while SQLx checks raw SQL against the database at compile time.", evidence_ids: ["ev-002"]}
  - {target_id: tech:hibernate, relation: alternative_to, status: conditional, conditions: "Both are ORMs with migrations and typed mappings; Diesel targets Rust while Hibernate targets Java JPA applications.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Diesel runs in-process with database credentials; keep connection URLs in environment variables and use Diesel bound parameters."
lock_in:
  level: medium
  notes: "Dual-licensed Rust library, but schema definitions and DSL idioms shape the codebase around Diesel."
evidence:
  - {id: ev-001, claim: "Diesel GitHub repository publishes Diesel under Apache-2.0 and MIT license files.", source_url: "https://github.com/diesel-rs/diesel", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Diesel guides cover schema files, queries, relations, transactions, and migrations.", source_url: "https://diesel.rs/guides/getting-started/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim": ", confirming latest stable version 2.4.1.","source_url": "https://github.com/diesel-rs/diesel/releases","source_tier":"tier1_official_primary","version_scope":"2.4.1","observed_at": "2026-12-13"}
  - id: ev-004
    claim: "Official diesel-rs/diesel GitHub release v2.0.0 published 2022-08-29 confirms tracked major 2 released_at 2022-08-29 (majors 0 and 1 not asserted)."
    source_url: https://github.com/diesel-rs/diesel/releases/tag/v2.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://crates.io/api/v1/crates/diesel/versions). crates.io versions: major 0 last published 2017-11-28; major 2 first published 2022-04-22; zero publishes since'
    source_url: https://crates.io/api/v1/crates/diesel/versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Diesel backend feature parity across PostgreSQL, MySQL, and SQLite was not verified in this record."
spec:
  package_ecosystem: "crates.io"
  package_name: "diesel"
  install_command: "cargo add diesel"
  module_formats: ["rust_crate"]
---

# Diesel

## Overview
Diesel is a safe, extensible ORM and query builder for Rust. Schema files generate typed table definitions, the DSL composes type-checked queries, and migrations plus connection pooling round out database access.

## When to use
- Rust applications need a type-safe query DSL over schema-defined PostgreSQL, MySQL, or SQLite tables.
- Teams want Diesel migrations and compile-time checked expressions instead of raw SQL strings.

## When to avoid
- You prefer writing raw SQL with compile-time verification (SQLx), or your stack is not Rust.

## Installation and setup
```bash
cargo add diesel --features postgres
```

## Configuration and usage
```rust
use diesel::prelude::*;
let mut conn = PgConnection::establish("postgres://localhost/app")?;
let names = users.filter(id.eq(1)).select(name).load::<String>(&mut conn)?;
println!("{:?}", names);
```

## Limitations and trade-offs
- The DSL yields strong compile-time safety, at the cost of learning Diesel expressions and schema code generation.
- DSL expressiveness lags raw SQL for exotic queries; complex reporting often needs Diesel's sql_query escape hatch.

## Security and trust
- Diesel runs in-process with database credentials; keep connection URLs in environment variables and use Diesel bound parameters.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Diesel backend feature parity across PostgreSQL, MySQL, and SQLite was not verified in this record.
