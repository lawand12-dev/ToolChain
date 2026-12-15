---
schema_version: "2.0.0"
id: mcp:salesforce-mcp
record_revision: 2
kind: mcp_server
name: Salesforce MCP Server
aliases:
- Salesforce Hosted MCP Servers
summary: Salesforce's official hosted MCP servers that let MCP-compatible clients access authorized Salesforce org data and automation through governed per-user OAuth.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
maintainer:
  name: Salesforce
  type: company
  url: https://www.salesforce.com
external_ids: {}
links:
  official_site: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/overview
  documentation: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html
  repository: https://github.com/forcedotcom/mcp-hosted
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "paid"
  summary: "Hosted MCP requires a Salesforce org; most Salesforce subscriptions are paid annually in advance, Starter may be monthly or annual after a free trial, per official pricing page."
  status: verified
  tiers:
    - name: Max and Agentforce 1 Editions
      price_usd_month: null
      summary: 'Included agent actions: 12,500 per user per month; allowance pooled across licensed users and resets monthly.'
    - name: Core and Advanced
      price_usd_month: null
      summary: 'Included agent actions: 5,000 per user per month; allowance pooled across licensed users and resets monthly.'
    - name: Enterprise and Unlimited
      price_usd_month: null
      summary: 'Included agent actions: 500 per user per month; allowance pooled across licensed users and resets monthly.'
    - name: Starter and Pro Suite
      price_usd_month: null
      summary: 'Included agent actions: 200 per user per month; allowance pooled across licensed users and resets monthly.'
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official Salesforce Hosted MCP Servers are disabled by default and must be activated by an org administrator.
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
  - statement: Your MCP client needs governed access to Salesforce org data for the authorized user without operating connector infrastructure.
    evidence_ids:
    - ev-002
  - statement: You want standard Salesforce MCP servers whose calls still respect object permissions, field security, and sharing rules.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a self-hosted open-source Salesforce MCP server; the official offering is Salesforce-hosted per org.
    evidence_ids:
    - ev-002
  - statement: Your workflow must never let an agent mutate org records or run broader platform tools through MCP.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Available standard servers and tool sets depend on org edition, activation choices, and user permissions.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:cursor
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Salesforce hosted MCP documentation names compatible clients including Claude, ChatGPT, Cursor, and custom agents.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "resource:mcp-specification"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Salesforce Hosted MCP Servers are remote MCP servers that authorized clients reach over standard MCP transports."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "mcp:snowflake-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-hosted remote MCP offerings; Salesforce serves org data with per-user OAuth, Snowflake serves account data and Cortex tools."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - salesforce_org_oauth_consent
  - outbound_https_salesforce
  trust_notes: Servers are off until an administrator enables them; start with read-only servers and the least-privilege user for any mutating tools.
evidence:
- id: ev-001
  claim: Salesforce developer docs describe hosted MCP servers with built-in authentication and authorization over Salesforce data.
  source_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/overview
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Salesforce hosted MCP guide describes compatible clients connecting per-user OAuth to act on behalf of authorized users.
  source_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted MCP requires a Salesforce org; most Salesforce subscriptions are paid annually in advance, Starter may be monthly or annual after a free trial, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.salesforce.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact endpoint URLs, transport details, and per-org server catalogue were not pinned here.
- Edition or license entitlements required for each standard server were not pinned here.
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
  remote_url: null
  env_vars: []
---

# Salesforce MCP Server

## Overview
Salesforce Hosted MCP Servers are Salesforce's official Model Context Protocol offering. An administrator activates servers inside a Salesforce org, and MCP-compatible clients then connect with per-user OAuth 2.0 so agents act with that user's Salesforce permissions over org data and automation.

## When to use
- Your MCP client needs governed access to Salesforce org data for the authorized user without operating connector infrastructure.
- You want standard Salesforce MCP servers whose calls still respect object permissions, field security, and sharing rules.

## When to avoid
- You need a self-hosted open-source Salesforce MCP server; the official offering is Salesforce-hosted per org.
- Your workflow must never let an agent mutate org records or run broader platform tools through MCP.

## Installation and setup
No local server to run: in Salesforce Setup open MCP Servers, activate the servers your team needs, create any required external client app, then connect your MCP client:

```bash
Remote MCP: activate servers in Salesforce Setup, then authorize the client per-user with OAuth
```

## Configuration and usage
Configure the MCP client with your org's hosted server endpoint and complete the browser OAuth flow as the target user. Prefer read-only standard servers until write access is explicitly approved:

```text
Per-user OAuth 2.0 with PKCE is used; Salesforce permissions apply to every tool call
```

## Limitations and trade-offs
- This record covers Salesforce's hosted standard servers as a family; tool sets differ per server and org, so discovery against your own org is required.

## Security and trust
- Servers are off until an administrator enables them; start with read-only servers and the least-privilege user for any mutating tools.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Salesforce developer docs describe hosted MCP servers with built-in authenticat | Official primary source | 2026-12-11 |
| `ev-002` | Salesforce hosted MCP guide describes compatible clients connecting per-user O | Official docs/site | 2026-12-11 |

**Unknowns:** Exact endpoint URLs, transport details, and per-org server catalogue were not pinned here.
