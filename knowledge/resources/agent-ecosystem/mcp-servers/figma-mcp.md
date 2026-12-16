---
schema_version: "2.0.0"
id: mcp:figma-mcp
record_revision: 3
kind: mcp_server
name: Figma MCP Server
aliases: []
summary: Figma's official MCP server with a hosted remote endpoint and a desktop variant, giving coding agents design context and optional canvas write tools.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
- frontend
maintainer:
  name: Figma
  type: company
  url: https://www.figma.com
external_ids:
  github_repo: figma/mcp-server-guide
links:
  official_site: https://developers.figma.com/docs/figma-mcp-server/
  documentation: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/
  repository: https://github.com/figma/mcp-server-guide
  changelog: https://www.figma.com/blog/introducing-figma-mcp-server/
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "freemium"
  summary: "MCP follows Figma account/seat plan; Starter gives free limited access and Professional/Organization/Enterprise are paid seat plans, per official Figma pricing page."
  status: verified
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: Free; limited access to Figma products. Includes unlimited drafts, UI kits and templates, and 150 AI credits/day (up to 500/month).
    - name: Professional
      price_usd_month: null
      summary: 'Monthly or annual billing; per seat/month: Full $16, Dev $12, Collab $3. Includes unlimited files and projects for a single team, team-wide design libraries, and advanced Dev Mode inspection and MCP Server.'
    - name: Organization
      price_usd_month: null
      summary: 'Billed annually; per seat/month: Full $55, Dev $25, Collab $5. Includes publishing resources across teams, shared libraries and fonts, and centralized admin tools.'
    - name: Enterprise
      price_usd_month: null
      summary: 'Billed annually; per seat/month: Full $90, Dev $35, Collab $5. Includes custom team workspaces, design system theming and APIs, and SCIM seat management.'
platforms:
- cloud
- macos
- windows
languages: []
software_status:
  state: active
  replaced_by: null
  note: 'Official Figma MCP: remote hosted server at https://mcp.figma.com/mcp plus a desktop-app variant with plan/seat requirements.'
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
  - statement: Your coding agent needs official Figma design context (frames, variables, components) from a hosted remote MCP endpoint.
    evidence_ids:
    - ev-002
  - statement: Your organization/plan qualifies for the desktop MCP variant and needs local-app features.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a self-hosted/open-source Figma MCP server you operate yourself; the official offering is Figma-hosted or desktop-app based.
    evidence_ids:
    - ev-002
  - statement: Your workflow must never let an agent write to Figma canvases via MCP tools.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Remote versus desktop availability, seat/plan requirements, and rate limits are Figma-controlled and vary by plan.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:cursor
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Figma docs list Cursor among supported agentic tools that can consume the Figma MCP server.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "mcp:canva-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are official MCP servers for design tools, Figma for design-file context and Canva for searching and editing designs."
  status: "verified"
  evidence_ids: ["ev-001"]
- target_id: "mcp:miro-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are official MCP servers for visual collaboration, Figma for design files and Miro for online boards."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - figma_account_oauth_consent
  - outbound_https_mcp_figma_com
  trust_notes: 'Design files are untrusted prompt surface: scope Figma tokens/scopes, and gate any canvas-writing tools behind review; never embed personal access tokens in shared configs.'
evidence:
- id: ev-001
  claim: 'Figma developer docs describe the official Figma MCP server: a hosted remote endpoint at https://mcp.figma.com/mcp and a local desktop variant.'
  source_url: https://developers.figma.com/docs/figma-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Figma blog introducing its MCP server describes bringing Figma design context into agentic coding tools such as VS Code, Cursor, and Claude Code.
  source_url: https://www.figma.com/blog/introducing-figma-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: MCP follows Figma account/seat plan; Starter gives free limited access and Professional/Organization/Enterprise are paid seat plans, per official Figma pricing page. (accessed 2026-12-12)."
  source_url: https://www.figma.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official MCP documentation repository for Figma MCP Server maintained by Figma: repo description is a guide on how to use the Figma MCP server, with client plugin configs."
  source_url: https://github.com/figma/mcp-server-guide
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Desktop MCP transport details and exact per-plan rate limits/tool scopes were not pinned here; check current Figma developer docs.
- Figma MCP pricing is tied to Figma plans/seats and was not pinned here.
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
  remote_url: https://mcp.figma.com/mcp
  env_vars: []
---

# Figma MCP Server

## Overview
The Figma MCP Server is Figma's official Model Context Protocol server. A hosted remote endpoint (https://mcp.figma.com/mcp) serves design context to MCP clients, and a desktop-app variant runs locally through Figma desktop for qualifying plans/organizations. Tools can read design context and, in write-capable configurations, create or update canvas content.

## When to use
- Your coding agent needs official Figma design context (frames, variables, components) from a hosted remote MCP endpoint.
- Your organization/plan qualifies for the desktop MCP variant and needs local-app features.

## When to avoid
- You need a self-hosted/open-source Figma MCP server you operate yourself; the official offering is Figma-hosted or desktop-app based.
- Your workflow must never let an agent write to Figma canvases via MCP tools.

## Installation and setup
No local server to run for the remote variant: configure your MCP client with the hosted endpoint and authorize Figma access per official docs.

```bash
Remote MCP endpoint: https://mcp.figma.com/mcp
```

## Configuration and usage
Add the remote server URL to your MCP client and complete Figma authorization. The desktop variant instead runs through the Figma desktop app and has Dev/Full-seat and plan requirements per Figma docs. If you use canvas-write tools, follow Figma's guidance on accompanying skills.

```text
{ "mcpServers": { "figma": { "url": "https://mcp.figma.com/mcp" } } }
```

## Limitations and trade-offs
- Availability, rate limits, and write capability depend on plan/seat and variant; this record pins the remote Streamable HTTP endpoint only and does not claim a self-hostable server.

## Security and trust
- Design files are untrusted prompt surface: scope Figma tokens/scopes, and gate any canvas-writing tools behind review; never embed personal access tokens in shared configs.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Figma developer docs describe the official Figma MCP server: a hosted remote end | Official primary source | 2026-12-11 |
| `ev-002` | Figma blog introducing its MCP server describes bringing Figma design context in | Official docs/site | 2026-12-11 |

**Unknowns:** Desktop MCP transport details and exact per-plan rate limits/tool scopes were not pinned here; check current Figma developer docs.
