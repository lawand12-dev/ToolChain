---
schema_version: 2.0.0
id: mcp:linear-mcp
record_revision: 2
kind: mcp_server
name: Linear MCP Server
aliases:
- linear-mcp
- mcp.linear.app
summary: Linear's hosted remote MCP server letting agents read and update issues, projects, cycles, and documents over Streamable HTTP with OAuth 2.1 or bearer tokens.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- workflows
maintainer:
  name: Linear
  type: company
  url: https://linear.app
external_ids: {}
links:
  official_site: https://linear.app
  documentation: https://linear.app/docs/mcp
  repository: null
  changelog: null
  security_advisories: null
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: "freemium"
  summary: Requires a Linear workspace; current plan, seat, and usage terms are set by Linear and not pinned here.
  status: verified
  evidence_ids:
  - ev-001
  - ev-003
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free for everyone with unlimited members, 2 teams and 250 issues.
    - name: Basic
      price_usd_month: 10
      summary: $10 per user/month billed yearly with unlimited issues.
    - name: Business
      price_usd_month: 16
      summary: $16 per user/month billed yearly with unlimited teams and Linear Insights.
    - name: Enterprise
      price_usd_month: null
      summary: Custom annual billing with SAML, SCIM and granular admin controls; contact sales.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted-only official server at mcp.linear.app/mcp; no downloadable server package or versioned release stream.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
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
  - statement: An agent must find, create, or update Linear issues, projects, cycles, and comments through official MCP tools.
    evidence_ids:
    - ev-001
  - statement: You want a dedicated read-only surface via the /mcp/readonly endpoint or the read OAuth scope.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a self-hosted/offline MCP server binary you can pin and audit locally.
    evidence_ids:
    - ev-001
  - statement: Your workspace disables third-party OAuth apps or agents must not mutate issues.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Hosted Streamable HTTP removes deployment work, but there is no version stream to pin and the deprecated SSE endpoint should be avoided for new setups.
    evidence_ids:
    - ev-001
relationships:
- target_id: resource:mcp-specification
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: Streamable HTTP is the primary transport; SSE remains only as a deprecated fallback.
  status: verified
  evidence_ids:
  - ev-001
- target_id: mcp:github-mcp-server
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both expose issue/PR project-management tools to agents; Linear MCP targets Linear workspaces, GitHub MCP targets repositories.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:cursor"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Linear's MCP documentation places the server at mcp.linear.app for AI assistants, so MCP clients such as Cursor connect to it."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - linear_workspace_oauth
  - outbound_https_linear_api
  trust_notes: Issue/comment text is untrusted input against prompt injection; prefer the readonly endpoint or read scope unless mutations are required.
evidence:
- id: ev-001
  claim: Linear's official MCP docs place the server at mcp.linear.app with Streamable HTTP, OAuth 2.1 dynamic registration, bearer/API-key auth, and a readonly endpoint.
  source_url: https://linear.app/docs/mcp
  source_tier: tier1_official_primary
  version_scope: remote
  observed_at: '2026-12-11'
- id: ev-002
  claim: Linear docs FAQ confirms Authorization Bearer tokens/API keys are accepted by the hosted MCP server in addition to interactive OAuth.
  source_url: https://linear.app/docs/mcp
  source_tier: tier1_official_primary
  version_scope: remote
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Linear pricing page lists Free at $0, Basic at $10 per user/month billed yearly, Business at $16 per user/month billed yearly, and Enterprise custom pricing.
  source_url: https://linear.app/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official pricing page states: MCP requires a Linear workspace: Free $0, Basic $10/user/month and Business $16/user/month, Enterprise annual billing, per official Linear pricing page. (accessed 2026-12-12)."
  source_url: https://linear.app/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- No OSS repository, licence grant, or versioned release stream publishes the MCP server itself (linear/linear covers SDKs, not this server).
- Workspace plan requirements and rate limits are dynamic and set by Linear.
spec:
  transports:
  - streamable_http
  - sse
  read_only: false
  auth_methods:
  - oauth2
  - bearer_token
  - api_key
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: https://mcp.linear.app/mcp
  env_vars: []
---

# Linear MCP Server

## Overview
Linear MCP Server is Linear's official hosted Model Context Protocol server. It lets MCP clients read and change issues, projects, cycles, and documents using Linear's own tool surface. The primary transport is Streamable HTTP at `https://mcp.linear.app/mcp` with OAuth 2.1 dynamic client registration; bearer OAuth tokens and Linear API keys are also accepted, and a read-only variant exists at `/mcp/readonly`.

## When to use
- An agent triaging, filing, or summarising Linear work from inside a coding session.
- Read-only issue context for agents via the dedicated readonly endpoint or `read` OAuth scope.

## When to avoid
- Self-hosted or offline setups: there is no server binary to deploy.
- Workspaces where agents must never mutate issues (use the readonly endpoint instead).

## Installation and setup
```json
{
  "mcpServers": {
    "linear": {
      "url": "https://mcp.linear.app/mcp"
    }
  }
}
```

## Configuration and usage
Connect with Streamable HTTP and complete the OAuth 2.1 flow, or pass a bearer token / read-only API key in the `Authorization` header via your client's secret storage. For read-only access use `https://mcp.linear.app/mcp/readonly`. Avoid the deprecated SSE endpoint for new setups.

## Limitations and trade-offs
- Hosted-only: no downloadable package, no pin-able version, no self-hosting.
- Write tools can mutate real project state; scope OAuth grants deliberately.

## Security and trust
- Prompt injection via issue titles/comments is a documented risk; prefer read scopes by default.
- Never embed API keys in committed MCP config.

## Version notes
Recorded honestly as `unversioned` with no `latest_stable`: Linear publishes no versioned MCP release stream (the `linear/linear` GitHub releases such as `@linear/sdk@...` version the SDKs, not this server), so no version is invented here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hosted server, transports, OAuth, readonly endpoint | linear.app/docs/mcp | 2026-12-11 |
| `ev-002` | Bearer/API-key authentication accepted | linear.app/docs/mcp FAQ | 2026-12-11 |
| `ev-003` | Linear Free, Basic, Business and Enterprise plan prices | Linear pricing | 2026-12-11 |

**Unknowns:** No OSS server release or licence; plan/rate terms dynamic.
