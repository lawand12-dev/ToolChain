---
schema_version: "2.0.0"
id: mcp:snowflake-mcp
record_revision: 2
kind: mcp_server
name: Snowflake MCP Server
aliases: []
summary: "Snowflake's official managed MCP server that lets AI agents securely query Snowflake accounts and invoke configured Cortex tools through MCP."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, sql, analytics, auth]
maintainer:
  name: Snowflake
  type: company
  url: https://www.snowflake.com
external_ids: {}
links:
  official_site: https://www.snowflake.com/en/product/ai/
  documentation: https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Managed MCP runs on Snowflake consumption-based pricing: pay only for storage/compute used, with Optimized Storage list price $23.00/TB/month, per official Snowflake pricing page."
  status: verified
  tiers:
    - name: Standard
      price_usd_month: null
      summary: $2.00 per credit (USD); entry-level offering providing access to core functionality.
    - name: Enterprise
      price_usd_month: null
      summary: $3.00 per credit (USD); for high-growth, large-scale customers.
    - name: Business Critical
      price_usd_month: null
      summary: $4.00 per credit (USD); functionality for highly regulated industries handling sensitive data.
    - name: Virtual Private Snowflake
      price_usd_month: null
      summary: Contact sales; includes Business Critical Edition features in a separate, isolated Snowflake environment.
platforms: [cloud]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: "Snowflake-managed MCP server (general availability announced in Snowflake release notes, Nov 2025); exact per-account endpoints and pricing were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agents need to retrieve data from a Snowflake account or invoke Cortex Analyst, Cortex Search, or custom tools through MCP.
    evidence_ids: ["ev-002"]
  - statement: You want a Snowflake-managed MCP endpoint with OAuth authentication and role-based access control instead of self-hosting a server.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself against a non-Snowflake database.
    evidence_ids: ["ev-002"]
  - statement: Your governance rules forbid exposing account tools to external MCP clients, even with RBAC.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed in-account MCP removes separate server infrastructure, at the cost of Snowflake-specific configuration, roles, and credit-based usage.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:snowflake
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: The Snowflake-managed MCP server runs against a Snowflake account and serves its configured Cortex and SQL tools to MCP clients.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "mcp:oracle-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-managed database MCP servers; Snowflake MCP targets Snowflake accounts, Oracle MCP targets Oracle AI Database."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "resource:mcp-specification"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The Snowflake-managed MCP server exposes account tools to MCP clients over standard MCP transports."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [snowflake_oauth, outbound_https]
  trust_notes: "MCP clients act under Snowflake roles; apply least-privilege RBAC per tool, keep SQL execution tools scoped, and audit agent queries against your account policies."
evidence:
- id: ev-001
  claim: Official Snowflake documentation describes the Snowflake-managed MCP server letting agents securely retrieve data from Snowflake accounts.
  source_url: https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Snowflake documentation describes configuring Cortex Analyst, Cortex Search, Cortex Agents, custom tools, and SQL execution as MCP tools with OAuth and RBAC.
  source_url: https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Managed MCP runs on Snowflake consumption-based pricing: pay only for storage/compute used, with Optimized Storage list price $23.00/TB/month, per official Snowflake pricing page. (accessed 2026-12-12)."
  source_url: https://www.snowflake.com/en/pricing-options/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Per-account endpoint URLs and the full tool list depend on account configuration and were not pinned here.
spec:
  transports: [streamable_http]
  read_only: false
  auth_methods: [oauth2]
  capabilities: [tools]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: null
  env_vars: []
---

# Snowflake MCP Server

## Overview
The Snowflake MCP Server is Snowflake's official managed Model Context Protocol server. It lets AI agents securely retrieve data from Snowflake accounts without deploying separate MCP infrastructure, serving configured Cortex Analyst, Cortex Search, and Cortex Agents tools, custom tools, and SQL execution over a standard MCP interface.

Snowflake states the managed server uses Snowflake OAuth by default (with optional external OAuth) and role-based access control for tool discovery and invocation. This hosted record has `repository: null` because there is no self-hosted Snowflake MCP server in this record.

## When to use
- Your agents need to retrieve data from a Snowflake account or invoke Cortex Analyst, Cortex Search, or custom tools through MCP.
- You want a Snowflake-managed MCP endpoint with OAuth authentication and role-based access control instead of self-hosting a server.

## When to avoid
- You need a self-hosted MCP server you operate yourself against a non-Snowflake database.
- Your governance rules forbid exposing account tools to external MCP clients, even with RBAC.

## Installation and setup
No server to deploy: configure a managed MCP server in your Snowflake account per the official docs, then connect your MCP client to its account-specific endpoint with OAuth:

```bash
# configure the managed MCP server in Snowflake, then add its endpoint to your MCP client with OAuth sign-in
```

## Configuration and usage
Grant only the roles each tool needs, expose only the Cortex/custom tools the agent should call, and keep SQL execution behind your account policies:

```json
{
  "mcpServers": {
    "snowflake-mcp": {
      "url": "https://<account_URL>/api/v2/databases/{database}/schemas/{schema}/mcp-servers/{name}"
    }
  }
}
```

## Limitations and trade-offs
- Account-configured managed endpoint only: tool availability follows your Snowflake account, roles, and Cortex entitlements.
- SQL execution tools can mutate data under the connected role, so the blast radius is recorded honestly as external mutations possible.

## Security and trust
- MCP clients act under Snowflake roles; apply least-privilege RBAC per tool, keep SQL execution tools scoped, and audit agent queries against your account policies.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Snowflake documentation describes the Snowflake-managed MCP | Official primary source | 2026-12-11 |
| `ev-002` | Official Snowflake documentation describes configuring Cortex Analyst | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
