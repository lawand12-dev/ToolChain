---
schema_version: "2.0.0"
id: mcp:intercom-mcp
record_revision: 3
kind: mcp_server
name: Intercom MCP Server
aliases: []
summary: Intercom's official remote MCP server that lets AI tools securely access conversations, contacts, companies, and Help Center articles.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
maintainer:
  name: Intercom
  type: company
  url: https://www.intercom.com
external_ids:
  github_repo: intercom/intercom-mcp-server
links:
  official_site: https://www.intercom.com/integrations/connectors/intercom-mcp-server
  documentation: https://developers.intercom.com/docs/guides/mcp
  repository: https://github.com/intercom/intercom-mcp-server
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
  summary: "Remote MCP requires an Intercom account; paid seat plans are Essential $29/seat/mo ($19 promo shown), Advanced $85/seat/mo and Expert $132/seat/mo, plus usage charges, per official pricing page."
  status: verified
  tiers:
    - name: Essential
      price_usd_month: 19
      summary: $19 per seat/month when paying annually; customer support for individuals, startups, and small businesses. Fin AI Agent costs $0.99 per outcome.
    - name: Advanced
      price_usd_month: 85
      summary: $85 per seat/month when paying annually; includes 20 free Lite seats and automation and assignment tools. Fin AI Agent costs $0.99 per outcome.
    - name: Expert
      price_usd_month: 132
      summary: $132 per seat/month when paying annually; includes 50 free Lite seats and collaboration and security features. Fin AI Agent costs $0.99 per outcome.
    - name: Fin AI Agent
      price_usd_month: null
      summary: 'Usage-only: $0.99 per outcome with an existing helpdesk; no seat costs, and a minimum monthly commitment applies (e.g. 50 outcomes).'
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official Intercom-hosted remote MCP server for US and EU hosted workspaces; AU hosted workspaces are not yet supported per Intercom docs.
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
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
  - statement: Your MCP client needs read access to Intercom conversations, contacts, and companies.
    evidence_ids:
    - ev-002
  - statement: You need to create or update Intercom Help Center articles from an AI tool through MCP.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your Intercom workspace is AU-hosted, which official Intercom docs state is not yet supported.
    evidence_ids:
    - ev-002
  - statement: Your workflow requires writing conversations through MCP tools beyond the official server's article write access.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Region support is US and EU only, and read versus write access differs by Intercom object type.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:cursor
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Intercom's MCP integration page names clients including Cursor, Claude Code, Claude Desktop, ChatGPT, and VS Code.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "mcp:hubspot-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are official MCP servers for customer data, Intercom for support conversations and HubSpot for CRM records."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "resource:mcp-specification"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Intercom's hosted MCP server implements the Model Context Protocol specification for AI-tool access to Intercom data."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - intercom_oauth_consent
  - outbound_https_intercom
  trust_notes: Intercom hosts an authenticated remote MCP server so clients never need the workspace password; still scope the authorized user and confirm article writes.
evidence:
- id: ev-001
  claim: Intercom's integration page describes its MCP server for securely accessing Intercom data through AI tools and CLIs.
  source_url: https://www.intercom.com/integrations/connectors/intercom-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Intercom developer docs describe a hosted remote MCP server with US and EU Streamable HTTP endpoints for workspace data.
  source_url: https://developers.intercom.com/docs/guides/mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Remote MCP requires an Intercom account; paid seat plans are Essential $29/seat/mo ($19 promo shown), Advanced $85/seat/mo and Expert $132/seat/mo, plus usage charges, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.intercom.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official MCP documentation repository for Intercom MCP Server maintained by Intercom: repo is named intercom-mcp-server and described as Intercom MCP Server documentation."
  source_url: https://github.com/intercom/intercom-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact per-workspace tool list and plan-gated capabilities were not pinned during this verification.
- Any Operator-credit implications for tools used through MCP were not pinned here.
spec:
  transports:
  - streamable_http
  - sse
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
  remote_url: https://mcp.intercom.com/mcp
  env_vars: []
---

# Intercom MCP Server

## Overview
The Intercom MCP Server is Intercom's official remote Model Context Protocol server, hosted by Intercom following the authenticated remote MCP specification. Compatible AI tools and CLIs query conversations, contacts, and companies, and can create or update Help Center articles, for US- or EU-hosted workspaces.

This record pins Intercom's hosted server only, not Intercom as an MCP client connecting to other apps.

## When to use
- Your MCP client needs read access to Intercom conversations, contacts, and companies.
- You need to create or update Intercom Help Center articles from an AI tool through MCP.

## When to avoid
- Your Intercom workspace is AU-hosted, which official Intercom docs state is not yet supported.
- Your workflow requires writing conversations through MCP tools beyond the official server's article write access.

## Installation and setup
No local server to run: add Intercom's remote MCP connector to your MCP client, using the endpoint for your workspace region, and authorize with OAuth.

```bash
Remote MCP connector: https://mcp.intercom.com/mcp  # US workspaces; EU uses https://mcp.eu.intercom.com/mcp
```

## Configuration and usage
Connect the client with the region-correct endpoint, discover which tools your authorized user may call, and confirm article writes before they publish changes:

```text
discover_tools  # check readable Intercom objects before enabling article-write tools
```

## Limitations and trade-offs
- Hosted-region restriction: US and EU workspaces are supported, AU hosted workspaces are not yet supported per official docs.
- Access is read for conversations, contacts, and companies, with read and write access concentrated on Help Center articles.

## Security and trust
- Intercom hosts an authenticated remote MCP server so clients never need the workspace password; still scope the authorized user and confirm article writes.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Intercom's integration page describes its MCP server for securely access | Official primary source | 2026-12-11 |
| `ev-002` | Intercom developer docs describe a hosted remote MCP server with US and  | Official docs/site | 2026-12-11 |

**Unknowns:** Exact per-workspace tool list and plan-gated capabilities were not pinned during this verification.
