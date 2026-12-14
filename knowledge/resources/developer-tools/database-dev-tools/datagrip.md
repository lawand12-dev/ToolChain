---
schema_version: "2.0.0"
id: "tech:datagrip"
record_revision: 1
kind: "developer_tool"
name: "DataGrip"
aliases: ["datagrip ide"]
summary: "JetBrains database IDE with smart SQL editing, schema-aware completion, data editors, and version-control integration for relational and NoSQL databases."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["sql", "editor", "desktop", "cross-platform", "lsp"]
maintainer:
  name: "JetBrains"
  type: "company"
  url: "https://www.jetbrains.com"
links:
  official_site: "https://www.jetbrains.com/datagrip/"
  documentation: "https://www.jetbrains.com/help/datagrip/"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary JetBrains product sold by subscription with trial terms; exact current plan pricing was not verified for this record."
  status: "unknown"
  tiers:
    - name: DataGrip Non-Commercial
      price_usd_month: 0
      summary: Free for individual, non-commercial development, including learning, open-source contributions without commercial benefits, content creation, and hobby development.
    - name: DataGrip Commercial
      price_usd_month: 10.9
      summary: $10.90 per month for individual commercial development; organizations can get a quote. Includes a free 30-day trial and AI Free.
    - name: All Products Pack
      price_usd_month: 29.9
      summary: $29.90 per month for individuals; organizations can get a quote. Includes 16 tools, including 10 IDEs, Air, 3 extensions, 2 profilers, and 10 JetBrains AI credits per 30 days.
    - name: JetBrains AI Pro
      price_usd_month: 10
      summary: $10.00 per month; AI-powered companion for DataGrip.
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Kotlin"]
software_status:
  state: "active"
  note: "JetBrains database IDE; also integrated into IntelliJ IDEA Ultimate as database tooling."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '2026.3'
  tracked_majors: []
fit:
  use_when:
    - {statement: "You work daily in SQL across several databases and want schema-aware completion, refactoring, and data editors in a JetBrains GUI.", evidence_ids: ["ev-002"]}
    - {statement: "Your team already lives in JetBrains IDEs and wants the same navigation, VCS, and inspection model for database work.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a free open-source client for occasional browsing; DBeaver Community or Beekeeper Studio fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You only administer PostgreSQL servers and need pgAdmin's maintenance/dashboards rather than an SQL IDE.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deepest SQL-aware editing and JetBrains integration, traded against subscription licensing and a heavier IDE footprint than native clients.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "DataGrip connects to PostgreSQL for schema-aware SQL editing, data inspection, and migrations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "works_with", conditions: "DataGrip connects to MySQL/MariaDB servers for schema browsing, SQL completion, and data editing.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "outbound_network", "database_credentials"]
  trust_notes: "DataGrip stores data-source credentials locally and executes SQL with your database privileges; use read-only production roles, SSH tunnels, and vaulted secret storage."
evidence:
  - {id: "ev-001", claim: "JetBrains' official DataGrip pages describe a proprietary subscription database IDE; no single SPDX licence covers the product.", source_url: "https://www.jetbrains.com/datagrip/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official JetBrains DataGrip documentation covers data sources, SQL editing, data editors, and database tools.", source_url: "https://www.jetbrains.com/help/datagrip/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Paid JetBrains subscription billed annually with multi-year options; buy page lists DataGrip Non-Commercial at $10.00/month, per official JetBrains buy page. (accessed 2026-12-12).", "source_url": "https://www.jetbrains.com/datagrip/buy/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:datagrip: license.spdx (source: https://www.jetbrains.com/datagrip/).'
    source_url: https://www.jetbrains.com/datagrip/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:datagrip: pricing.tiers (source: https://www.jetbrains.com/datagrip/buy/?section=personal&billing=monthly).'
    source_url: https://www.jetbrains.com/datagrip/buy/?section=personal&billing=monthly
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:datagrip: versions.latest_stable (source:…'
    source_url: https://blog.jetbrains.com/datagrip/2026/11/05/datagrip-2026-3-agentic-development-with-jetbrains-air-cross-database-queries-duckdb-support-and-major-ux-improvements/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check jetbrains.com/datagrip before citing one."
  - "Current subscription pricing and free/trial boundaries were not verified as a pinned record on 2026-12-11."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "jetbrains_toolbox", "winget"]
  primary_workflows: ["database_browsing", "sql_editing_and_execution", "schema_comparison_and_migrations", "data_editing"]
  config_files: ["~/.config/JetBrains/DataGrip/", ".idea/dataSources/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# DataGrip

## Overview
DataGrip is JetBrains' database IDE: a full environment for writing and running SQL with schema-aware completion, inspections, refactoring, and data editors. It connects to relational and NoSQL systems, understands dialects and migrations, and shares the JetBrains platform's version-control and navigation model — which is its main pull for teams already in IntelliJ-based IDEs.

## When to use
- You work daily in SQL across several databases and want schema-aware completion, refactoring, and data editors in a JetBrains GUI.
- Your team already lives in JetBrains IDEs and wants the same navigation, VCS, and inspection model for database work.

## When to avoid
- You need a free open-source client for occasional browsing; DBeaver Community or Beekeeper Studio fit better.
- You only administer PostgreSQL servers and need pgAdmin's maintenance/dashboards rather than an SQL IDE.

## Installation and setup
Install DataGrip from JetBrains (Homebrew shown on macOS):
```bash
brew install --cask datagrip
```

## Configuration and usage
Add a data source per environment, default production to read-only, then verify the same target from the CLI:
```bash
psql "$DATABASE_URL" -c '\dt'
# in DataGrip: open the data source console and confirm schema/results match psql
```

## Limitations and trade-offs
- Subscription licensing per user, unlike Apache-2.0 DBeaver Community or GPL Beekeeper Community.
- Full IDE footprint (indexing, inspections) is heavy for occasional database lookups.
- Best SQL intelligence is dialect-bound; verify completion/refactoring behaviour per database version.

## Security and trust
- Data-source passwords are stored locally by JetBrains tooling; protect the OS account and prefer SSH/SSL connections.
- Consoles execute SQL with your login's rights; keep production browsing on read-only roles and confirm destructive statements.

## Version notes
- Exact latest stable release was not pinned for this record; check jetbrains.com/datagrip for the current release.
- No SPDX identifier is recorded: DataGrip is proprietary JetBrains software sold by subscription.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official DataGrip site and subscription model | jetbrains.com | 2026-12-11 |
| `ev-002` | Official JetBrains DataGrip documentation | jetbrains.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check jetbrains.com/datagrip before citing one. Current subscription pricing and free/trial boundaries were not verified as a pinned record on 2026-12-11.
