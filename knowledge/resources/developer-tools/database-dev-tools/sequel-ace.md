---
schema_version: "2.0.0"
id: "tech:sequel-ace"
record_revision: 2
kind: "developer_tool"
name: "Sequel Ace"
aliases: ["Sequel Ace MySQL client"]
summary: "Fast native macOS database management application for MySQL and MariaDB successors to Sequel Pro, with query editing, schema browsing, and data tools."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["sql", "mysql", "desktop", "local-first", "open-source"]
maintainer:
  name: "Moballo, LLC"
  type: "company"
  url: "https://sequel-ace.com/"
external_ids:
  github_repo: "Sequel-Ace/Sequel-Ace"
links:
  official_site: "https://sequel-ace.com/"
  documentation: "https://github.com/Sequel-Ace/Sequel-Ace/blob/HEAD/readme.md"
  repository: "https://github.com/Sequel-Ace/Sequel-Ace"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software distributed via GitHub releases and the Mac App Store."
  status: "verified"
platforms: ["macos"]
languages: ["Swift", "Objective-C"]
software_status:
  state: "active"
  note: "Maintained successor to Sequel Pro for macOS, focused on MySQL and MariaDB administration and everyday query work."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.1.0"
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2020-06-15"
fit:
  use_when:
    - {statement: "You administer MySQL or MariaDB from a Mac and want a fast native GUI for queries, schema browsing, and data editing.", evidence_ids: ["ev-002"]}
    - {statement: "You are migrating from Sequel Pro and want its familiar workflow maintained on modern macOS versions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need PostgreSQL, SQLite, or multi-engine support in one client; DBeaver or TablePlus cover those better.", evidence_ids: ["ev-002"]}
    - {statement: "You work on Windows or Linux desktops; Sequel Ace is a macOS application.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polished native MySQL/MariaDB administration on macOS, traded against a single-OS, MySQL-family-only scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mysql", relation: "works_with", conditions: "Sequel Ace connects to MySQL and MariaDB servers to browse schemas, edit data, and run queries.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mariadb", relation: "works_with", conditions: "Sequel Ace connects to MariaDB servers to browse schemas, edit data, and run queries.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:heidisql", relation: "alternative_to", conditions: "Both are focused SQL GUIs with strong MySQL support; Sequel Ace is native macOS, HeidiSQL is Windows-first.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Sequel Ace stores connection settings (and optionally passwords) on your Mac and runs SQL with your database credentials; use least-privilege accounts for production servers."
evidence:
  - {id: "ev-001", claim: "The official Sequel-Ace/Sequel-Ace repository publishes Sequel Ace under MIT licence terms in its LICENSE file.", source_url: "https://github.com/Sequel-Ace/Sequel-Ace", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sequel Ace site documents it as a MySQL and MariaDB database management application for macOS.", source_url: "https://sequel-ace.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 6.1.0 confirmed via Official Sequel Ace GitHub releases: '6.1.0 (20117) Latest'. Bonus find beyond the first-50 ranked workable set. (accessed 2026-12-12).", "source_url": "https://github.com/Sequel-Ace/Sequel-Ace/releases", "source_tier": "tier1_official_primary", "version_scope": "6.1.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Sequel-Ace/Sequel-Ace releases page publishes the Sequel Ace release history used for tracked majors."
    source_url: "https://github.com/Sequel-Ace/Sequel-Ace/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check sequel-ace.com before citing one."
  - "The Homebrew cask is community maintained rather than official; prefer GitHub releases or the Mac App Store build."
spec:
  interface: "gui"
  install_methods: ["installer", "app_store"]
  primary_workflows: ["mysql_administration", "mariadb_query_editing", "schema_browsing_and_data_editing", "database_import_export"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Sequel Ace

## Overview
Sequel Ace is a fast, native macOS database management application for MySQL and MariaDB, and the maintained successor to the long-running Sequel Pro. Its window combines a connection sidebar, schema browser, tabbed SQL query editor, inline content editing, and import/export tooling. It is MIT-licensed open-source software distributed through GitHub releases and the Mac App Store, prized for being a polished single-purpose Mac client rather than a cross-platform multi-engine suite.

## When to use
- You administer MySQL or MariaDB from a Mac and want a fast native GUI for queries, schema browsing, and data editing.
- You are migrating from Sequel Pro and want its familiar workflow maintained on modern macOS versions.

## When to avoid
- You need PostgreSQL, SQLite, or multi-engine support in one client; DBeaver or TablePlus cover those better.
- You work on Windows or Linux desktops; Sequel Ace is a macOS application.

## Installation and setup
Install Sequel Ace from GitHub releases or the Mac App Store:
```bash
# macOS: download the release build from sequel-ace.com (or the App Store listing), then:
open -a "Sequel Ace" && echo launched
```

## Configuration and usage
Connections are saved per user in the app; production connections should use least-privilege accounts, verified from a shell client first:
```bash
mysql -h localhost -u readonly -e "SELECT 1" 2>/dev/null || echo "# then add the matching connection in Sequel Ace"
```

## Limitations and trade-offs
- macOS-only and MySQL-family-only: no Windows/Linux builds and no PostgreSQL/SQLite multi-engine story.
- GUI-first workflow: bulk automation and CI database work belong in scripts, not saved connections.
- Native polish depends on rapid macOS release compatibility maintained by a small project team.

## Security and trust
- Saved connections may include stored passwords; protect your Mac user account and prefer SSH-tunneled, low-privilege accounts.
- The query editor runs arbitrary SQL with your rights; confirm host and database before executing writes in production.

## Version notes
- Exact latest stable release was not pinned for this record; check sequel-ace.com downloads for the current release.
- Sequel Ace is MIT-licensed; note the community Homebrew cask is unofficial, so prefer official builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sequel Ace repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Sequel Ace site | sequel-ace.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check sequel-ace.com before citing one. The Homebrew cask is community maintained rather than official; prefer GitHub releases or the Mac App Store build.
