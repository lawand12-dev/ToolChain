---
schema_version: "2.0.0"
id: "tech:pgadmin"
record_revision: 2
kind: "developer_tool"
name: "pgAdmin"
aliases: ["pgadmin 4"]
summary: "PostgreSQL administration and development platform with server dashboards, object management, query tool, and backup/monitoring tools for PostgreSQL clusters."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source", "postgresql", "sql", "desktop", "local-first"]
maintainer:
  name: "pgAdmin Development Team"
  type: "community"
  url: "https://www.pgadmin.org"
links:
  official_site: "https://www.pgadmin.org/"
  documentation: "https://www.pgadmin.org/docs/"
  repository: "https://github.com/pgadmin-org/pgadmin4"
license:
  spdx: "PostgreSQL"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free and open-source PostgreSQL administration platform under the PostgreSQL License."
  status: "verified"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["Python", "JavaScript"]
software_status:
  state: "active"
  note: "The standard PostgreSQL GUI admin tool; runs as a desktop app or a web server for teams."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.20"
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You administer PostgreSQL servers and need dashboards, object browsers, backup/restore, and maintenance wizards.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardises on the official PostgreSQL GUI for development queries and server management.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a multi-database client for PostgreSQL, MySQL, SQLite, and more in one tool; use DBeaver.", evidence_ids: ["ev-002"]}
    - {statement: "You only run quick queries and prefer a light native client such as TablePlus or Beekeeper Studio.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Purpose-built PostgreSQL administration depth, traded against a heavier web-style UI and PostgreSQL-only scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "pgAdmin administers PostgreSQL servers: connections, objects, query tool, backups, and monitoring dashboards.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are database GUIs; pgAdmin is PostgreSQL-specific administration, DBeaver Community is a universal multi-database JDBC client.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tableplus", relation: "alternative_to", conditions: "Both are database GUI clients, pgAdmin as PostgreSQL-specific administration and TablePlus as a lighter native multi-database client.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  permissions_required: ["workspace_filesystem", "outbound_network", "database_credentials", "server_admin_credentials"]
  trust_notes: "pgAdmin holds superuser-capable connection credentials and can run maintenance jobs; protect its server/login, use TLS/SSH to PostgreSQL, and never expose a team pgAdmin instance unauthenticated."
evidence:
  - {id: "ev-001", claim: "The official pgAdmin site presents pgAdmin as a free open-source PostgreSQL administration platform under the PostgreSQL License.", source_url: "https://www.pgadmin.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official pgAdmin documentation covers server management, query tool, object browser, backup, and monitoring features.", source_url: "https://www.pgadmin.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 9.20 confirmed via Official pgAdmin FTP listing: newest version directory v9.20 (10-Dec-2026) above v9.19 (29-Oct-2026) in the parent pgadmin4 listing; docs nav also tops at Version 9.20. (accessed 2026-12-12).", "source_url": "https://ftp.postgresql.org/pub/pgadmin/pgadmin4/v9.20/", "source_tier": "tier1_official_primary", "version_scope": "9.20", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check pgadmin.org downloads before citing one."
  - "Team server deployments add hosting/auth configuration choices that are site-specific and were not pinned here."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "docker", "browser_server"]
  primary_workflows: ["postgresql_administration", "database_browsing", "sql_editing_and_execution", "backup_and_maintenance"]
  config_files: ["~/.pgadmin/pgadmin4.db", "~/.pgadmin/config*.json"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# pgAdmin

## Overview
pgAdmin is the PostgreSQL administration and development platform: a graphical tool for connecting to PostgreSQL servers, browsing and managing objects (tables, indexes, roles, extensions), running queries, and performing backup, restore, and maintenance tasks. It runs as a desktop application or as a server-hosted web app for teams.

## When to use
- You administer PostgreSQL servers and need dashboards, object browsers, backup/restore, and maintenance wizards.
- Your team standardises on the official PostgreSQL GUI for development queries and server management.

## When to avoid
- You need a multi-database client for PostgreSQL, MySQL, SQLite, and more in one tool; use DBeaver.
- You only run quick queries and prefer a light native client such as TablePlus or Beekeeper Studio.

## Installation and setup
Install pgAdmin from pgadmin.org (Homebrew shown on macOS), or run the container image for a team server:
```bash
brew install --cask pgadmin4
docker run -p 8080:80 -e PGADMIN_DEFAULT_EMAIL=you@example.com dpage/pgadmin4
```

## Configuration and usage
Register each PostgreSQL server once, then manage objects and queries from the GUI; verify the same target from the CLI:
```bash
psql "$DATABASE_URL" -c '\dt'
# in pgAdmin: connect to the server and confirm objects/results in Object Browser and Query Tool
```

## Limitations and trade-offs
- PostgreSQL-only by design; multi-engine teams still need DBeaver/DataGrip alongside it.
- Heavier web-style UI than native clients (TablePlus/Beekeeper) for quick data peeks.
- Server-mode deployments add auth, TLS, and credential-storage responsibilities for the operator.

## Security and trust
- pgAdmin connections often carry superuser credentials; protect the pgAdmin login and stored passwords aggressively.
- Never expose a team pgAdmin server port without authentication and TLS; anyone inside can run SQL as connected roles.

## Version notes
- Exact latest stable release was not pinned for this record; check pgadmin.org downloads for the current release.
- pgAdmin is free and open source under the PostgreSQL License (SPDX: PostgreSQL).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official pgAdmin site and PostgreSQL License | pgadmin.org | 2026-12-11 |
| `ev-002` | Official pgAdmin documentation | pgadmin.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check pgadmin.org downloads before citing one. Team server deployments add hosting/auth configuration choices that are site-specific and were not pinned here.
