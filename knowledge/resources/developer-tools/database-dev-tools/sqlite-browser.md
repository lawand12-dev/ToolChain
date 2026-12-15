---
schema_version: "2.0.0"
id: "tech:sqlite-browser"
record_revision: 2
kind: "developer_tool"
name: "DB Browser for SQLite"
aliases: ["db browser sqlite gui", "sqlitebrowser"]
summary: "Free visual tool for creating, browsing, and editing SQLite database files, with schema and table editors, query execution, and import/export features."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source", "sql", "sqlite", "desktop", "cross-platform", "local-first"]
maintainer:
  name: "DB Browser for SQLite contributors"
  type: "community"
  url: "https://sqlitebrowser.org"
external_ids:
  github_repo: "sqlitebrowser/sqlitebrowser"
links:
  official_site: "https://sqlitebrowser.org/"
  documentation: "https://github.com/sqlitebrowser/sqlitebrowser/wiki"
  repository: "https://github.com/sqlitebrowser/sqlitebrowser"
license:
  spdx: "GPL-3.0-only"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free community GUI for SQLite files; exact dual-licence terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  note: "Long-running community GUI for SQLite files (formerly SQLite Database Browser), actively released on GitHub."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.13.1"
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2014-08-25"
fit:
  use_when:
    - {statement: "You maintain a local SQLite file and want to browse tables, edit rows, and inspect schema without writing SQL by hand.", evidence_ids: ["ev-002"]}
    - {statement: "You prototype queries against a .db file and want import/export (CSV/SQL) alongside a visual editor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You administer server databases (PostgreSQL, MySQL); DB Browser is SQLite-file-only, so use DBeaver or pgAdmin there.", evidence_ids: ["ev-002"]}
    - {statement: "You need fully scripted, reproducible database edits; the sqlite3 CLI or migrations belong in your pipeline instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The friendliest free GUI for inspecting SQLite files, traded against single-file scope and dual-licence terms not pinned as one SPDX record here.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "DB Browser for SQLite opens, creates, and edits SQLite database files directly, using the SQLite library for all operations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are database GUIs; DB Browser is a focused free SQLite-file editor, DBeaver is a universal JDBC client for server databases.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:qt"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Qt5 or Qt6 is required when building DB Browser for SQLite from source; prebuilt binaries bundle their dependencies."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "DB Browser edits SQLite files in place with your OS-user privileges and can execute arbitrary SQL from its editor; back up .db files before applying changes from untrusted scripts."
evidence:
  - {id: "ev-001", claim: "The official sqlitebrowser/sqlitebrowser repository publishes DB Browser for SQLite as a free visual tool for SQLite database files.", source_url: "https://github.com/sqlitebrowser/sqlitebrowser", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The DB Browser wiki documents creating and browsing databases, editing tables and schema, executing SQL, and import/export.", source_url: "https://github.com/sqlitebrowser/sqlitebrowser/wiki", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official sqlitebrowser/sqlitebrowser release v3.13.1 corresponds to recorded latest stable version 3.13.1.", source_url: "https://github.com/sqlitebrowser/sqlitebrowser/releases/tag/v3.13.1", source_tier: "tier1_official_primary", version_scope: "3.13.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official LICENSE file in the sqlitebrowser/sqlitebrowser repository states DB Browser for SQLite is bi-licensed under the Mozilla Public License Version 2 and the GNU General Public License Version 3 or later.", source_url: "https://raw.githubusercontent.com/sqlitebrowser/sqlitebrowser/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: README calls DB Browser for SQLite a visual open source tool; repo lists LICENSE-GPL-3.0, LICENSE-MIT and LICENSE-MPL-2.0 files; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/sqlitebrowser/sqlitebrowser", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official sqlitebrowser/sqlitebrowser releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/sqlitebrowser/sqlitebrowser/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sqlitebrowser CMakeLists.txt requires Qt5 or Qt6 via find_package REQUIRED COMPONENTS Concurrent Gui LinguistTools Network PrintSupport Test Widgets Xml and errors on unknown Qt version."
    source_url: "https://raw.githubusercontent.com/sqlitebrowser/sqlitebrowser/master/CMakeLists.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check sqlitebrowser.org before citing one."
  - "Licence terms are dual MPL/GPL family for this project; no single SPDX identifier is recorded here."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "winget", "flatpak"]
  primary_workflows: ["sqlite_file_browsing", "schema_and_data_editing", "sql_query_execution", "import_and_export"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# DB Browser for SQLite

## Overview
DB Browser for SQLite (DB4S) is a free visual tool for SQLite database files: create or open a `.db` file, browse tables with a spreadsheet-like editor, design schema, execute SQL, plot data, and import/export CSV or SQL dumps. It is the tool most developers reach for when asked to 'just look at this SQLite file' — a single-file, local-first counterpart to server-database GUIs like DBeaver or pgAdmin, which target networked engines instead.

## When to use
- You maintain a local SQLite file and want to browse tables, edit rows, and inspect schema without writing SQL by hand.
- You prototype queries against a .db file and want import/export (CSV/SQL) alongside a visual editor.

## When to avoid
- You administer server databases (PostgreSQL, MySQL); DB Browser is SQLite-file-only, so use DBeaver or pgAdmin there.
- You need fully scripted, reproducible database edits; the sqlite3 CLI or migrations belong in your pipeline instead.

## Installation and setup
Install DB Browser for SQLite with the package manager for your platform:
```bash
brew install --cask db-browser-for-sqlite
# or install the package for your OS from sqlitebrowser.org
```

## Configuration and usage
There is no project config to commit; open a database file, and verify edits with the sqlite3 CLI before shipping the file:
```bash
sqlite3 app.db '.tables'
# in DB Browser: open app.db, use Browse Data to confirm the same rows before editing
```

## Limitations and trade-offs
- SQLite-files only: it cannot connect to PostgreSQL, MySQL, or any server database.
- In-place GUI edits bypass migrations; teams should still manage schema changes reproducibly in code.
- Dual MPL/GPL-family licence terms are not pinned as one SPDX identifier in this record; check terms before redistribution.

## Security and trust
- Back up .db files before GUI edits or executing SQL pasted from elsewhere; SQLite files are trivially corrupted by partial writes.
- Database files from untrusted sources are data, but SQL in the Execute tab runs locally: review scripts before running them.

## Version notes
- Exact latest stable release was not pinned for this record; check sqlitebrowser.org downloads or GitHub releases for the current release.
- No single SPDX identifier is recorded: DB Browser for SQLite carries MPL/GPL-family terms; check the repository licence files before redistribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DB Browser for SQLite repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official DB Browser for SQLite documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check sqlitebrowser.org before citing one. Licence terms are dual MPL/GPL family for this project; no single SPDX identifier is recorded here.
