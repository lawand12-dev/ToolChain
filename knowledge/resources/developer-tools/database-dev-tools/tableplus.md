---
schema_version: "2.0.0"
id: "tech:tableplus"
record_revision: 2
kind: "developer_tool"
name: "TablePlus"
aliases: ["tableplus db client"]
summary: "Native, fast database GUI for relational databases with a clean schema browser, inline data editing, and SQL editor, sold as a proprietary per-user licence."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["sql", "desktop", "local-first", "cross-platform"]
maintainer:
  name: "TablePlus"
  type: "company"
  url: "https://tableplus.com"
links:
  official_site: "https://tableplus.com/"
  documentation: "https://docs.tableplus.com/"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary per-user licence with a free trial/limited mode; exact current pricing tiers were not verified for this record."
  status: "unknown"
  tiers:
    - name: Basic
      price_usd_month: null
      summary: $99 per license, one-time purchase; 1 device/seat, 1 year of updates and support.
    - name: Standard
      price_usd_month: null
      summary: $129 per license (shown reduced from $198), one-time purchase; 2 devices/seats, 1 year of updates and support.
    - name: Team
      price_usd_month: null
      summary: $79 per seat, one-time purchase, starting with 3 seats; 1 device per seat and 1 year of updates and support.
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  note: "Native multi-database GUI emphasising speed and a simple interface over deep IDE-style SQL intelligence."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "27.5.0"
  tracked_majors: [{"major": "27", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a fast native GUI for browsing schemas and editing rows in PostgreSQL, MySQL, SQLite, and similar databases.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers a simple, quick database browser over IDE-weight tools like DataGrip or DBeaver.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a free open-source client; DBeaver Community or Beekeeper Studio Community remove licence cost.", evidence_ids: ["ev-002"]}
    - {statement: "You need schema diffs, migration generation, or server administration dashboards beyond browsing/editing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fast native browsing/editing with a minimal UI, traded against proprietary licensing and fewer advanced SQL/migration features.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "TablePlus connects to PostgreSQL for schema browsing, inline data editing, and SQL queries.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "TablePlus opens SQLite database files for local schema browsing and row editing.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:datagrip"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "DataGrip is JetBrains' IDE-integrated database tool while TablePlus is a standalone native database client."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "outbound_network", "database_credentials"]
  trust_notes: "TablePlus stores connection credentials locally and edits data with your database privileges; use read-only production roles and SSH/SSL connections."
evidence:
  - {id: "ev-001", claim: "TablePlus' official site distributes the client under a proprietary per-user licence; no single SPDX licence covers the product.", source_url: "https://tableplus.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official TablePlus documentation covers connections, data editing, SQL editor, and supported databases.", source_url: "https://docs.tableplus.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: One-time purchase with no auto-renewal: $99/license for 1 seat, and perpetual team pricing from $79/seat starting with 3 seats, per official TablePlus pricing page. (accessed 2026-12-12).", "source_url": "https://tableplus.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 27.5.0 confirmed via Official TablePlus changelog (linked as Release Notes from tableplus.com/download): 'Version 27.5.0 (862) - PostgreSQL Types and MotherDuck', Release date: 11 December 2026, newest entry above 27.4.0. (accessed…", "source_url": "https://tableplus.com/blog/2017/02/changelogs.html", "source_tier": "tier1_official_primary", "version_scope": "27.5.0", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official TablePlus site presents its native database client for browsing data and running queries across relational databases."
    source_url: "https://tableplus.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:tableplus: pricing.tiers (source: https://tableplus.com/pricing).'
    source_url: https://tableplus.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check tableplus.com before citing one."
  - "Current licence pricing and free-mode limits were not verified as a pinned record on 2026-12-11."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget"]
  primary_workflows: ["database_browsing", "inline_data_editing", "sql_editing_and_execution"]
  config_files: ["~/.config/TablePlus/", "~/Library/Application Support/TablePlus/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# TablePlus

## Overview
TablePlus is a native database GUI for browsing schemas, editing rows inline, and running SQL, with support for PostgreSQL, MySQL, SQLite, Redis, and others depending on platform. Its pitch is speed and simplicity: a clean window that opens fast and gets out of the way, rather than DataGrip's IDE-depth intelligence or DBeaver's universal-driver breadth.

## When to use
- You want a fast native GUI for browsing schemas and editing rows in PostgreSQL, MySQL, SQLite, and similar databases.
- Your team prefers a simple, quick database browser over IDE-weight tools like DataGrip or DBeaver.

## When to avoid
- You need a free open-source client; DBeaver Community or Beekeeper Studio Community remove licence cost.
- You need schema diffs, migration generation, or server administration dashboards beyond browsing/editing.

## Installation and setup
Install TablePlus from tableplus.com (Homebrew shown on macOS):
```bash
brew install --cask tableplus
```

## Configuration and usage
Add a connection per environment, default production to read-only inside the database itself, then verify the same target from the CLI:
```bash
psql "$DATABASE_URL" -c '\dt'
# in TablePlus: open the connection and confirm tables/rows match psql output
```

## Limitations and trade-offs
- Proprietary per-user licensing; open-source Community editions are cheaper for whole teams.
- Fewer advanced features (schema comparison, migration workflows) than DataGrip/DBeaver PRO.
- Per-platform native builds mean some databases/features differ between macOS, Windows, and Linux versions.

## Security and trust
- Connections and credentials live in local app storage; protect the OS account and prefer SSH/SSL for remote databases.
- Inline editing writes immediately with your login's rights; use read-only roles for production browsing.

## Version notes
- Exact latest stable release was not pinned for this record; check tableplus.com downloads for the current release.
- No SPDX identifier is recorded: TablePlus is proprietary software sold per user.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official TablePlus site and licence model | tableplus.com | 2026-12-11 |
| `ev-002` | Official TablePlus documentation | docs.tableplus.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check tableplus.com before citing one. Current licence pricing and free-mode limits were not verified as a pinned record on 2026-12-11.
