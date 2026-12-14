---
schema_version: "2.0.0"
id: "tech:heidisql"
record_revision: 1
kind: "developer_tool"
name: "HeidiSQL"
aliases: ["HeidiSQL DB client"]
summary: "Free database manager for MySQL, MariaDB, PostgreSQL, and SQLite with a Windows-first GUI for queries, schema browsing, data editing, and user administration."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["sql", "mysql", "postgresql", "sqlite", "desktop", "local-first"]
maintainer:
  name: "HeidiSQL contributors"
  type: "community"
  url: "https://www.heidisql.com/"
external_ids:
  github_repo: "HeidiSQL/HeidiSQL"
links:
  official_site: "https://www.heidisql.com/"
  documentation: null
  repository: "https://github.com/HeidiSQL/HeidiSQL"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only-licensed open-source software."
  status: "verified"
platforms: ["windows", "linux"]
languages: ["Pascal"]
software_status:
  state: "active"
  note: "Long-running free SQL client, Windows-native (Linux via community/Wine routes) with strong MySQL/MariaDB administration features."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "12.23"
  tracked_majors:
    - major: '9'
      status: eol
      released_at: '2017-11-02'
    - major: '10'
      status: eol
      released_at: '2019-01-23'
      snapshot_path: "knowledge/versions/tech-heidisql/10.md"
      migration_url: "https://api.github.com/repos/HeidiSQL/HeidiSQL/releases?per_page=100&page=1"
    - major: '11'
      status: unknown
      released_at: '2020-03-17'
    - major: '12'
      status: current
      released_at: '2022-04-12'
fit:
  use_when:
    - {statement: "You administer MySQL/MariaDB day-to-day — users, tables, data import/export — and want a fast free GUI.", evidence_ids: ["ev-002"]}
    - {statement: "You need quick query/edit sessions against MySQL, PostgreSQL, or SQLite from a Windows desktop.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You work primarily on macOS or need a polished multi-engine team tool; DBeaver/TablePlus fit those better.", evidence_ids: ["ev-002"]}
    - {statement: "You need fully scripted/CI database work; HeidiSQL is an interactive GUI, with only limited command-line conveniences.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A capable free MySQL-first administration GUI, traded against a Windows-centric platform story and fewer modern multi-engine/multi-OS refinements than DBeaver.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mysql", relation: "works_with", conditions: "HeidiSQL connects to MySQL and MariaDB servers to browse schemas, edit data, and administer users and tables.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are GUI database clients; HeidiSQL is a free MySQL-first desktop app, DBeaver is a cross-platform multi-engine JDBC/ODBC client.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "HeidiSQL stores saved sessions/connections on your machine and runs SQL with your DB credentials; use least-privilege accounts for production and guard saved connection settings."
evidence:
  - {id: "ev-001", claim: "The official HeidiSQL/HeidiSQL repository publishes HeidiSQL under the GNU General Public License v2 terms.", source_url: "https://github.com/HeidiSQL/HeidiSQL", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official HeidiSQL site documents HeidiSQL's official product/documentation surface.", source_url: "https://www.heidisql.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms HeidiSQL/HeidiSQL latest stable version 12.23 (accessed 2026-12-12).","source_url":"https://github.com/HeidiSQL/HeidiSQL/releases/tag/v12.23","source_tier":"tier2_registry_advisory","version_scope":"12.23","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:heidisql: versions.tracked_majors (source: https://github.com/HeidiSQL/HeidiSQL/releases).'
    source_url: https://github.com/HeidiSQL/HeidiSQL/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/HeidiSQL/HeidiSQL/releases?per_page=100&page=1). github releases HeidiSQL/HeidiSQL: major 9 last tag 9.5 published 2017-12-19; major 10 first t…'
    source_url: https://api.github.com/repos/HeidiSQL/HeidiSQL/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check heidisql.com before citing one."
  - "Native support is Windows-first; verify your Linux route (community build/Wine) before standardising on it."
spec:
  interface: "gui"
  install_methods: ["installer", "winget"]
  primary_workflows: ["mysql_administration", "sql_query_editing", "schema_browsing_and_data_editing", "database_import_export"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# HeidiSQL

## Overview
HeidiSQL is a free, open-source database administration GUI best known for MySQL and MariaDB, with support for PostgreSQL and SQLite. Its session window combines a schema tree, tabbed SQL editor, inline data editing, and user/privilege administration, plus import/export tooling for moving data between servers or files. It is Windows-native (Linux use runs through community builds/Wine), long-lived, and prized for fast everyday administration rather than enterprise modelling features.

## When to use
- You administer MySQL/MariaDB day-to-day — users, tables, data import/export — and want a fast free GUI.
- You need quick query/edit sessions against MySQL, PostgreSQL, or SQLite from a Windows desktop.

## When to avoid
- You work primarily on macOS or need a polished multi-engine team tool; DBeaver/TablePlus fit those better.
- You need fully scripted/CI database work; HeidiSQL is an interactive GUI, with only limited command-line conveniences.

## Installation and setup
Install HeidiSQL with the package manager for your platform:
```bash
# Windows: installer from heidisql.com, or winget:
winget install HeidiSQL.HeidiSQL
```

## Configuration and usage
Sessions and preferences are per-user app state; production connections should use least-privilege accounts, verified from a shell client first:
```bash
mysql -h localhost -u readonly -e "SELECT 1" 2>/dev/null || echo "# then add the matching session in HeidiSQL"
```

## Limitations and trade-offs
- Windows-first platform story: macOS has no native HeidiSQL, and Linux routes are community/Wine-based.
- MySQL-first depth means PostgreSQL/SQLite experiences are secondary to DBeaver-class clients.
- Interactive GUI only: bulk automation belongs in scripts/pipelines, not saved sessions.

## Security and trust
- Saved sessions may embed credentials; protect the Windows user profile and prefer SSH-tunneled, low-privilege accounts.
- The query editor runs arbitrary SQL with your rights — confirm host/database before executing writes in production.

## Version notes
- Exact latest stable release was not pinned for this record; check heidisql.com downloads for the current release.
- HeidiSQL is GPL-2.0-only licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | HeidiSQL repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official HeidiSQL site | heidisql.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check heidisql.com before citing one. Native support is Windows-first; verify your Linux route (community build/Wine) before standardising on it.
