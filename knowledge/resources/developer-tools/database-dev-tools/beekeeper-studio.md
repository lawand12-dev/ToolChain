---
schema_version: "2.0.0"
id: "tech:beekeeper-studio"
record_revision: 2
kind: "developer_tool"
name: "Beekeeper Studio"
aliases: ["beekeeper"]
summary: "Modern cross-platform SQL editor and database manager with a clean query/table UI for PostgreSQL, MySQL, SQLite, and more, with a GPL community edition and commercial Ultimate features."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source", "sql", "desktop", "cross-platform", "editor", "gpl"]
maintainer:
  name: "Beekeeper Studio, Inc."
  type: "company"
  url: "https://www.beekeeperstudio.io"
external_ids:
  github_repo: "beekeeper-studio/beekeeper-studio"
links:
  official_site: "https://www.beekeeperstudio.io/"
  documentation: "https://docs.beekeeperstudio.io/"
  repository: "https://github.com/beekeeper-studio/beekeeper-studio"
  changelog: "https://github.com/beekeeper-studio/beekeeper-studio/releases"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Community Edition is GPL-3.0 free and open source; Ultimate adds commercial features under a separate EULA."
  status: "verified"
  tiers:
    - name: Indie
      price_usd_month: 9
      summary: $9 per user/month, billed yearly; one device and per-license user cap of 2.
    - name: Professional
      price_usd_month: 14
      summary: $14 per user/month, billed yearly; multiple devices and per-license user cap of 20.
    - name: Business
      price_usd_month: 18
      summary: $18 per user/month, billed yearly; unlimited devices and users per license. Invoice payment and upfront terms available with 5+ users.
    - name: Community
      price_usd_month: 0
      summary: Free; full-featured edition with unlimited connections and no tab limits.
    - name: Enterprise
      price_usd_month: 4999
      summary: Contact sales; starts at $4,999/month, with contract-specific MSA and uptime commitment.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Community code is in the public repository under GPLv3; Ultimate features are commercial additions in the same codebase."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.3.5"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-03-27'
    - major: '1'
      status: eol
      released_at: '2020-04-11'
      snapshot_path: "knowledge/versions/tech-beekeeper-studio/1.md"
      migration_url: "https://api.github.com/repos/beekeeper-studio/beekeeper-studio/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2021-08-30'
      snapshot_path: "knowledge/versions/tech-beekeeper-studio/2.md"
      migration_url: "https://api.github.com/repos/beekeeper-studio/beekeeper-studio/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2022-01-03'
      snapshot_path: "knowledge/versions/tech-beekeeper-studio/3.md"
      migration_url: "https://api.github.com/repos/beekeeper-studio/beekeeper-studio/releases?per_page=100&page=1"
    - major: '4'
      status: unknown
      released_at: '2023-09-28'
    - major: '5'
      status: unknown
      released_at: '2024-12-10'
    - major: '6'
      status: current
      released_at: '2026-08-11'
fit:
  use_when:
    - {statement: "You want a modern, simple SQL/table GUI with a free GPL community edition for everyday database work.", evidence_ids: ["ev-002"]}
    - {statement: "You browse PostgreSQL, MySQL, or SQLite data with a friendlier UI than terminal clients or pgAdmin.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need PostgreSQL server administration (users, backups, dashboards); pgAdmin is purpose-built there.", evidence_ids: ["ev-002"]}
    - {statement: "You need schema-diff/migration IDE depth or universal JDBC coverage; DataGrip or DBeaver fit better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Clean modern GUI with a genuine GPL community edition, traded against Ultimate-only commercial features and less universal driver coverage than DBeaver.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Beekeeper Studio connects to PostgreSQL for query editing, table browsing, and schema inspection.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "Beekeeper Studio opens SQLite databases for local table browsing and SQL queries.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Beekeeper Studio README lists MySQL with full support among its supported databases."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "outbound_network", "database_credentials"]
  trust_notes: "Beekeeper stores connection credentials locally and runs SQL with your database privileges; use read-only production roles and SSH tunnels for remote databases."
evidence:
  - {id: "ev-001", claim: "The official beekeeper-studio/beekeeper-studio repository states the Community Edition is GPLv3 licensed while Ultimate features are commercial.", source_url: "https://github.com/beekeeper-studio/beekeeper-studio", source_tier: "tier1_official_primary", version_scope: "Community Edition", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Beekeeper Studio documentation covers connections, query editor, table browsing, and supported databases.", source_url: "https://docs.beekeeperstudio.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official beekeeper-studio/beekeeper-studio release v6.3.5 confirms latest stable version 6.3.5.", source_url: "https://github.com/beekeeper-studio/beekeeper-studio/releases/tag/v6.3.5", source_tier: "tier1_official_primary", version_scope: "6.3.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official beekeeper-studio/beekeeper-studio releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/beekeeper-studio/beekeeper-studio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:beekeeper-studio: pricing.tiers (source: https://www.beekeeperstudio.io/pricing/).'
    source_url: https://www.beekeeperstudio.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official beekeeper-studio/beekeeper-studio releases page lists versioned Beekeeper Studio releases."
    source_url: "https://github.com/beekeeper-studio/beekeeper-studio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Beekeeper Studio README lists MySQL with full support among supported databases."
    source_url: "https://raw.githubusercontent.com/beekeeper-studio/beekeeper-studio/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Community versus Ultimate feature boundaries change over time; verify current terms before standardising on Ultimate features."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "winget"]
  primary_workflows: ["database_browsing", "sql_editing_and_execution", "inline_data_editing"]
  config_files: ["~/.config/beekeeper-studio/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Beekeeper Studio

## Overview
Beekeeper Studio is a modern, cross-platform database manager with a query editor, table/data browsing, and schema inspection for PostgreSQL, MySQL, SQLite, SQL Server, and others. The Community Edition in the public repository is GPL-licensed, while Ultimate adds commercial features, positioning it between terminal clients and heavier IDEs like DataGrip.

## When to use
- You want a modern, simple SQL/table GUI with a free GPL community edition for everyday database work.
- You browse PostgreSQL, MySQL, or SQLite data with a friendlier UI than terminal clients or pgAdmin.

## When to avoid
- You need PostgreSQL server administration (users, backups, dashboards); pgAdmin is purpose-built there.
- You need schema-diff/migration IDE depth or universal JDBC coverage; DataGrip or DBeaver fit better.

## Installation and setup
Install Beekeeper Studio from beekeeperstudio.io (Homebrew shown on macOS):
```bash
brew install --cask beekeeper-studio
```

## Configuration and usage
Add a connection per environment, keep production read-only at the database role level, then verify the same target from the CLI:
```bash
psql "$DATABASE_URL" -c '\dt'
# in Beekeeper: open the connection and confirm tables/query results match psql
```

## Limitations and trade-offs
- Ultimate features sit behind a commercial EULA in the same codebase; document which tier your team uses.
- Driver/database coverage is narrower than DBeaver's universal JDBC approach.
- Electron-class desktop footprint is heavier than native TablePlus for quick lookups.

## Security and trust
- Saved connections hold credentials on disk; protect the OS account and prefer SSH tunnels/SSL for remote databases.
- The query editor executes with your login's privileges; browse production with read-only roles.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub.
- Community Edition is GPL-3.0-or-later; Ultimate Edition features are licensed commercially and recorded separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Beekeeper repository and GPL licence | github.com | 2026-12-11 |
| `ev-002` | Official Beekeeper Studio documentation | docs.beekeeperstudio.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Community versus Ultimate feature boundaries change over time; verify current terms before standardising on Ultimate features.
