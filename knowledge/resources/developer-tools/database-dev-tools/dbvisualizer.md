---
schema_version: "2.0.0"
id: "tech:dbvisualizer"
record_revision: 2
kind: "developer_tool"
name: "DbVisualizer"
aliases: []
summary: "Cross-platform database client from DbVis for browsing schemas, editing data, writing SQL, and modelling databases across relational engines."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["desktop", "sql", "cross-platform"]
maintainer:
  name: "DbVis AB"
  type: "company"
  url: "https://www.dbvis.com/"
external_ids: {}
links:
  official_site: "https://www.dbvis.com/"
  documentation: "https://www.dbvis.com/docs/"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free edition with paid Pro licensing; exact current tiers were not pinned here."
  status: "unknown"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; standard feature set. No monthly billing basis or limits specified.
    - name: Pro — Full feature set + 60 day support
      price_usd_month: null
      summary: $199 per user for the first year and $89 second year onwards, excluding VAT; full feature set with 60-day support. Per-user subscription pricing, not a fixed monthly price.
    - name: Pro — Full feature set + premium support
      price_usd_month: null
      summary: $229 per user for the first year and $119 second year onwards, excluding VAT; full feature set with premium support during the full period. Per-user subscription pricing, not a fixed monthly price.
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-established commercial cross-platform database tool with free and paid editions, run as a Java desktop application."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 26.3.1
  tracked_majors: [{"major": "26", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You work across several relational databases and want one Java desktop client for browsing, SQL, and data editing.", evidence_ids: ["ev-002"]}
    - {statement: "You need schema browsing, ERD-style visualisation, and import/export without a full enterprise suite.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a fully open-source client with no edition split; DBeaver Community or Sqlectron fit that constraint.", evidence_ids: ["ev-002"]}
    - {statement: "You only administer MySQL on macOS; Sequel Ace is the lighter native choice.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Mature cross-platform database browsing and SQL tooling, traded against proprietary edition boundaries and a Java desktop footprint.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are cross-platform multi-engine database clients; DBeaver has a large open-source community edition, DbVisualizer splits free and paid Pro features.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sequel-ace", relation: "alternative_to", conditions: "Both are GUI database clients; Sequel Ace is native macOS MySQL-focused and open source, DbVisualizer is cross-platform Java across engines.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:sqlectron"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are cross-platform SQL clients; DbVisualizer is a proprietary Java app across relational engines, while Sqlectron is open source and Electron-based."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "DbVisualizer runs SQL with your database credentials and may store connection secrets locally; use least-privilege accounts and OS credential protection."
evidence:
  - {id: "ev-001", claim: "The official DbVis site describes DbVisualizer as a cross-platform database tool for developers and database administrators.", source_url: "https://www.dbvis.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official DbVis documentation and feature pages cover schema browsing, SQL editing, and data management across database engines.", source_url: "https://help.dbvis.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official DbVis legal page covers copyright and trademarks for DbVisualizer, a proprietary product."
    source_url: "https://www.dbvis.com/legal/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:dbvisualizer: pricing.tiers (source: https://www.dbvis.com/pricing/).'
    source_url: https://www.dbvis.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-005"
    claim: "Official DbVis download page lists DbVisualizer 26.3.1 among current downloads."
    source_url: "https://www.dbvis.com/download/"
    source_tier: "tier1_official_primary"
    version_scope: "26.3.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary product; no public repository is linked here."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["sql_query_editing", "schema_browsing", "data_editing_and_browsing", "database_import_export"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# DbVisualizer

## Overview
DbVisualizer is DbVis AB's cross-platform database client, a long-established Java desktop application for browsing schemas, editing data, and writing SQL across relational database engines. It provides visual schema navigation and modelling aids, query editing, and import/export tooling. The product is proprietary with a free edition and paid Pro licensing, contrasting with open-source multi-engine clients.

## When to use
- You work across several relational databases and want one Java desktop client for browsing, SQL, and data editing.
- You need schema browsing, ERD-style visualisation, and import/export without a full enterprise suite.

## When to avoid
- You want a fully open-source client with no edition split; DBeaver Community or Sqlectron fit that constraint.
- You only administer MySQL on macOS; Sequel Ace is the lighter native choice.

## Installation and setup
Download DbVisualizer for your OS from dbvis.com and install the free or Pro edition:
```bash
# Linux/macOS/Windows: install DbVisualizer from dbvis.com, then launch DbVisualizer
```

## Configuration and usage
Create connections per database with least-privilege credentials, then verify with a harmless query:
```bash
psql "host=localhost user=readonly dbname=app" -c "SELECT 1" 2>/dev/null || echo "add the matching connection in DbVisualizer"
```

## Limitations and trade-offs
- Edition split between free and Pro features; verify what your team is licensed for.
- Java desktop footprint versus native clients on macOS.
- GUI-first workflow: automation belongs in scripts and connectors, not saved connections.

## Security and trust
- Connection settings and stored passwords sit on the local machine; protect the OS account.
- Confirm target host/database before executing writes; client convenience does not reduce SQL privileges.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary product; check dbvis.com for current editions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official DbVis site describes DbVisualizer as a cross-platform database tool for devel | www.dbvis.com | 2026-12-11 |
| `ev-002` | Official DbVis documentation and feature pages cover schema browsing, SQL editing, and dat | help.dbvis.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary product; no public repository is linked here.
