---
schema_version: 2.0.0
id: mcp:clickhouse-mcp
record_revision: 3
kind: mcp_server
name: ClickHouse MCP Server
aliases:
  - mcp-clickhouse
summary: ClickHouse's MCP server for read-only-by-default SQL analytics (list databases/tables, run queries) with opt-in write access.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - sql
  - analytics
maintainer:
  name: ClickHouse
  type: company
  url: https://clickhouse.com
external_ids:
  github_repo: ClickHouse/mcp-clickhouse
  pypi_package: mcp-clickhouse
links:
  official_site: null
  documentation: https://github.com/ClickHouse/mcp-clickhouse/blob/main/README.md
  repository: https://github.com/ClickHouse/mcp-clickhouse
  changelog: https://github.com/ClickHouse/mcp-clickhouse/releases
  security_advisories: https://github.com/ClickHouse/mcp-clickhouse/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 server code; connect to your own ClickHouse (self-hosted or Cloud) instance.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Official ClickHouse server; queries are read-only unless CLICKHOUSE_ALLOW_WRITE_ACCESS=true.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 0.10.0
  recommended_version: 0.10.0
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: '2025-02-12'
fit:
  use_when:
    - statement: Your agent needs schema discovery and analytics queries against ClickHouse via MCP.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Agents that must write/DDL by default; writes require explicitly enabling write access.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Read-only default is safe, but heavy analytical queries can still load the cluster.
      evidence_ids:
        - ev-001
relationships:
  - target_id: resource:mcp-specification
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Implements the Model Context Protocol; see the server README for transport setup.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:clickhouse
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Runs read-only-by-default SQL against a configured ClickHouse instance, with optional embedded chDB mode.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: FastMCP 4.2 requires Python 3.11 or later for this server.
    status: verified
    evidence_ids:
      - ev-004
security:
  execution_model: mixed
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - clickhouse_credentials_env
    - network_outbound_clickhouse
  trust_notes: Use a read-only ClickHouse user for analytics; only set CLICKHOUSE_ALLOW_WRITE_ACCESS=true for trusted write workflows.
evidence:
  - id: ev-001
    claim: README documents read-only-by-default queries (CLICKHOUSE_ALLOW_WRITE_ACCESS), stdio/HTTP/SSE transports, and uvx/pip installs.
    source_url: https://github.com/ClickHouse/mcp-clickhouse/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-002
    claim: GitHub repository metadata shows Apache-2.0 license for ClickHouse/mcp-clickhouse.
    source_url: https://github.com/ClickHouse/mcp-clickhouse
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://pypi.org/project/mcp-clickhouse/
    source_tier: tier2_registry_advisory
    version_scope: 0.10.0
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official ClickHouse mcp-clickhouse README states FastMCP 4.2 requires Python 3.11 or later, and mcp-clickhouse on Python 3.11+ requires FastMCP 4.2.4 or later.
    source_url: https://github.com/ClickHouse/mcp-clickhouse/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact host/credential environment variable names beyond CLICKHOUSE_ALLOW_WRITE_ACCESS were not recorded; see the README configuration section.
spec:
  transports:
    - stdio
    - streamable_http
    - sse
  read_only: true
  auth_methods:
    - env_credentials
  capabilities:
    - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: false
  install_command: uvx mcp-clickhouse
  remote_url: null
  env_vars:
    - name: CLICKHOUSE_ALLOW_WRITE_ACCESS
      required: false
      secret: false
      purpose: 'Set to true to enable write queries (default false: read-only).'
---

# ClickHouse MCP Server

## Overview
ClickHouse MCP Server (`ClickHouse/mcp-clickhouse`, PyPI `mcp-clickhouse`) gives agents ClickHouse analytics: list databases and tables, describe schemas, and run SQL queries. Queries run read-only by default (`CLICKHOUSE_ALLOW_WRITE_ACCESS=false`); write access is an explicit opt-in, and an embedded chDB mode is available via an extra.

## When to use
- Analytics exploration and schema discovery in ClickHouse from an MCP client.
- Read-only reporting agents against self-hosted or Cloud ClickHouse.

## When to avoid
- Write/DDL workflows without explicitly accepting the write-access opt-in.
- Unbounded analytical queries against production clusters without resource guardrails.

## Installation and setup
Run with uvx over stdio (connection settings via environment/flags per README):

```bash
uvx mcp-clickhouse
```

## Configuration and usage
Keep `CLICKHOUSE_ALLOW_WRITE_ACCESS` unset/false for read-only deployments; the server advertises `run_query` as read-only unless you set it to `true`. Do not append `FORMAT` clauses to queries; the server appends its own output format.

## Limitations and trade-offs
- Read-only default means DDL/DML tools are unavailable until deliberately enabled.
- Analytical queries can still impose heavy scans on the cluster.

## Security and trust
- Connect with a least-privilege, read-only ClickHouse user by default.
- Treat query results as sensitive analytics data.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents read-only-by-default queries (CLICKHOUSE_ALLOW_WRITE_ACCESS), stdio/HTTP/SSE transports, and uvx/pip installs. | github.com/ClickHouse/mcp-clickhouse/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows Apache-2.0 license for ClickHouse/mcp-clickhouse. | github.com/ClickHouse/mcp-clickhouse | 2026-12-11 |

**Unknowns:** Exact host/credential environment variable names beyond CLICKHOUSE_ALLOW_WRITE_ACCESS were not recorded; see the README configuration section.
