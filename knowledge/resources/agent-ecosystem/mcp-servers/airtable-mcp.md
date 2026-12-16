---
schema_version: "2.0.0"
id: mcp:airtable-mcp
record_revision: 3
kind: mcp_server
name: Airtable MCP Server
aliases: []
summary: Airtable's official MCP server that lets MCP-compatible AI tools read and write Airtable bases and records with the user's permissions.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
maintainer:
  name: Airtable
  type: company
  url: https://www.airtable.com
external_ids:
  github_repo: Airtable/airtable-mcp-cli
links:
  official_site: https://airtable.com/developers/agents/mcp/getting-started
  documentation: https://support.airtable.com/articles/9897799762-using-the-airtable-mcp-server
  repository: https://github.com/Airtable/airtable-mcp-cli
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
  summary: "Hosted MCP follows Airtable account permissions with no separate MCP price shown; Airtable has a Free plan (500 AI credits/editor/month) and paid per-seat Team/Business/Enterprise plans per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; for individuals or very small teams. Up to 5 editors, 1,000 records per base, 1 GB attachments per base, and 100 automation runs.
    - name: Team
      price_usd_month: 20
      summary: $20 per seat/month, billed annually; 50,000 records per base, 20 GB attachments per base, and 25,000 automation runs.
    - name: Business
      price_usd_month: 45
      summary: $45 per seat/month, billed annually; 125,000 records per base, 100 GB attachments per base, and 100,000 automation runs.
    - name: Enterprise Scale
      price_usd_month: null
      summary: Custom pricing; contact sales. 500,000 records per base, 1,000 GB attachments per base, and 500,000 automation runs.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official Airtable-hosted MCP server; MCP permissions mirror the connected user's Airtable permission level.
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
  - statement: Your MCP client or agent needs authorized read and write access to Airtable bases and records.
    evidence_ids:
    - ev-002
  - statement: You want Airtable-hosted MCP access that respects each user's existing Airtable permissions.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a self-hosted community Airtable MCP server you operate yourself; this record is Airtable's official server.
    evidence_ids:
    - ev-002
  - statement: Your workflow must never let an agent create or update Airtable records or bases through MCP tools.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Writes mutate real bases and are subject to standard Airtable API rate limits and batch-size limits per official support docs.
    evidence_ids:
    - ev-002
relationships:
- target_id: mcp:notion
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both expose workspace data to MCP agents; Airtable MCP covers bases and records, Notion MCP covers pages and databases.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:cursor"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Airtable's MCP documentation describes querying Airtable data through AI tools, so MCP clients such as Cursor connect to the hosted server."
  status: "conditional"
  evidence_ids: ["ev-001"]
- target_id: "mcp:asana-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are official hosted MCP servers for work-management data, Airtable for bases and tables and Asana for tasks and projects."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - airtable_oauth_consent
  - outbound_https_airtable
  trust_notes: MCP permissions mirror the user's Airtable level; connect a least-privilege user and require explicit confirmation before record or base writes.
evidence:
- id: ev-001
  claim: Airtable developer pages describe Airtable's MCP server for querying Airtable data through AI tools.
  source_url: https://airtable.com/developers/agents/mcp/getting-started
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Airtable support describes MCP permissions mirroring the user's level, with read and update access to permitted records.
  source_url: https://support.airtable.com/articles/9897799762-using-the-airtable-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted MCP follows Airtable account permissions with no separate MCP price shown; Airtable has a Free plan (500 AI credits/editor/month) and paid per-seat Team/Business/Enterprise plans per official pricing page. (accessed…"
  source_url: https://www.airtable.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official MCP CLI repository for Airtable MCP Server maintained by Airtable: repo description calls it the official Airtable CLI and README says it discovers commands from the Airtable MCP server."
  source_url: https://github.com/Airtable/airtable-mcp-cli
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact remote endpoint URL and per-client connection steps were not pinned during this verification.
- The full tool list, rate limits, and batch limits per plan were not pinned here.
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

# Airtable MCP Server

## Overview
The Airtable MCP Server is Airtable's official Model Context Protocol server. MCP-compatible AI tools connect with a user's Airtable authorization and can query bases, read and filter records, and perform permitted writes, subject to the same permission level the user holds in Airtable.

Airtable states that it maintains this official MCP server itself, distinct from independent community-built Airtable MCP servers.

## When to use
- Your MCP client or agent needs authorized read and write access to Airtable bases and records.
- You want Airtable-hosted MCP access that respects each user's existing Airtable permissions.

## When to avoid
- You need a self-hosted community Airtable MCP server you operate yourself; this record is Airtable's official server.
- Your workflow must never let an agent create or update Airtable records or bases through MCP tools.

## Installation and setup
No local server to run for the official server: add Airtable's MCP server to your MCP client and authorize with OAuth per the official docs.

```bash
Remote MCP connector: configured in your MCP client with Airtable OAuth authorization
```

## Configuration and usage
Connect the client, confirm which bases the authorized user may access, and keep create or update tools behind human confirmation:

```text
list_bases  # confirm permitted bases before enabling record-write tools
```

## Limitations and trade-offs
- Official server only: community Airtable MCP servers are separate products and are not covered by this record.
- Tool availability follows the connected user's permission level, so read-only and commenter users cannot write through MCP.

## Security and trust
- MCP permissions mirror the user's Airtable level; connect a least-privilege user and require explicit confirmation before record or base writes.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Airtable developer pages describe Airtable's MCP server for querying Air | Official primary source | 2026-12-11 |
| `ev-002` | Official Airtable support describes MCP permissions mirroring the user's | Official docs/site | 2026-12-11 |

**Unknowns:** Exact remote endpoint URL and per-client connection steps were not pinned during this verification.
