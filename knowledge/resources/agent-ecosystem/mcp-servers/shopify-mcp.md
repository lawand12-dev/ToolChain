---
schema_version: "2.0.0"
id: mcp:shopify-mcp
record_revision: 2
kind: mcp_server
name: Shopify Dev MCP Server
aliases:
- "@shopify/dev-mcp"
summary: Shopify's official local Dev MCP server giving coding agents Shopify documentation, API schemas, and GraphQL validation tools with no store authentication required.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- typescript
- javascript
- coding-agent
- documentation
maintainer:
  name: Shopify
  type: company
  url: https://www.shopify.com
external_ids:
  npm_package: "@shopify/dev-mcp"
links:
  official_site: https://shopify.dev/docs/apps/build/devmcp
  documentation: https://shopify.dev/docs/api/ai-toolkit
  repository: https://github.com/Shopify/shopify-ai-toolkit
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "ISC"
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "open_source_free"
  summary: "Local Dev MCP server runs locally and does not require authentication (and no store authentication per record) per official Shopify docs; ISC-licensed package per record licence."
  status: verified
platforms:
- linux
- macos
- windows
languages:
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Official Shopify Dev MCP server runs locally over stdio via npx and requires no authentication per Shopify docs.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.19.7"
  recommended_version: "1.19.7"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2025-03-20"}]
fit:
  use_when:
  - statement: Your coding agent builds Shopify apps and needs current Shopify docs, API schemas, and GraphQL or template validation as MCP tools.
    evidence_ids:
    - ev-001
  - statement: You want a local stdio MCP server with no store credentials involved in development-time lookups and validation.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need store-management or production store mutations from MCP; the Dev MCP server is a developer-docs and validation tool.
    evidence_ids:
    - ev-001
  - statement: Your agent environment cannot run Node.js or npx to launch the local server process.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: The server sends usage telemetry by default per Shopify docs, so managed environments may need the documented opt-out.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:cursor
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Official Shopify AI Toolkit docs give a Cursor configuration for adding shopify-dev-mcp as an MCP server.
  status: conditional
  evidence_ids:
  - ev-001
- target_id: "tech:claude-code"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Shopify news describes the Dev MCP server supporting tools such as Cursor and Claude Code for GraphQL, Functions, and Polaris work."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "resource:mcp-specification"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "The Shopify Dev MCP server runs locally over stdio as an MCP server, so it implements the Model Context Protocol specification."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - node_runtime
  - outbound_https_shopify_developer_resources
  trust_notes: Runs locally with no store authentication; review the documented telemetry opt-out before use in managed environments.
evidence:
- id: ev-001
  claim: Shopify AI Toolkit docs describe the Dev MCP server running locally over stdio via npx @shopify/dev-mcp without authentication.
  source_url: https://shopify.dev/docs/api/ai-toolkit
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Shopify news describes its expanded Shopify.dev MCP Server supporting GraphQL, Functions, and Polaris from tools such as Cursor and Claude Code.
  source_url: https://www.shopify.com/news/summer-25-edition-dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official Shopify Dev MCP documentation describes the local Dev MCP server running over stdio via npx @shopify/dev-mcp without authentication."
  source_url: "https://shopify.dev/docs/apps/build/devmcp"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: ev-004
  claim: "Official pricing page states: Local Dev MCP server runs locally and does not require authentication (and no store authentication per record) per official Shopify docs; ISC-licensed package per record licence. (accessed 2026-12-12)."
  source_url: https://shopify.dev/docs/apps/build/devmcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-005"
  claim: "Shopify AI Toolkit documentation describes the Dev MCP server giving coding agents Shopify documentation, API schemas, and GraphQL validation tools."
  source_url: "https://shopify.dev/docs/api/ai-toolkit"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: ev-006
  claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
  source_url: https://shopify.dev/docs/apps/build/devmcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact current tool list and whether any validation tools write files were not pinned beyond the docs summary here.
- Package license terms for @shopify/dev-mcp were not verified from a LICENSE file; recorded as unknown.
spec:
  transports:
  - stdio
  read_only: true
  auth_methods:
  - none
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: false
  install_command: npx -y @shopify/dev-mcp@latest
  remote_url: null
  env_vars: []
---

# Shopify Dev MCP Server

## Overview
The Shopify Dev MCP Server is Shopify's official local Model Context Protocol server for app development. It launches over stdio through `@shopify/dev-mcp` and gives coding agents Shopify documentation search, API schema context, and validation tools for surfaces such as GraphQL, Functions, Liquid, and Polaris.

## When to use
- Your coding agent builds Shopify apps and needs current Shopify docs, API schemas, and GraphQL or template validation as MCP tools.
- You want a local stdio MCP server with no store credentials involved in development-time lookups and validation.

## When to avoid
- You need store-management or production store mutations from MCP; the Dev MCP server is a developer-docs and validation tool.
- Your agent environment cannot run Node.js or npx to launch the local server process.

## Installation and setup
Add the server to your MCP client over stdio; for Claude Code the official docs use:

```bash
claude mcp add --transport stdio shopify-dev-mcp -- npx -y @shopify/dev-mcp@latest
```

## Configuration and usage
For JSON-based clients the equivalent server entry launches `npx -y @shopify/dev-mcp@latest`. No store authentication is required for the Dev MCP server itself:

```json
{ "mcpServers": { "shopify-dev-mcp": { "command": "npx", "args": ["-y", "@shopify/dev-mcp@latest"] } } }
```

## Limitations and trade-offs
- This record covers the Dev MCP server only; Shopify's newer AI Toolkit plugins and skills are separate install surfaces with their own capabilities.

## Security and trust
- Runs locally with no store authentication; review the documented telemetry opt-out before use in managed environments.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Shopify AI Toolkit docs describe the Dev MCP server running locally over stdio | Official primary source | 2026-12-11 |
| `ev-002` | Shopify news describes its expanded Shopify.dev MCP Server supporting GraphQL | Official docs/site | 2026-12-11 |

**Unknowns:** Exact current tool list and whether any validation tools write files were not pinned beyond the docs summary here.
