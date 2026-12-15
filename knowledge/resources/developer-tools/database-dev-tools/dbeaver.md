---
schema_version: "2.0.0"
id: "tech:dbeaver"
record_revision: 2
kind: "developer_tool"
name: "DBeaver"
aliases: ["dbeaver community"]
summary: "Universal free database tool for SQL and NoSQL systems via JDBC/ODBC drivers, with a schema browser, SQL editor, data editor, ER diagrams, and transfer tools."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source", "sql", "desktop", "cross-platform", "editor", "local-first"]
maintainer:
  name: "DBeaver Corporation"
  type: "company"
  url: "https://dbeaver.com"
external_ids:
  github_repo: "dbeaver/dbeaver"
links:
  official_site: "https://dbeaver.io/"
  documentation: "https://github.com/dbeaver/dbeaver/wiki"
  repository: "https://github.com/dbeaver/dbeaver"
  changelog: "https://github.com/dbeaver/dbeaver/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Community Edition is Apache-2.0 free and open source; PRO/Enterprise editions add commercial features."
  status: "verified"
  tiers:
    - name: Lite
      price_usd_month: 12
      summary: 13/year; 2/month.
    - name: Enterprise
      price_usd_month: 26
      summary: 55/year; 6/month; all features of Lite plus development and DBA tools.
    - name: Ultimate
      price_usd_month: null
      summary: 10/year; all features of Enterprise plus Cloud Explorer and AWS/GCP/Azure support; no monthly subscription.
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  note: "Community Edition is the universal JDBC/ODBC client; commercial editions add drivers and enterprise features."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.3.0"
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2015-10-26'
    - major: '4'
      status: eol
      released_at: '2017-02-20'
      snapshot_path: "knowledge/versions/tech-dbeaver/4.md"
      migration_url: "https://api.github.com/repos/dbeaver/dbeaver/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2018-03-05'
      snapshot_path: "knowledge/versions/tech-dbeaver/5.md"
      migration_url: "https://api.github.com/repos/dbeaver/dbeaver/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2019-03-10'
      snapshot_path: "knowledge/versions/tech-dbeaver/6.md"
      migration_url: "https://api.github.com/repos/dbeaver/dbeaver/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2020-03-02'
      snapshot_path: "knowledge/versions/tech-dbeaver/7.md"
      migration_url: "https://api.github.com/repos/dbeaver/dbeaver/releases?per_page=100&page=1"
    - major: '21'
      status: eol
      released_at: '2021-02-28'
      snapshot_path: "knowledge/versions/tech-dbeaver/21.md"
      migration_url: "https://api.github.com/repos/dbeaver/dbeaver/releases?per_page=100&page=1"
    - major: '22'
      status: eol
      released_at: '2022-03-06'
      snapshot_path: "knowledge/versions/tech-dbeaver/22.md"
      migration_url: "https://api.github.com/repos/dbeaver/dbeaver/releases?per_page=100&page=1"
    - major: '23'
      status: unknown
      released_at: '2023-03-05'
    - major: '24'
      status: unknown
      released_at: '2024-03-09'
    - major: '25'
      status: unknown
      released_at: '2025-03-02'
    - major: '26'
      status: current
      released_at: '2026-03-01'
fit:
  use_when:
    - {statement: "You need one free GUI that connects to many relational and NoSQL databases through JDBC or ODBC drivers.", evidence_ids: ["ev-002"]}
    - {statement: "You browse schemas, edit data, draw ER diagrams, and run SQL editors across heterogeneous systems.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only administer PostgreSQL and want pgAdmin's native server dashboards and maintenance tools.", evidence_ids: ["ev-002"]}
    - {statement: "You need JetBrains-integrated DataGrip workflows inside IntelliJ-based IDEs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broadest free multi-database GUI coverage, traded against Java/Eclipse-platform weight and PRO-edition features behind payment.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "DBeaver connects to PostgreSQL through its JDBC driver for schema browsing, SQL editing, and data transfer.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "DBeaver connects to SQLite files through bundled JDBC driver support for local embedded database inspection.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "DBeaver Community supports the MySQL driver out of the box for browsing and editing MySQL databases."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "outbound_network", "database_credentials"]
  trust_notes: "DBeaver stores connection credentials locally and executes SQL with your database privileges; use SSH tunnels, vaulted passwords, and read-only roles for production browsing."
evidence:
  - {id: "ev-001", claim: "The official dbeaver/dbeaver repository publishes the Community Edition under the Apache License 2.0 terms.", source_url: "https://github.com/dbeaver/dbeaver", source_tier: "tier1_official_primary", version_scope: "Community Edition", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official DBeaver documentation/wiki covers connections, editors, drivers, ER diagrams, and data transfer features.", source_url: "https://github.com/dbeaver/dbeaver/wiki", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official dbeaver/dbeaver release 26.3.0 confirms latest stable version 26.3.0.", source_url: "https://github.com/dbeaver/dbeaver/releases/tag/26.3.0", source_tier: "tier1_official_primary", version_scope: "26.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dbeaver/dbeaver releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/dbeaver/dbeaver/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:dbeaver: pricing.tiers (source: https://dbeaver.com/edition/).'
    source_url: https://dbeaver.com/edition/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official dbeaver/dbeaver releases page lists published DBeaver releases used for tracked majors."
    source_url: "https://github.com/dbeaver/dbeaver/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official DBeaver README lists MySQL among database drivers supported out of the box in the Community version."
    source_url: "https://github.com/dbeaver/dbeaver/blob/devel/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Community versus PRO driver and feature boundaries change over time; verify current terms before standardising on PRO features."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "winget"]
  primary_workflows: ["database_browsing", "sql_editing_and_execution", "schema_and_er_diagrams", "data_transfer"]
  config_files: ["~/.local/share/DBeaverData/workspace6/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# DBeaver

## Overview
DBeaver is a universal database tool: a Java/Eclipse-platform GUI that connects to SQL and NoSQL systems through JDBC (and ODBC) drivers. The free Community Edition provides a schema browser, SQL editor, data editor, ER diagrams, and import/export and transfer tools across 100+ driver-backed databases.

## When to use
- You need one free GUI that connects to many relational and NoSQL databases through JDBC or ODBC drivers.
- You browse schemas, edit data, draw ER diagrams, and run SQL editors across heterogeneous systems.

## When to avoid
- You only administer PostgreSQL and want pgAdmin's native server dashboards and maintenance tools.
- You need JetBrains-integrated DataGrip workflows inside IntelliJ-based IDEs.

## Installation and setup
Install DBeaver Community from dbeaver.io (Homebrew shown on macOS):
```bash
brew install --cask dbeaver-community
```

## Configuration and usage
Create a connection per database/environment, defaulting production connections to read-only, then verify the same target from the CLI:
```bash
psql "$DATABASE_URL" -c '\dt'
# in DBeaver: open the connection, use SQL Editor, and confirm results match psql
```

## Limitations and trade-offs
- Heavy Java footprint compared with native clients like TablePlus for quick lookups.
- Some drivers/features live in paid PRO/Enterprise editions; mixing editions across a team needs documentation.
- Driver downloads and connection profiles are per-machine state; standardise them for shared environments.

## Security and trust
- Connection passwords are stored in the local workspace; protect the OS account and prefer SSH tunnels/VPN for production.
- SQL execution uses your database login's privileges; browse production with read-only roles and confirm before writes.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0 Community Edition).
- Driver and plug-in updates can change connection behaviour; pin DBeaver/driver versions for shared team setups.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DBeaver Community repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official DBeaver wiki documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Community versus PRO driver and feature boundaries change over time; verify current terms before standardising on PRO features.
