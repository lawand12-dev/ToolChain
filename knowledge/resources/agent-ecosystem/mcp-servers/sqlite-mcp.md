---
schema_version: 2.0.0
id: mcp:sqlite-mcp
record_revision: 2
kind: mcp_server
name: SQLite MCP Server
aliases:
- server-sqlite
- mcp-server-sqlite
summary: Official reference MCP server for querying and writing SQLite databases with schema tools and an insights memo, now archived without active maintenance.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- sqlite
- sql
- local-first
- embedded
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers-archived
  pypi_package: mcp-server-sqlite
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers-archived/blob/main/src/sqlite/README.md
  repository: https://github.com/modelcontextprotocol/servers-archived/tree/main/src/sqlite
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: MIT-licensed archived reference server (mcp-server-sqlite 0.6.2); no longer actively maintained.
  status: verified
  evidence_ids: ["ev-001"]
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: archived
  replaced_by: null
  note: 'Archived: resides in modelcontextprotocol/servers-archived (no longer maintained); pyproject version 0.6.2 observed in the archived source.'
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.6.2
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2024-11-21'
    - major: '2025'
      status: current
      released_at: '2025-01-14'
fit:
  use_when:
  - statement: Your agent needs to query, describe, and create/write SQLite tables in a local database file.
    evidence_ids: ["ev-002"]
  - statement: You explicitly accept archived reference code, or pin mcp-server-sqlite 0.6.2 for a controlled internal deployment.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a maintained, supported SQLite MCP server for production (this reference server is archived).
    evidence_ids: ["ev-002"]
  - statement: Your agent must be strictly read-only — this server includes write_query and create_table tools.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Archived status plus built-in write tools: read_only is false, so gate write_query/create_table and back up the DB file.'
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:sqlite
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Operates on a local SQLite database file passed with --db-path; exposes query/schema tools and an insights-memo resource.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "The archived server declares requires-python >=3.10 in its pyproject.toml."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:docker"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "README documents Docker build and run usage for the mcp/sqlite server."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required: ["local_sqlite_file_via_db_path"]
  trust_notes: 'Writes go to the local DB file: use a copy/dev database, keep --db-path scoped to the workspace, and back up before write_query/create_table.'
evidence:
- id: ev-001
  claim: 'Archived server-sqlite README: read_query/write_query/create_table/list_tables/describe-table tools, memo resource, mcp-demo prompt, uvx/docker usage.'
  source_url: https://github.com/modelcontextprotocol/servers-archived/blob/main/src/sqlite/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Archived pyproject.toml names the package mcp-server-sqlite version 0.6.2 (requires-python >=3.10).
  source_url: https://raw.githubusercontent.com/modelcontextprotocol/servers-archived/main/src/sqlite/pyproject.toml
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official modelcontextprotocol/servers-archived repository hosts the archived SQLite MCP server source."
  source_url: "https://github.com/modelcontextprotocol/servers-archived"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Archived SQLite MCP pyproject.toml declares requires-python >=3.10."
  source_url: "https://raw.githubusercontent.com/modelcontextprotocol/servers-archived/main/src/sqlite/pyproject.toml"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Archived SQLite MCP README documents running the server with uvx and with Docker (docker build and docker run mcp/sqlite)."
  source_url: "https://raw.githubusercontent.com/modelcontextprotocol/servers-archived/main/src/sqlite/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- 'Archived/unmaintained: resides in servers-archived; exact published PyPI freshness beyond the archived 0.6.2 source was not pinned here.'
spec:
  transports: ["stdio"]
  read_only: false
  auth_methods: ["none"]
  capabilities: ["tools", "resources", "prompts"]
  blast_radius:
    filesystem: workspace_write
    network: none
    external_mutations: false
  install_command: uvx mcp-server-sqlite --db-path ~/test.db
  remote_url: null
  env_vars: []
---

# SQLite MCP Server

## Overview
The SQLite MCP Server was the official Model Context Protocol reference server for SQLite (server-sqlite, PyPI `mcp-server-sqlite`). It exposes read_query/write_query/create_table/list_tables/describe-table tools, a continuously updated `memo://insights` resource, and an `mcp-demo` prompt. Honest status: like server-postgres, it now lives in modelcontextprotocol/servers-archived (no longer maintained), so record it as archived reference code, not a supported server.

## When to use
- Agents that need to inspect and query a local SQLite file, with optional writes to a dev/copy database.
- Pinned internal use of archived mcp-server-sqlite 0.6.2 where unmaintained code is acceptable.

## When to avoid
- Production use needing a maintained SQLite MCP server or security updates.
- Strictly read-only agents — write_query/create_table are built in, so read_only is false.

## Installation and setup
Run with uvx over stdio against a local DB path (Docker mcp/sqlite is also documented in the README):

```bash
uvx mcp-server-sqlite --db-path ~/test.db
```

## Configuration and usage
Point --db-path at a copy/dev database. Tools include read_query (SELECT), write_query (INSERT/UPDATE/DELETE), create_table, list_tables, describe-table, and append_insight; the memo://insights resource aggregates insights. Requires Python >=3.10 per the archived pyproject.

```text
{ "mcpServers": { "sqlite": { "command": "uvx", "args": ["mcp-server-sqlite", "--db-path", "~/test.db"] } } }
```

## Limitations and trade-offs
- Archived/unmaintained reference code; audit before real deployment.
- Write tools mutate the local DB file: back up first and keep the agent away from irreplaceable databases.

## Security and trust
- Credentials: none beyond filesystem access to the DB file (--db-path).
- Blast radius: filesystem workspace_write (the SQLite file), network none, external_mutations false (local file only).
- A malicious prompt can steer write_query; snapshot/backup the DB and review generated SQL for untrusted tasks.

## Version notes
Latest stable recorded as `0.6.2` from the archived source pyproject.toml (observed 2026-12-11); the server is archived/unmaintained, so check PyPI if you pin it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Tools, memo resource, prompt, uvx/Docker usage | servers-archived src/sqlite README | 2026-12-11 |
| `ev-002` | Package mcp-server-sqlite version 0.6.2 in archived pyproject | servers-archived src/sqlite pyproject.toml | 2026-12-11 |

**Unknowns:** Archived/unmaintained; current PyPI freshness beyond archived 0.6.2 not pinned here.
