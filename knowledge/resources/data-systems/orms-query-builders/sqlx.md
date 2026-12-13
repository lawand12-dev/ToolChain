---
schema_version: "2.0.0"
id: tech:sqlx
record_revision: 1
kind: library
name: "SQLx"
aliases: []
summary: "Rust SQL toolkit providing compile-time checked queries, async connections, and typed rows for PostgreSQL, MySQL, and SQLite."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "rust", "sql", "postgresql", "mysql", "sqlite", "open-source", "typed"]
maintainer:
  name: "SQLx contributors"
  type: community
  url: "https://github.com/launchbadge/sqlx"
external_ids:
  context7_id: "/launchbadge/sqlx"
  github_repo: launchbadge/sqlx
links:
  official_site: null
  documentation: "https://docs.rs/sqlx/latest/sqlx/"
  repository: "https://github.com/launchbadge/sqlx"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "SQLx is dual-licensed under Apache-2.0 and MIT; this record records the Apache-2.0 SPDX identifier."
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
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.9.1
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-12-28"
fit:
  use_when:
    - {statement: "Rust services need SQL checked against a live database at compile time with typed result rows.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want async connection pools and transactions without an ORM abstraction over query shapes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a full ORM with entity mappings instead of explicit SQL, or you cannot provide a database during compilation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Compile-time checking catches SQL errors early, at the cost of a DATABASE_URL build dependency and macro setup.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "SQLx queries PostgreSQL through its PostgreSQL driver with compile-time checked macros.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "SQLx queries MySQL through its MySQL driver with the same checked-query macros.", evidence_ids: ["ev-002"]}
  - {target_id: tech:diesel, relation: alternative_to, status: conditional, conditions: "Both provide type-safe Rust SQL access; SQLx checks raw SQL at compile time while Diesel builds queries with its DSL.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "SQLx runs in-process with database credentials; keep DATABASE_URL in environment variables and always bind parameters."
lock_in:
  level: low
  notes: "Dual-licensed Rust library using standard SQL; queries remain portable across drivers."
evidence:
  - {id: ev-001, claim: "SQLx GitHub repository publishes SQLx under Apache-2.0 and MIT license files.", source_url: "https://github.com/launchbadge/sqlx", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SQLx documentation covers compile-time checked queries, pools, transactions, and database drivers.", source_url: "https://docs.rs/sqlx/latest/sqlx/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:sqlx: versions.latest_stable (source: https://crates.io/api/v1/crates/sqlx).'
    source_url: https://crates.io/api/v1/crates/sqlx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sqlx: versions.tracked_majors (source: https://crates.io/api/v1/crates/sqlx/versions).'
    source_url: https://crates.io/api/v1/crates/sqlx/versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "SQLx offline-mode datasets and driver feature parity were not verified in this record."
spec:
  package_ecosystem: "crates.io"
  package_name: "sqlx"
  install_command: "cargo add sqlx"
  module_formats: ["rust_crate"]
---

# SQLx

## Overview
SQLx is an async Rust SQL toolkit. Its macros connect to a database at compile time, verify queries against the real schema, and generate typed decoding code, while runtime APIs provide connection pooling and transactions.

## When to use
- Rust services need SQL checked against a live database at compile time with typed result rows.
- Teams want async connection pools and transactions without an ORM abstraction over query shapes.

## When to avoid
- You prefer a full ORM with entity mappings instead of explicit SQL, or you cannot provide a database during compilation.

## Installation and setup
```bash
cargo add sqlx --features runtime-tokio,postgres
```

## Configuration and usage
```rust
let pool = sqlx::postgres::PgPoolOptions::new().connect("postgres://localhost/app").await?;
let row = sqlx::query!("SELECT name FROM users WHERE id = $1", 1).fetch_one(&pool).await?;
println!("{}", row.name);
```

## Limitations and trade-offs
- Compile-time checking catches SQL errors early, at the cost of a DATABASE_URL build dependency and macro setup.
- Checked macros need a reachable database or saved offline metadata at build time; discovered schema changes break builds intentionally.

## Security and trust
- SQLx runs in-process with database credentials; keep DATABASE_URL in environment variables and always bind parameters.
- Never interpolate untrusted values into SQL; build queries with bound parameters and least-privilege database users.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. SQLx offline-mode datasets and driver feature parity were not verified in this record.
