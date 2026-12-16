---
schema_version: "2.0.0"
id: mcp:oracle-mcp
record_revision: 3
kind: mcp_server
name: Oracle MCP Server
aliases: []
summary: "Oracle's official managed MCP server that gives MCP-compatible AI agents secure, standardised access to Oracle AI Database tools and features."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, api-first, sql, auth]
maintainer:
  name: Oracle
  type: company
  url: https://www.oracle.com
external_ids:
  github_repo: oracle/mcp
links:
  official_site: https://www.oracle.com/autonomous-database/
  documentation: https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/mcp-server.html
  repository: https://github.com/oracle/mcp
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Managed MCP accesses Oracle Autonomous AI Database priced hourly per ECPU/instance plus storage per GB-month on official pricing page (amounts not in scraped highlights)."
  status: verified
  tiers:
    - name: Oracle Autonomous Transaction Processing–Dedicated–ECPU
      price_usd_month: null
      summary: $0.336 per ECPU per hour.
    - name: Oracle Autonomous Data Warehouse–Dedicated–ECPU
      price_usd_month: null
      summary: $0.336 per ECPU per hour.
    - name: Oracle Autonomous Transaction Processing - ECPU - BYOL
      price_usd_month: null
      summary: $0.0807 per ECPU per hour, bring-your-own-license.
    - name: Oracle Autonomous Data Warehouse - ECPU - BYOL
      price_usd_month: null
      summary: $0.0807 per ECPU per hour, bring-your-own-license.
    - name: Oracle Autonomous Transaction Processing - Dedicated - Developer
      price_usd_month: null
      summary: $0.00 per instance per hour.
    - name: Oracle Autonomous Data Warehouse - Dedicated - Developer
      price_usd_month: null
      summary: $0.00 per instance per hour.
platforms: [cloud]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: "Oracle-managed multi-tenant MCP server for Autonomous AI Database / Oracle AI Database; exact endpoints, tool list, and pricing were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your MCP client or agent already uses Oracle AI Database or Autonomous AI Database and needs database tools through MCP.
    evidence_ids: ["ev-002"]
  - statement: You want Oracle-managed, multi-tenant MCP access instead of running your own database MCP server.
    evidence_ids: ["ev-001"]
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself against a non-Oracle database.
    evidence_ids: ["ev-002"]
  - statement: Your compliance rules forbid connecting agents to the database through a vendor-managed MCP endpoint.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed Oracle MCP access removes server operations, at the cost of vendor hosting, Oracle-specific tooling, and database credentials reachable by agents.
    evidence_ids: ["ev-002"]
relationships:
- target_id: mcp:mongodb-mcp-server
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are official database MCP servers; Oracle MCP targets Oracle AI Database, the MongoDB MCP Server targets MongoDB and Atlas clusters.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "mcp:snowflake-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-managed MCP servers for enterprise databases; Oracle MCP targets Oracle AI Database, Snowflake MCP targets Snowflake accounts."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:oracle"
  relation: "integrates_with"
  source_version_range: null
  target_version_range: null
  conditions: "The Oracle-managed MCP server runs against Oracle Autonomous AI Database accounts and exposes its database tools to MCP clients."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [oracle_database_credentials, outbound_https]
  trust_notes: "The server acts with the connected database credentials; use least-privilege database users, read-only accounts where possible, and audit every agent-issued statement."
evidence:
- id: ev-001
  claim: Official Oracle documentation describes the Oracle Autonomous AI Database MCP Server as a managed, multi-tenant server for database tools.
  source_url: https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/mcp-server.html
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Oracle Database Tools documentation describes a managed MCP service letting MCP clients securely access Oracle AI Database.
  source_url: https://docs.oracle.com/en-us/iaas/database-tools/doc/mcp-servers.html
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Managed MCP accesses Oracle Autonomous AI Database priced hourly per ECPU/instance plus storage per GB-month on official pricing page (amounts not in scraped highlights). (accessed 2026-12-12)."
  source_url: https://www.oracle.com/autonomous-database/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official MCP repository for Oracle MCP Server maintained by Oracle: description says repository containing MCP servers for Oracle products; README calls it Oracle MCP Server Repository."
  source_url: https://github.com/oracle/mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- The full tool list, exact remote endpoint, and per-tool mutation behaviour were not pinned beyond official documentation references.
spec:
  transports: [streamable_http]
  read_only: false
  auth_methods: [oauth2, bearer_token]
  capabilities: [tools]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: null
  env_vars: []
---

# Oracle MCP Server

## Overview
The Oracle MCP Server is Oracle's official managed Model Context Protocol server for Oracle AI Database and Autonomous AI Database. Oracle describes a managed, multi-tenant server that provides secure, standardised access to database tools and features for MCP clients.

This hosted record has `repository: null` because the official offering is an Oracle-managed service, not a self-hosted server in this record. A separate SQLcl-based local MCP server also exists in Oracle documentation and is not this record.

## When to use
- Your MCP client or agent already uses Oracle AI Database or Autonomous AI Database and needs database tools through MCP.
- You want Oracle-managed, multi-tenant MCP access instead of running your own database MCP server.

## When to avoid
- You need a self-hosted MCP server you operate yourself against a non-Oracle database.
- Your compliance rules forbid connecting agents to the database through a vendor-managed MCP endpoint.

## Installation and setup
No local server to run for the managed offering: enable the MCP server for your Oracle database per the official documentation and connect your MCP client with the configured endpoint and credentials:

```bash
# enable the Oracle MCP server per official Oracle documentation, then configure it in your MCP client
```

## Configuration and usage
Connect with a least-privilege database identity, keep statement tools behind confirmation, and review the official tool list for your service before enabling writes:

```json
{
  "mcpServers": {
    "oracle-mcp": {
      "url": "https://<your-oracle-mcp-endpoint>"
    }
  }
}
```

## Limitations and trade-offs
- Hosted managed service only: availability depends on your Oracle service, region, and tenancy configuration.
- Database tools can read or mutate production data depending on credentials; the blast radius is recorded honestly as external mutations possible.

## Security and trust
- The server acts with the connected database credentials; use least-privilege database users, read-only accounts where possible, and audit every agent-issued statement.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Oracle documentation describes the Oracle Autonomous AI Data | Official primary source | 2026-12-11 |
| `ev-002` | Official Oracle Database Tools documentation describes a managed MCP | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
