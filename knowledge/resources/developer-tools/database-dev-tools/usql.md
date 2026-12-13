---
schema_version: "2.0.0"
id: "tech:usql"
record_revision: 1
kind: "developer_tool"
name: "usql"
aliases: ["universal SQL CLI"]
summary: "Universal command-line SQL client for PostgreSQL, MySQL, SQLite, SQL Server, Oracle, and many other databases through one psql-like interface."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["sql", "cli-first", "terminal", "open-source", "cross-platform", "go", "postgresql", "mysql", "sqlite"]
maintainer:
  name: "Kenneth Shaw (xo)"
  type: "individual"
  url: "https://github.com/xo"
external_ids:
  github_repo: "xo/usql"
links:
  official_site: null
  documentation: "https://github.com/xo/usql/blob/master/README.md"
  repository: "https://github.com/xo/usql"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively developed universal SQL CLI (Go) with a psql-style interactive shell across many database drivers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.21.6"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2017-03-06"
fit:
  use_when:
    - {statement: "You jump between PostgreSQL, MySQL, SQLite, and other engines and want one familiar psql-like shell instead of a separate client per database.", evidence_ids: ["ev-002"]}
    - {statement: "You need scriptable, non-interactive SQL queries against heterogeneous databases from terminals and CI jobs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a graphical schema browser, visual data editor, or ER modelling; usql is a terminal SQL client, not a GUI like DBeaver.", evidence_ids: ["ev-002"]}
    - {statement: "Your database needs a driver or feature usql does not ship in its default build; check the supported-driver list first.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "One CLI and one mental model across many engines, traded against driver-dependent behaviour and fewer GUI administration features than dedicated clients.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "usql connects to PostgreSQL via its pgx/postgres schemes and offers psql-compatible meta-commands and variables for interactive sessions.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "works_with", conditions: "usql connects to MySQL and MariaDB servers through the mysql scheme in the same command-line interface used for other engines.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both query many database engines; usql is a scriptable terminal CLI, DBeaver is a cross-platform graphical client with schema browsing and editing.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "usql runs SQL with the credentials you supply on the command line or in connection strings; prefer environment variables or ~/.pgpass-style files over secrets in shell history, and use least-privilege accounts on production databases."
evidence:
  - {id: "ev-001", claim: "The official xo/usql repository publishes usql under the MIT License (Copyright Kenneth Shaw).", source_url: "https://github.com/xo/usql", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official usql README describes usql as a universal command-line interface for PostgreSQL, MySQL, Oracle Database, SQLite3, Microsoft SQL Server, and many other databases.", source_url: "https://github.com/xo/usql/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms xo/usql latest stable version 0.21.6 (accessed 2026-12-12).","source_url":"https://github.com/xo/usql/releases/tag/v0.21.6","source_tier":"tier2_registry_advisory","version_scope":"0.21.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:usql: versions.tracked_majors (source: https://github.com/xo/usql/releases).'
    source_url: https://github.com/xo/usql/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the repository releases before citing one."
  - "Which database drivers are compiled into a given binary varies by build; verify support for your engine before standardising on usql."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release"]
  primary_workflows: ["universal_sql_querying", "interactive_sql_shell", "database_exploration", "scriptable_db_access"]
  config_files: []
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# usql

## Overview
usql is a universal command-line interface for SQL databases, modelled on psql. One binary speaks to PostgreSQL, MySQL and MariaDB, SQLite3, Microsoft
SQL Server, Oracle Database, DuckDB, and many other relational and
non-relational systems through URL-style connection strings. It offers an
interactive shell with meta-commands and variables alongside one-shot
non-interactive query execution, making it a single client for
heterogeneous database estates.

## When to use
- You jump between PostgreSQL, MySQL, SQLite, and other engines and want one familiar psql-like shell instead of a separate client per database.
- You need scriptable, non-interactive SQL queries against heterogeneous databases from terminals and CI jobs.

## When to avoid
- You need a graphical schema browser, visual data editor, or ER modelling; usql is a terminal SQL client, not a GUI like DBeaver.
- Your database needs a driver or feature usql does not ship in its default build; check the supported-driver list first.

## Installation and setup
Install usql with Go or download a release binary, then check the shell starts:
```bash
go install github.com/xo/usql@latest
usql --help | head -20
```

## Configuration and usage
Connect with a database URL per engine; the same shell and meta-commands
apply across PostgreSQL, MySQL, and SQLite connections:
```bash
usql "postgres://readonly@localhost:5432/appdb?sslmode=disable" -c "SELECT 1"
usql "sqlite3://./local.db" -c ".tables"
```

## Limitations and trade-offs
- No graphical schema browser or visual editor: exploration is SQL and meta-commands only.
- Driver coverage and behaviour differ per engine and per build; a stock binary may not include every database driver.
- Meta-command compatibility is psql-inspired rather than identical, so exotic psql scripts may need adjustment.

## Security and trust
- usql executes arbitrary SQL with the credentials in your connection string; use least-privilege accounts, especially on production databases.
- Keep passwords out of shell history and shared scripts; prefer environment variables or client password files.
- Database connections may leave the machine over the network; enforce TLS and confirm hosts before running writes.

## Version notes
- Exact latest stable release was not pinned for this record; check the releases of xo/usql.
- usql is MIT licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | usql repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official usql README on universal database support | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the repository releases before citing one. Which database drivers are compiled into a given binary varies by build; verify support for your engine before standardising on usql.
