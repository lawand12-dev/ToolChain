---
schema_version: "2.0.0"
id: "tech:dbgate"
record_revision: 2
kind: "developer_tool"
name: "DbGate"
aliases: ["DbGate database tool"]
summary: "Cross-platform database manager running as a web or desktop app for SQL and NoSQL engines, with a query editor, schema browser, data grids, and import/export."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["sql", "mysql", "postgresql", "sqlite", "nosql", "desktop", "cross-platform"]
maintainer:
  name: "DbGate contributors"
  type: "community"
  url: "https://dbgate.io/"
external_ids:
  github_repo: "dbgate/dbgate"
links:
  official_site: "https://dbgate.io/"
  documentation: https://www.dbgate.io
  repository: "https://github.com/dbgate/dbgate"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "GPL-3.0 core with commercial premium editions; exact edition boundaries were not pinned here."
  status: "unknown"
  tiers:
    - name: Premium
      price_usd_month: 12
      summary: $12 per month (or $120 per year); for 1 individual user, with unlimited connections and unlimited DbGate cloud storage.
    - name: Team Premium
      price_usd_month: null
      summary: $15 per user per month (or $150 per user per year); for 2+ users.
    - name: Community
      price_usd_month: 0
      summary: Free; 1 user, maximum 5 connections and 5 SQL files in DbGate Cloud.
    - name: DbGate Central
      price_usd_month: null
      summary: $15 per user per month; includes a free 15-day trial.
    - name: DbGate Shopify App
      price_usd_month: null
      summary: Starting at $3.90 per month; free demo available.
    - name: Azure edition
      price_usd_month: null
      summary: Starting at $0.02 per hour; unlimited users, with pricing based on CPU count.
    - name: AWS edition
      price_usd_month: null
      summary: Starting at $0.02 per hour; unlimited users, with pricing based on instance size.
    - name: Academic edition
      price_usd_month: 0
      summary: Free for students and teachers; valid for one year, with free renewal upon confirmation of student or teacher status.
    - name: DbGate Lite
      price_usd_month: 0
      summary: Free; runs locally in the browser, with data staying in the browser.
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Actively developed cross-platform database tool deployable as a Docker web app or desktop application, covering many SQL and NoSQL engines."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.3.7"
  tracked_majors:
    - major: '6'
      status: unknown
      released_at: "2025-06-20"
    - major: '7'
      status: current
      released_at: "2026-01-22"
fit:
  use_when:
    - {statement: "You juggle several database engines and want one web or desktop console with query editor, grids, and schema tools.", evidence_ids: ["ev-002"]}
    - {statement: "You want to self-host a browser-based database console in Docker for a small team instead of desktop-only clients.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a single native desktop client with the deepest modelling features; DBeaver or DataGrip go further there.", evidence_ids: ["ev-002"]}
    - {statement: "You require one unrestricted open-source licence for every edition; DbGate premium editions are commercial.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broad multi-engine console deployable in browser or desktop, traded against GPL core plus commercial premium edition boundaries.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are multi-engine database GUIs; DBeaver is a Java desktop client, DbGate runs as a web app or desktop app with a Node/TypeScript stack.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "DbGate supports PostgreSQL connections for querying and browsing PostgreSQL databases."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "DbGate supports MySQL connections for querying and browsing MySQL databases."
    status: "verified"
    evidence_ids: ["ev-009"]
security:
  execution_model: "mixed"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "A network-exposed DbGate server holds database credentials for every connection; run it behind authentication/TLS on trusted networks and never expose a default deployment publicly."
evidence:
  - {id: "ev-001", claim: "The official dbgate/dbgate repository publishes DbGate's core under the GNU General Public License version 3 in its LICENSE file.", source_url: "https://github.com/dbgate/dbgate", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official DbGate site documents its cross-platform web and desktop database management features across SQL and NoSQL engines.", source_url: "https://dbgate.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official dbgate/dbgate release v7.3.7 confirms latest stable version 7.3.7.", source_url: "https://github.com/dbgate/dbgate/releases/tag/v7.3.7", source_tier: "tier1_official_primary", version_scope: "7.3.7", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Open-source DbGate database client; Premium plan is $12/month or $120/year for individual professionals with cloud features, per official site. (accessed 2026-12-12).", "source_url": "https://dbgate.io/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official dbgate/dbgate repository documents DbGate as a cross-platform (no)SQL database client supported databases include MySQL, PostgreSQL, and SQLite."
    source_url: "https://github.com/dbgate/dbgate"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dbgate/dbgate releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/dbgate/dbgate/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:dbgate: pricing.tiers (source: https://www.dbgate.io/pricing/).'
    source_url: https://www.dbgate.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-008"
    claim: "Official DbGate README lists PostgreSQL among supported databases."
    source_url: "https://github.com/dbgate/dbgate/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official DbGate README lists MySQL among supported databases."
    source_url: "https://github.com/dbgate/dbgate/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check dbgate.io before citing one."
  - "Premium edition feature boundaries were not pinned here; check dbgate.io licensing before standardising on paid features."
spec:
  interface: "browser"
  install_methods: ["docker", "installer"]
  primary_workflows: ["multi_engine_query_editing", "schema_browsing_and_data_editing", "database_import_export", "web_database_console"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# DbGate

## Overview
DbGate is a cross-platform database manager that runs as a web application (commonly via Docker) or a desktop app. One console covers many SQL engines such as MySQL, PostgreSQL, and SQLite plus NoSQL stores, with a query editor, object browser, editable data grids, charts, and import/export tooling. Its core is GPL-3.0 licensed open-source software, with commercial premium editions adding team and enterprise features beyond the community core.

## When to use
- You juggle several database engines and want one web or desktop console with query editor, grids, and schema tools.
- You want to self-host a browser-based database console in Docker for a small team instead of desktop-only clients.

## When to avoid
- You need a single native desktop client with the deepest modelling features; DBeaver or DataGrip go further there.
- You require one unrestricted open-source licence for every edition; DbGate premium editions are commercial.

## Installation and setup
Run DbGate with Docker or install the desktop build for your platform:
```bash
docker run -d -p 3000:3000 dbgate/dbgate
docker logs dbgate | head -20   # open http://localhost:3000 and add a connection
```

## Configuration and usage
Connections are created in the UI and stored by the server-side app; production access should use least-privilege database accounts:
```bash
psql -h localhost -U readonly -c "SELECT 1" 2>/dev/null || mysql -h localhost -u readonly -e "SELECT 1" 2>/dev/null || echo "# then add the matching connection in DbGate"
```

## Limitations and trade-offs
- A browser-deployed DbGate server concentrates credentials for every reachable database; its host is high-value infrastructure.
- Edition split: community GPL core versus premium features means some capabilities are paid, unlike fully free DBeaver Community.
- Breadth across engines trades against per-engine depth in modelling, debugging, and admin tooling versus native specialists.

## Security and trust
- Never expose a default DbGate web deployment to the internet; require authentication, TLS, and network restrictions.
- The query editor runs arbitrary SQL with stored credentials; confirm host and database before production writes.

## Version notes
- Exact latest stable release was not pinned for this record; check dbgate.io downloads or GitHub releases of dbgate/dbgate.
- DbGate core is GPL-3.0-only licensed; premium editions are proprietary, so check edition terms before standardising.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | DbGate repository and GPL-3.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official DbGate site | dbgate.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check dbgate.io before citing one. Premium edition feature boundaries were not pinned here; check dbgate.io licensing before standardising on paid features.
