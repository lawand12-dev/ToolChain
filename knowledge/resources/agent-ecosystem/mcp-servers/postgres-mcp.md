---
schema_version: 2.0.0
id: mcp:postgres-mcp
record_revision: 3
kind: mcp_server
name: PostgreSQL MCP Server
aliases:
  - server-postgres
  - '@modelcontextprotocol/server-postgres'
summary: Official reference MCP server for read-only PostgreSQL schema inspection and queries, now archived in servers-archived without active maintenance.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - postgresql
  - sql
  - read-only
  - documentation
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers-archived
  npm_package: '@modelcontextprotocol/server-postgres'
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers-archived/blob/main/src/postgres/README.md
  repository: https://github.com/modelcontextprotocol/servers-archived/tree/main/src/postgres
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed archived reference server; no longer actively maintained.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
software_status:
  state: archived
  replaced_by: null
  note: 'Archived: moved to modelcontextprotocol/servers-archived (reference servers no longer maintained); prefer a maintained PostgreSQL MCP server for new production use.'
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: 0.6.2
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Your agent needs read-only schema inspection and read-only SQL queries against a PostgreSQL database you can connect to.
      evidence_ids:
        - ev-002
    - statement: You explicitly accept archived/unmaintained reference code for a throwaway or pinned internal deployment.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need a maintained, supported PostgreSQL MCP server for production (this reference server is archived).
      evidence_ids:
        - ev-002
    - statement: Your agent needs writes, migrations, or DDL (this server runs queries in a READ ONLY transaction).
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: 'Archived status is the headline trade-off: no active maintenance, security fixes, or MCP spec updates should be expected.'
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:postgresql
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Connects to a PostgreSQL database via connection string and exposes schema resources plus a read-only query tool.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: resource:mcp-specification
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The archived server-postgres package implements the Model Context Protocol with read-only schema and query tools.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: mcp:mongodb-mcp-server
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both are database MCP servers; the archived postgres server targets PostgreSQL while mongodb-mcp-server targets MongoDB and Atlas.
    status: conditional
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - postgresql_connection_string
    - network_to_database_host
  trust_notes: README states all queries execute within a READ ONLY transaction; still use a least-privilege read-only DB user and never commit connection strings.
evidence:
  - id: ev-001
    claim: 'Archived server-postgres README: read-only schema/query tools, READ ONLY transactions, docker mcp/postgres and npx @modelcontextprotocol/server-postgres.'
    source_url: https://github.com/modelcontextprotocol/servers-archived/blob/main/src/postgres/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-002
    claim: modelcontextprotocol/servers-archived is the archived repository for reference MCP servers that are no longer maintained (MIT).
    source_url: https://github.com/modelcontextprotocol/servers-archived
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/@modelcontextprotocol/server-postgres
    source_tier: tier2_registry_advisory
    version_scope: 0.6.2
    observed_at: '2026-12-12'
unknowns:
  - 'Archived/unmaintained: treat as reference code. Exact published npm/Docker package freshness was not pinned during verification.'
spec:
  transports:
    - stdio
  read_only: true
  auth_methods:
    - env_credentials
  capabilities:
    - tools
    - resources
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: false
  install_command: npx -y @modelcontextprotocol/server-postgres postgresql://localhost/mydb
  remote_url: null
  env_vars:
    - name: POSTGRES_URL (connection string argument)
      required: true
      secret: true
      purpose: PostgreSQL connection string passed to the server; use a read-only least-privilege user.
---

# PostgreSQL MCP Server

## Overview
The PostgreSQL MCP Server was the official Model Context Protocol reference server for PostgreSQL (server-postgres). It exposed a read-only `query` tool (all queries in a READ ONLY transaction) and per-table schema resources at `postgres://<host>/<table>/schema`. Honest status: it now lives in modelcontextprotocol/servers-archived, the repository for reference servers that are no longer maintained, so treat it as archived reference code rather than a supported product.

## When to use
- Read-only schema exploration and SELECT queries for an agent against a PostgreSQL database.
- Internal/pinned use where archived reference code is explicitly acceptable.

## When to avoid
- Production systems needing a maintained, supported PostgreSQL MCP server.
- Any write/DDL/migration work — the server is deliberately read-only.

## Installation and setup
Run the archived reference package with npx (or the mcp/postgres Docker image) over stdio, passing a PostgreSQL connection string:

```bash
npx -y @modelcontextprotocol/server-postgres postgresql://localhost/mydb
```

## Configuration and usage
Use a dedicated read-only database role for the connection string. On macOS Docker, use host.docker.internal instead of localhost per the README. Example MCP client config:

```text
{ "mcpServers": { "postgres": { "command": "npx", "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://localhost/mydb"] } } }
```

## Limitations and trade-offs
- Archived and unmaintained: no security fixes or spec updates expected; audit before any real deployment.
- Read-only by design: writes/DDL are impossible through this server.

## Security and trust
- Credentials: the PostgreSQL connection string (may embed user/password) — keep it in env/secret storage, never committed config.
- Blast radius: filesystem none, network only to your configured database host, external_mutations false.
- Even read-only SQL can leak sensitive data to the model; restrict the DB role to needed schemas/tables and redact secrets.

## Version notes
Recorded as `unversioned`/`archived` with no `latest_stable`: the server is archived in servers-archived and no current stable release was pinned during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Read-only query tool, schema resources, npx/Docker usage | servers-archived src/postgres README | 2026-12-11 |
| `ev-002` | servers-archived holds no-longer-maintained reference servers | modelcontextprotocol/servers-archived | 2026-12-11 |

**Unknowns:** Archived/unmaintained reference code; package freshness not pinned here.
