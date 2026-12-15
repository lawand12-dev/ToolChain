---
schema_version: "2.0.0"
id: "tech:sqlectron"
record_revision: 2
kind: "developer_tool"
name: "Sqlectron"
aliases: ["Sqlectron GUI"]
summary: "Cross-platform Electron SQL client for PostgreSQL, MySQL, SQLite, and other databases, offering query editing and schema browsing in one desktop app."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source", "desktop", "sql", "cross-platform", "local-first"]
maintainer:
  name: "Sqlectron contributors"
  type: "community"
  url: "https://sqlectron.github.io/"
external_ids:
  github_repo: "sqlectron/sqlectron-gui"
links:
  official_site: "https://sqlectron.github.io/"
  documentation: "https://github.com/sqlectron/sqlectron/blob/HEAD/README.md"
  repository: "https://github.com/sqlectron/sqlectron-gui"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Electron-based multi-engine SQL GUI from the Sqlectron project, pairing the sqlectron-core connectors with a desktop interface."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.39.0"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2015-11-10"
    - major: '1'
      status: current
      released_at: "2015-12-02"
fit:
  use_when:
    - {statement: "You query several database engines from one free desktop client on Linux, macOS, or Windows.", evidence_ids: ["ev-002"]}
    - {statement: "You want an open-source alternative to heavier multi-engine tools for everyday SQL editing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You administer only MySQL/MariaDB from a Mac and want native polish; Sequel Ace is purpose-built for that.", evidence_ids: ["ev-002"]}
    - {statement: "You need enterprise modelling, profiling, and vendor support features; DBeaver or DbVisualizer go deeper.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Free multi-engine SQL editing in one Electron app, traded against Electron weight and a smaller feature surface than enterprise clients.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:sequel-ace", relation: "alternative_to", conditions: "Both are GUI SQL clients; Sequel Ace is native macOS and MySQL-family focused, Sqlectron is cross-platform and multi-engine.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are multi-engine desktop SQL clients; DBeaver is the broader enterprise-grade suite, Sqlectron is the lighter open-source Electron client.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "Sqlectron connects to SQLite databases such as local application databases for querying.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Sqlectron stores connection settings (and optionally credentials) locally and runs SQL with your rights; use least-privilege accounts for production databases."
evidence:
  - {id: "ev-001", claim: "The official sqlectron/sqlectron-gui repository describes Sqlectron GUI as an Electron SQL client published under MIT licence terms.", source_url: "https://github.com/sqlectron/sqlectron-gui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Sqlectron site documents a cross-platform SQL client for multiple database engines.", source_url: "https://sqlectron.github.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official sqlectron/sqlectron release v1.39.0 confirms latest stable version 1.39.0.","source_url":"https://github.com/sqlectron/sqlectron/releases/tag/v1.39.0","source_tier":"tier1_official_primary","version_scope":"1.39.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official sqlectron/sqlectron releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/sqlectron/sqlectron/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Connector support varies by database engine version; test your target engine and auth method before standardising."
spec:
  interface: "gui"
  install_methods: ["installer", "package_manager"]
  primary_workflows: ["sql_query_editing", "schema_browsing", "multi_engine_sql_access", "database_import_export"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Sqlectron

## Overview
Sqlectron GUI is an open-source, cross-platform SQL client built with Electron. It connects to PostgreSQL, MySQL, SQLite, and other engines through the Sqlectron core connectors, providing a query editor, schema browsing, and data viewing in a single desktop application for Linux, macOS, and Windows. It offers a lighter open-source alternative to heavier multi-engine suites for everyday database work.

## When to use
- You query several database engines from one free desktop client on Linux, macOS, or Windows.
- You want an open-source alternative to heavier multi-engine tools for everyday SQL editing.

## When to avoid
- You administer only MySQL/MariaDB from a Mac and want native polish; Sequel Ace is purpose-built for that.
- You need enterprise modelling, profiling, and vendor support features; DBeaver or DbVisualizer go deeper.

## Installation and setup
Download Sqlectron GUI for your OS from the official site or GitHub releases:
```bash
# Linux/macOS/Windows: install the Sqlectron GUI build, then launch it
```

## Configuration and usage
Connections are saved in the app; verify them with a read-only query before granting write access:
```bash
psql "host=localhost user=readonly dbname=app" -c "SELECT 1" 2>/dev/null || echo "add the matching connection in Sqlectron"
```

## Limitations and trade-offs
- Electron footprint and performance trail native clients like Sequel Ace on their home platform.
- Feature depth (modelling, profiling, enterprise integrations) trails DBeaver-class suites.
- Connection credentials live on the local machine; shared workstations need care.

## Security and trust
- Saved connections may include passwords; prefer SSH tunnels and least-privilege database accounts.
- Confirm host and database before executing write SQL against production.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- Sqlectron GUI is MIT-licensed; check GitHub releases for the current build.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official sqlectron/sqlectron-gui repository describes Sqlectron GUI as an Electron SQL | github.com | 2026-12-11 |
| `ev-002` | The official Sqlectron site documents a cross-platform SQL client for multiple database en | sqlectron.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Connector support varies by database engine version; test your target engine and auth method before standardising.
