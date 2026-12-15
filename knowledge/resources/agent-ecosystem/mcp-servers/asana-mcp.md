---
schema_version: "2.0.0"
id: mcp:asana-mcp
record_revision: 2
kind: mcp_server
name: Asana MCP Server
aliases: []
summary: Asana's official MCP V2 server that lets MCP-compatible clients access the Asana Work Graph, including tasks and projects, over Streamable HTTP.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
maintainer:
  name: Asana
  type: company
  url: https://asana.com
external_ids: {}
links:
  official_site: https://developers.asana.com/docs/mcp-server
  documentation: https://developers.asana.com/docs/using-asanas-mcp-server
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "freemium"
  summary: "Hosted MCP requires an Asana account; Starter is $10.99/user/month billed annually ($13.49 billed monthly), with Advanced/Enterprise above, per official Asana pricing page."
  status: verified
  tiers:
    - name: Personal
      price_usd_month: 0
      summary: Free forever; for one or two people, with a 2-user limit.
    - name: Starter
      price_usd_month: 13.49
      summary: $13.49 per user per month billed monthly, or $10.99 per user per month billed annually; no user seat limits.
    - name: Advanced
      price_usd_month: 30.49
      summary: $30.49 per user per month billed monthly, or $24.99 per user per month billed annually; includes everything in Starter plus unlimited portfolios, goals, and resource management.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. For organizations scaling work across departments, with security features including SAML authentication and user provisioning (SCIM).
    - name: Enterprise+
      price_usd_month: null
      summary: Custom pricing; contact sales. Shown as a plan option for advanced security and compliance; no fixed monthly price is listed.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official Asana MCP V2 server at https://mcp.asana.com/v2/mcp; the separate Command MCP server is not this record.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your MCP client or agent needs authorized access to the Asana Work Graph, including tasks and projects.
    evidence_ids:
    - ev-002
  - statement: You want Asana-hosted MCP access over Streamable HTTP instead of running your own Asana connector.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need the separate Asana Command MCP server for Command Teamspaces, tickets, and releases; that is a different endpoint.
    evidence_ids:
    - ev-002
  - statement: Your workspace has blocked the MCP app, so users cannot authorize the connection until an admin unblocks it.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Asana runs both a main Work Graph MCP server and a separate Command MCP server; tools and endpoints differ between them.
    evidence_ids:
    - ev-002
relationships:
- target_id: mcp:linear-mcp
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both expose project and task data to MCP agents; Asana MCP covers the Asana Work Graph, Linear MCP covers Linear issues.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:cursor"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Asana's MCP documentation describes accessing the Asana Work Graph from AI assistants, so MCP clients such as Cursor connect to the hosted server."
  status: "conditional"
  evidence_ids: ["ev-001"]
- target_id: "mcp:airtable-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are official hosted MCP servers for work-management data, Asana for tasks and projects and Airtable for bases and tables."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - asana_oauth_consent
  - outbound_https_asana
  trust_notes: Authorize a least-privilege Asana user, respect workspace app-management blocks, and require explicit confirmation before agents create or update tasks.
evidence:
- id: ev-001
  claim: Asana developer docs describe Asana's MCP server for accessing the Asana Work Graph from AI assistants and MCP clients.
  source_url: https://developers.asana.com/docs/mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Asana docs state the Asana MCP V2 server is available at https://mcp.asana.com/v2/mcp over Streamable HTTP.
  source_url: https://developers.asana.com/docs/using-asanas-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted MCP requires an Asana account; Starter is $10.99/user/month billed annually ($13.49 billed monthly), with Advanced/Enterprise above, per official Asana pricing page. (accessed 2026-12-12)."
  source_url: https://asana.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact V2 tool reference per client and plan was not pinned during this verification.
- Workspace admin app-block behaviour and any MCP-specific pricing were not pinned here.
spec:
  transports:
  - streamable_http
  read_only: false
  auth_methods:
  - oauth2
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: https://mcp.asana.com/v2/mcp
  env_vars: []
---

# Asana MCP Server

## Overview
The Asana MCP Server is Asana's official Model Context Protocol server in its V2 form. MCP-compatible clients connect over Streamable HTTP to https://mcp.asana.com/v2/mcp and access the Asana Work Graph, including tasks and projects, with the authorized user's Asana access.

Asana also offers a separate Command MCP server at a different endpoint for Command Teamspaces, tickets, and releases; that variant is not this record.

## When to use
- Your MCP client or agent needs authorized access to the Asana Work Graph, including tasks and projects.
- You want Asana-hosted MCP access over Streamable HTTP instead of running your own Asana connector.

## When to avoid
- You need the separate Asana Command MCP server for Command Teamspaces, tickets, and releases; that is a different endpoint.
- Your workspace has blocked the MCP app, so users cannot authorize the connection until an admin unblocks it.

## Installation and setup
No local server to run: register or select the Asana MCP app in your MCP client, connect to the V2 endpoint, and authorize with OAuth.

```bash
Remote MCP connector: https://mcp.asana.com/v2/mcp  # Streamable HTTP, authorized per Asana docs
```

## Configuration and usage
Connect the client, check the client is not blocked by workspace app management, and gate task-creating or updating tools behind confirmation:

```text
discover_tools  # check Work Graph tools available to the authorized Asana user
```

## Limitations and trade-offs
- Two official Asana MCP variants exist; this record pins only the main V2 Work Graph server, not the Command server.
- A workspace admin block on the MCP app prevents authorization until the app is unblocked, per official docs.

## Security and trust
- Authorize a least-privilege Asana user, respect workspace app-management blocks, and require explicit confirmation before agents create or update tasks.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Asana developer docs describe Asana's MCP server for accessing the Asana | Official primary source | 2026-12-11 |
| `ev-002` | Official Asana docs state the Asana MCP V2 server is available at https: | Official docs/site | 2026-12-11 |

**Unknowns:** Exact V2 tool reference per client and plan was not pinned during this verification.
