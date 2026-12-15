---
schema_version: "2.0.0"
id: mcp:canva-mcp
record_revision: 2
kind: mcp_server
name: Canva MCP Server
aliases: []
summary: "Canva's official remote MCP server that gives MCP-compatible AI assistants OAuth-scoped access to search, generate, edit, and manage Canva designs."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, api-first, auth]
maintainer:
  name: Canva
  type: company
  url: https://www.canva.com
external_ids: {}
links:
  official_site: https://www.canva.com/ai-connector/
  documentation: https://www.canva.com/developers/docs
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Remote MCP requires a Canva account; Canva Free is US$0/month and Pro is US$18/month for one person, Enterprise contact sales, per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month for one person; 1 Brand Kit, 5GB cloud storage, and limited AI allowance.
    - name: Pro
      price_usd_month: 18
      summary: $18/month for one person; 5 Brand Kits, 100GB cloud storage, and high AI allowance.
    - name: Business
      price_usd_month: 25
      summary: $25/month per person; 100 Brand Kits, 500GB cloud storage, and higher AI allowance.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. Includes 1,000 Brand Kits, 1TB cloud storage, and higher AI allowance.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Official Canva-hosted remote MCP server (AI Connector) using OAuth bearer tokens; capabilities depend on the connected account and assistant."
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
  - statement: Your AI assistant needs to search Canva content or generate and edit Canva designs from chat.
    evidence_ids: ["ev-002"]
  - statement: You want Canva-hosted MCP access scoped to the connected user's designs, folders, brand kits, and templates.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself; this record is Canva's official remote server.
    evidence_ids: ["ev-002"]
  - statement: Your organisation's Canva administrator has disabled the AI connector or restricted assistant access.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Rich design generation and editing in chat, at the cost of vendor hosting, OAuth scopes including content write, and account-dependent availability.
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "mcp:figma-mcp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official MCP servers that give AI assistants access to a design tool, Canva MCP for searching and editing Canva designs and Figma MCP for design-file context and canvas tools.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:cursor", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Canva's developer documentation describes its MCP server for AI assistants, so MCP clients such as Cursor connect to it.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "mcp:miro-mcp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official MCP servers for visual collaboration tools, Canva for designs and Miro for boards.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [canva_oauth_consent]
  trust_notes: "The server acts with the connected user's Canva permissions including design/content write scopes; connect least-privilege accounts and review generated designs before sharing."
evidence:
- id: ev-001
  claim: Official Canva AI Connector page says the connector is powered by the Canva MCP Server for generating, editing, managing, and searching Canva content from AI chat.
  source_url: https://www.canva.com/ai-connector/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Canva Developers documentation describes the Canva MCP server and Dev MCP, and the published OAuth protected-resource metadata lists https://mcp.canva.com/mcp with design and folder scopes including write scopes.
  source_url: https://www.canva.com/developers/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Remote MCP requires a Canva account; Canva Free is US$0/month and Pro is US$18/month for one person, Enterprise contact sales, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.canva.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "alternative_to tie to mcp:figma-mcp documented: Both are official MCP servers that give AI assistants access to a design tool, Canva MCP for searching and editing Canva designs and Figma MCP for design-file context and canvas tools."
  source_url: https://www.canva.com/ai-connector/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- The full tool list and per-assistant capability differences were not pinned beyond official documentation references.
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
  remote_url: https://mcp.canva.com/mcp
  env_vars: []
---

# Canva MCP Server

## Overview
The Canva MCP Server is Canva's official remote Model Context Protocol server, powering the Canva AI Connector inside assistants such as ChatGPT, Claude, and Copilot. It lets an MCP-compatible assistant search and summarise Canva content and generate, edit, resize, and manage editable designs with the connected user's context.

Canva states account administrators can disable or limit access, and disconnecting removes assistant access while designs remain in Canva. This hosted record has `repository: null` because there is no self-hosted Canva MCP server in this record. Canva's separate Dev MCP for building with Canva APIs is not this design-connector record.

## When to use
- Your AI assistant needs to search Canva content or generate and edit Canva designs from chat.
- You want Canva-hosted MCP access scoped to the connected user's designs, folders, brand kits, and templates.

## When to avoid
- You need a self-hosted MCP server you operate yourself; this record is Canva's official remote server.
- Your organisation's Canva administrator has disabled the AI connector or restricted assistant access.

## Installation and setup
No local server to run for the official server: connect Canva in your AI assistant / MCP client and complete OAuth sign-in per the official connector pages:

```bash
Remote MCP endpoint: https://mcp.canva.com/mcp  # configured in your MCP client with Canva OAuth sign-in
```

## Configuration and usage
Connect the account whose designs and brand kit the task needs, keep design-creation and editing tools behind review, and disconnect assistants you no longer use:

```text
Canva OAuth consent grants scopes such as design:content:read/write per official metadata
```

## Limitations and trade-offs
- Hosted remote server only: feature availability varies by assistant, account, and administrator settings.
- Write scopes mean an assistant can create and modify designs; generated output is team-visible content, not a private sandbox.

## Security and trust
- The server acts with the connected user's Canva permissions including design/content write scopes; connect least-privilege accounts and review generated designs before sharing.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Canva AI Connector page says the connector is powered by the | Official primary source | 2026-12-11 |
| `ev-002` | Official Canva Developers documentation describes the Canva MCP server | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
