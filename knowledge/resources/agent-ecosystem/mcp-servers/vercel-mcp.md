---
schema_version: "2.0.0"
id: mcp:vercel-mcp
record_revision: 3
kind: mcp_server
name: Vercel MCP Server
aliases: []
summary: Vercel's official hosted MCP server connecting AI assistants to Vercel projects for deployment, log, project, and analytics queries via MCP clients.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
- observability
maintainer:
  name: Vercel
  type: company
  url: https://vercel.com
external_ids:
  github_repo: vercel/vercel-mcp-overview
links:
  official_site: https://vercel.com/docs/agent-resources/vercel-mcp
  documentation: https://vercel.com/docs/cli/mcp
  repository: https://github.com/vercel/vercel-mcp-overview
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
  summary: "Hosted MCP connects to Vercel projects; Hobby plan is free, Pro is paid with pay-as-you-go usage on top of included credit, Enterprise contact sales, per official Vercel pricing page."
  status: verified
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: Free; the perfect starting place for your web app.
    - name: Pro
      price_usd_month: 20
      summary: $20/month; includes $20 of usage credit, Flat Rate CDN with traffic spike protection, advanced spend management, team collaboration and free viewer seats.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; critical security, performance, observability, platform SLAs, and support.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official hosted Vercel MCP server documented under Vercel Agent Resources; `vercel mcp` CLI helps set up MCP clients.
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your MCP client/agent should query or manage Vercel projects, deployments, logs, and analytics through Vercel's official hosted MCP server.
    evidence_ids:
    - ev-002
  - statement: You want to configure supported MCP clients (Claude Code, Cursor, VS Code) using the `vercel mcp` setup flow.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself; Vercel MCP is Vercel-hosted.
    evidence_ids:
    - ev-002
  - statement: Your agent must be strictly read-only with no ability to manage projects/deployments via tools.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Hosted endpoint and account scopes are Vercel-controlled; management tools make this a mutating integration (read_only false).
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:vercel
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Vercel MCP operates on the user's Vercel account/projects documented for the Vercel platform.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "resource:mcp-specification"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Vercel MCP is a hosted remote MCP server that MCP clients connect to for Vercel project tools."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "mcp:stripe"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-hosted remote MCP servers; Vercel MCP exposes Vercel project tools, Stripe MCP exposes Stripe API tools."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - vercel_account_authorization
  - outbound_https_to_vercel_mcp
  trust_notes: Scope the authorized Vercel account/permissions minimally, review which management tools your client exposes, and never commit Vercel tokens.
evidence:
- id: ev-001
  claim: Vercel docs describe Vercel's official MCP server connecting AI tools to Vercel projects, including project management, deployment details/logs, visitor analytics, and domain checks.
  source_url: https://vercel.com/docs/agent-resources/vercel-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Vercel CLI docs describe the `vercel mcp` command that sets up MCP clients (Claude Code, Cursor, VS Code/Copilot, Claude apps) to use Vercel's hosted MCP server.
  source_url: https://vercel.com/docs/cli/mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted MCP connects to Vercel projects; Hobby plan is free, Pro is paid with pay-as-you-go usage on top of included credit, Enterprise contact sales, per official Vercel pricing page. (accessed 2026-12-12)."
  source_url: https://vercel.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official MCP documentation repository for Vercel MCP Server maintained by Vercel: description is a public overview of Vercel MCP server for the github.com/mcp directory."
  source_url: https://github.com/vercel/vercel-mcp-overview
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact current remote MCP endpoint URL and per-tool scopes were not pinned beyond official Vercel docs at verification time; recheck vercel.com/docs/agent-resources/vercel-mcp.
- Exact auth flow variant (OAuth vs token) per client was not pinned here.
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
  remote_url: https://mcp.vercel.com
  env_vars: []
---

# Vercel MCP Server

## Overview
The Vercel MCP Server is Vercel's official hosted Model Context Protocol server. It lets AI assistants search Vercel documentation and interact with Vercel projects — listing/managing projects, viewing deployment details and logs, querying visitors/analytics, and checking domains — through MCP clients.

## When to use
- Your MCP client/agent should query or manage Vercel projects, deployments, logs, and analytics through Vercel's official hosted MCP server.
- You want to configure supported MCP clients (Claude Code, Cursor, VS Code) using the `vercel mcp` setup flow.

## When to avoid
- You need a self-hosted MCP server you operate yourself; Vercel MCP is Vercel-hosted.
- Your agent must be strictly read-only with no ability to manage projects/deployments via tools.

## Installation and setup
No local server to run: use the `vercel mcp` CLI setup flow (or official docs) to configure a supported MCP client against Vercel's hosted endpoint.

```bash
vercel mcp  # setup flow per vercel.com/docs/cli/mcp
```

## Configuration and usage
Run the documented setup for your client (Claude Code, Claude desktop/web, Cursor, VS Code with Copilot), authorize the intended Vercel account/scope, and expose only the tools your workflow needs.

```text
Endpoint: https://mcp.vercel.com  # verify current URL in official Vercel MCP docs
```

## Limitations and trade-offs
- Hosted and account-scoped by Vercel; management capabilities mean read_only is false. Exact endpoint/auth details should be rechecked in current Vercel docs before rollout.

## Security and trust
- Scope the authorized Vercel account/permissions minimally, review which management tools your client exposes, and never commit Vercel tokens.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Vercel docs describe Vercel's official MCP server connecting AI tools to Vercel  | Official primary source | 2026-12-11 |
| `ev-002` | Vercel CLI docs describe the `vercel mcp` command that sets up MCP clients (Clau | Official docs/site | 2026-12-11 |

**Unknowns:** Exact current remote MCP endpoint URL and per-tool scopes were not pinned beyond official Vercel docs at verification time; recheck vercel.com/docs/agent-resources/vercel-mcp.
