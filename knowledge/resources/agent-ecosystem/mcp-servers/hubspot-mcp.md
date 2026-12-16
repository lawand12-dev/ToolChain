---
schema_version: "2.0.0"
id: mcp:hubspot-mcp
record_revision: 3
kind: mcp_server
name: HubSpot MCP Server
aliases: []
summary: HubSpot's official remote MCP server that lets MCP-compatible agents read and write authorized HubSpot CRM records such as contacts, companies, and deals.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
maintainer:
  name: HubSpot
  type: company
  url: https://www.hubspot.com
external_ids:
  github_repo: HubSpot/mcp-server
links:
  official_site: https://developers.hubspot.com/ai-tools/mcp
  documentation: https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server
  repository: https://github.com/HubSpot/mcp-server
  changelog: https://developers.hubspot.com/changelog/mcp-server-beta
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "freemium"
  summary: "Remote MCP requires a HubSpot account; Marketing Hub pricing shows Free tools, Starter $7/mo, Professional $800/mo and Enterprise $3,600/mo in official table."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; for up to 2 users, with no credit card required.
    - name: Starter
      price_usd_month: 7
      summary: Starts at $7/mo/seat with annual billing or $20/mo/seat with monthly billing; includes 500 HubSpot Credits and 1,000 marketing contacts.
    - name: Professional
      price_usd_month: 800
      summary: 'Starts at $800/mo with annual commitment or $890/mo with monthly billing; includes 3 Core Seats, additional seats from $45/mo, 3,000 HubSpot Credits, and 2,000 marketing contacts. Required one-time onboarding fee: $3,000.'
    - name: Enterprise
      price_usd_month: 3600
      summary: 'Starts at $3,600/mo; includes 5 Core Seats, additional seats from $75/mo, 5,000 HubSpot Credits, and 10,000 marketing contacts. Required one-time onboarding fee: $7,000.'
    - name: HubSpot AEO
      price_usd_month: 50
      summary: $50/mo, or $45/mo with annual payment; tracks 25 prompts across 3 answer engines daily, with additional prompts available for purchase.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official HubSpot remote MCP server in public beta per HubSpot changelog; tool availability varies by subscription and permissions.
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
  - statement: Your MCP client or agent needs authorized read and write access to HubSpot CRM contacts, companies, deals, and engagements.
    evidence_ids:
    - ev-002
  - statement: You want HubSpot-hosted remote MCP access instead of running and securing your own CRM connector server.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a self-hosted open-source HubSpot MCP server you operate yourself; the official CRM server is HubSpot-hosted.
    evidence_ids:
    - ev-002
  - statement: Your workflow must never let an agent create or update production CRM records through MCP tools.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Tool availability varies by HubSpot subscription, user permissions, and connector, so discovery calls are needed per account.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:cursor
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: HubSpot's MCP announcement names clients such as Cursor and Claude for the remote HubSpot MCP server.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "mcp:salesforce-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are official MCP servers for CRM data, HubSpot for its CRM records and Salesforce for Salesforce customer data."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "resource:mcp-specification"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "HubSpot's remote MCP server implements the Model Context Protocol specification for AI-tool access to CRM records."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - hubspot_account_oauth_consent
  - outbound_https_hubspot
  trust_notes: CRM tools mutate production records; connect a least-privilege HubSpot user and require explicit confirmation before writes.
evidence:
- id: ev-001
  claim: HubSpot developer pages describe two official MCP servers including a remote server for CRM access by AI tools.
  source_url: https://developers.hubspot.com/ai-tools/mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: HubSpot remote MCP documentation describes a publicly hosted endpoint that can read, write, and update CRM records.
  source_url: https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Remote MCP requires a HubSpot account; Marketing Hub pricing shows Free tools, Starter $7/mo, Professional $800/mo and Enterprise $3,600/mo in official table. (accessed 2026-12-12)."
  source_url: https://www.hubspot.com/pricing/marketing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official MCP repository for HubSpot MCP Server maintained by HubSpot: GitHub repo description is MCP Server for HubSpot under the HubSpot org."
  source_url: https://github.com/HubSpot/mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact remote endpoint URL per connector and transport details were not pinned here.
- Per-subscription tool availability, scopes, and any MCP pricing were not pinned here.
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

# HubSpot MCP Server

## Overview
The HubSpot MCP Server is HubSpot's official remote Model Context Protocol server for its CRM. MCP-compatible agents connect to the HubSpot-hosted endpoint with an authorized HubSpot account and can read, create, and update records such as contacts, companies, deals, and tickets.

## When to use
- Your MCP client or agent needs authorized read and write access to HubSpot CRM contacts, companies, deals, and engagements.
- You want HubSpot-hosted remote MCP access instead of running and securing your own CRM connector server.

## When to avoid
- You need a self-hosted open-source HubSpot MCP server you operate yourself; the official CRM server is HubSpot-hosted.
- Your workflow must never let an agent create or update production CRM records through MCP tools.

## Installation and setup
No local server to run for the remote variant: add the HubSpot remote MCP connector to your MCP client and authorize the HubSpot account per official docs.

```bash
Remote MCP connector: configured in your MCP client with HubSpot authorization
```

## Configuration and usage
Connect the client, run the server's schema-discovery tool to see which object types your user may read or write, and keep write tools behind human confirmation:

```text
discover_hubspot_schema  # check readable and writable object types before configuring tools
```

## Limitations and trade-offs
- Availability, tool sets, and required subscriptions vary by HubSpot account and connector; this record pins the official remote CRM server only.

## Security and trust
- CRM tools mutate production records; connect a least-privilege HubSpot user and require explicit confirmation before writes.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | HubSpot developer pages describe two official MCP servers including a remote s | Official primary source | 2026-12-11 |
| `ev-002` | HubSpot remote MCP documentation describes a publicly hosted endpoint that ca | Official docs/site | 2026-12-11 |

**Unknowns:** Exact remote endpoint URL per connector and transport details were not pinned here.
