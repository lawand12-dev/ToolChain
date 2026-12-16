---
schema_version: "2.0.0"
id: mcp:miro-mcp
record_revision: 3
kind: mcp_server
name: Miro MCP Server
aliases: []
summary: "Miro's official remote MCP server that gives MCP-compatible AI agents OAuth-scoped access to read and create content on Miro boards."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, api-first, auth]
maintainer:
  name: Miro
  type: company
  url: https://miro.com
external_ids:
  github_repo: miroapp/miro-ai
links:
  official_site: https://miro.com/ai/mcp/
  documentation: https://developers.miro.com/docs/miro-mcp
  repository: https://github.com/miroapp/miro-ai
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MCP requires a Miro account; Free plan has unlimited members with 3 editable boards, Starter $8/member/month billed yearly, Business $20/member/month billed yearly and Enterprise custom, per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free for all users; includes 3 editable boards and 10 AI credits per month.
    - name: Starter
      price_usd_month: 8
      summary: $8 per member/month, billed yearly; includes unlimited boards, 25 AI credits per member/month, and 500 MCP calls per day.
    - name: Business
      price_usd_month: 20
      summary: $20 per member/month, billed yearly; includes 50 AI credits per member/month and 2,000 MCP calls per day.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing, from 30 members; includes AI credits starting from 2,500 per month, scaled by seat count, and 10,000 MCP calls per day.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Official Miro-hosted remote MCP server using OAuth 2.1; it respects existing Miro board permissions and workspace MCP controls."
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
  - statement: Your MCP client or coding agent needs to read Miro boards or create diagrams, documents, and widgets on boards.
    evidence_ids: ["ev-002"]
  - statement: You want vendor-hosted MCP access that enforces the signed-in user's existing Miro board permissions.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself; this record is Miro's official remote server.
    evidence_ids: ["ev-002"]
  - statement: Your workspace administrator has disabled MCP or restricted which agents and tools may connect.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Remote board access in one connector, at the cost of vendor hosting, OAuth consent, and workspace admin MCP controls.
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cursor", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Miro's MCP documentation says the server bridges AI agents including Cursor directly with Miro boards.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:claude-code", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Miro's MCP documentation lists Claude Code among the AI agents bridged directly with Miro boards.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "mcp:figma-mcp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official MCP servers for visual collaboration tools, Miro for boards and Figma for design files.", "status": "verified", "evidence_ids": ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [miro_oauth_consent]
  trust_notes: "The server acts with the connected user's Miro permissions; connect least-privilege accounts, let admins scope agents/tools, and audit board changes."
evidence:
- id: ev-001
  claim: Official Miro page presents Miro's MCP Server for connecting AI tools to Miro boards with OAuth-based enterprise security.
  source_url: https://miro.com/ai/mcp/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Miro MCP documentation describes the official MCP server bridging AI agents with Miro boards via OAuth 2.1 and board permissions, at https://mcp.miro.com/.
  source_url: https://developers.miro.com/docs/miro-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: MCP requires a Miro account; Free plan has unlimited members with 3 editable boards, Starter $8/member/month billed yearly, Business $20/member/month billed yearly and Enterprise custom, per official pricing page. (accessed…"
  source_url: https://miro.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "works_with tie to tech:cursor documented: Miro's MCP documentation says the server bridges AI agents including Cursor directly with Miro boards."
  source_url: https://developers.miro.com/docs/miro-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-005
  claim: "Official MCP repository for Miro MCP Server maintained by Miro: miro-ai README lists a Miro MCP Server component giving AI agents access to Miro boards."
  source_url: https://github.com/miroapp/miro-ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- The full tool list and per-tool mutation behaviour were not pinned beyond official documentation references.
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
  remote_url: https://mcp.miro.com/
  env_vars: []
---

# Miro MCP Server

## Overview
The Miro MCP Server is Miro's official remote Model Context Protocol server. It bridges MCP-compatible AI agents such as Claude, Claude Code, and Cursor with Miro boards, so agents can read board content and create or update diagrams, documents, tables, and widgets.

Miro states the server uses OAuth 2.1 and respects existing board permissions and access controls, with rate limiting against overuse. This hosted record has `repository: null` because there is no self-hosted Miro MCP server in this record.

## When to use
- Your MCP client or coding agent needs to read Miro boards or create diagrams, documents, and widgets on boards.
- You want vendor-hosted MCP access that enforces the signed-in user's existing Miro board permissions.

## When to avoid
- You need a self-hosted MCP server you operate yourself; this record is Miro's official remote server.
- Your workspace administrator has disabled MCP or restricted which agents and tools may connect.

## Installation and setup
No local server to run for the official server: add Miro's remote MCP endpoint to your MCP client and complete OAuth sign-in per the official setup page:

```bash
Remote MCP endpoint: https://mcp.miro.com/  # configured in your MCP client with Miro OAuth sign-in
```

## Configuration and usage
Connect with a user whose board permissions match the work, keep board creation/modification tools behind confirmation, and let workspace admins scope agents and tools:

```json
{
  "mcpServers": {
    "miro-mcp": {
      "url": "https://mcp.miro.com/"
    }
  }
}
```

## Limitations and trade-offs
- Hosted remote server only: workspace plan and administrator MCP settings gate availability.
- Board mutation tools can create or change visible team artefacts; review generated boards before sharing them widely.

## Security and trust
- The server acts with the connected user's Miro permissions; connect least-privilege accounts, let admins scope agents/tools, and audit board changes.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Miro page presents Miro's MCP Server for connecting AI tools t | Official primary source | 2026-12-11 |
| `ev-002` | Official Miro MCP documentation describes the official MCP server brid | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
