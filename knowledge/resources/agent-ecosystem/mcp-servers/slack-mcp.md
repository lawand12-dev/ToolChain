---
schema_version: 2.0.0
id: mcp:slack-mcp
record_revision: 2
kind: mcp_server
name: Slack MCP Server
aliases:
- slack-mcp-server
summary: Slack's hosted MCP server over Streamable HTTP letting agents search Slack content and send messages after admin approval and OAuth consent.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
- messaging
maintainer:
  name: Slack
  type: company
  url: https://slack.com
external_ids: {}
links:
  official_site: https://docs.slack.dev/ai/slack-mcp-server/
  documentation: https://docs.slack.dev/ai/slack-mcp-server/developing
  repository: null
  changelog: https://docs.slack.dev/changelog/2026/02/17/slack-mcp/
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted MCP requires a Slack workspace; paid plans are per user/month with $7.25 and $15 USD per user/month billed annually shown on official Slack pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; includes 90 days of message history, up to 10 apps, and 1:1 meetings and external messages.
    - name: Pro
      price_usd_month: 4.38
      summary: Per user/month when paying monthly; 50% off for 3 months, then standard monthly pricing is $8.75 per user. Unlimited message history and app integrations; group meetings and external messages.
    - name: Business+
      price_usd_month: 9
      summary: Per user/month when paying monthly; 50% off for 3 months, then standard monthly pricing is $18 per user. Includes advanced AI and Slack CRM at no extra cost; Slackbot has 15 messages per user each week, with more available through sales.
    - name: Enterprise+
      price_usd_month: null
      summary: Contact sales for pricing. Includes unlimited message history and app integrations, enterprise search, enterprise-grade AI, and enterprise administration and security features.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Official hosted Slack MCP endpoint over Streamable HTTP; workspace admins approve MCP client apps.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: Your agent needs to search Slack messages/files/users/channels or send Slack messages through an official hosted endpoint.
    evidence_ids: ["ev-002"]
  - statement: Your workspace admins can approve a registered Slack app backing the MCP client with OAuth consent.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted or stdio MCP server with no Slack workspace administration/OAuth setup.
    evidence_ids: ["ev-002"]
  - statement: Your agent only needs read-only Slack search and must never send messages or mutate workspace state.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Sending/managing content makes this a mutating integration: read_only is false and blast radius is the whole approved workspace scope of the Slack app.'
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "resource:mcp-specification", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Slack MCP authentication relies on OAuth 2.0 Authorization Server Metadata discovery per the MCP spec for MCP clients.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: "tech:slack-bolt"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Slack MCP clients connect through a registered Slack app, the same Slack app model that Bolt frameworks build against."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "mcp:github-mcp-server"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are official MCP servers exposing a platform to agents; Slack MCP covers Slack workspace content and messages while GitHub MCP covers GitHub repositories and issues."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["oauth_consent", "slack_workspace_access", "outbound_https_mcp_slack_com"]
  trust_notes: Slack supports confidential OAuth for MCP clients backed by a registered Slack app; admins approve the app, and untrusted workspace content is a prompt-injection surface.
evidence:
- id: ev-001
  claim: 'Slack docs: MCP server searches Slack and sends messages via Streamable HTTP at https://mcp.slack.com/mcp with OAuth; no SSE.'
  source_url: https://docs.slack.dev/ai/slack-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Slack Developer Docs changelog (2026-02-17) announces the Slack MCP server and Real-time Search API.
  source_url: https://docs.slack.dev/changelog/2026/02/17/slack-mcp/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted MCP requires a Slack workspace; paid plans are per user/month with $7.25 and $15 USD per user/month billed annually shown on official Slack pricing page. (accessed 2026-12-12)."
  source_url: https://slack.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "requires tie to resource:mcp-specification documented: Slack MCP authentication relies on OAuth 2.0 Authorization Server Metadata discovery per the MCP spec for MCP clients."
  source_url: https://docs.slack.dev/ai/slack-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-005
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://docs.slack.dev/changelog/2026/02/17/slack-mcp/). Slack MCP changelog announcement carries date only, no version number: ''Announcing the Slack MCP s…'
  source_url: https://docs.slack.dev/changelog/2026/02/17/slack-mcp/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- No official open-source Slack MCP server repository was confirmed (slackapi/mcp-server-slack does not resolve); this record describes Slack's hosted official endpoint only.
- Exact Slack MCP pricing/rate-limit tiers and per-tool scopes were not pinned here; check current Slack docs before rollout.
spec:
  transports: ["streamable_http"]
  read_only: false
  auth_methods: ["oauth2"]
  capabilities: ["tools"]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: https://mcp.slack.com/mcp
  env_vars: []
---

# Slack MCP Server

## Overview
The Slack MCP Server is Slack's official hosted MCP endpoint. Integrated apps can search channels, send messages, and perform other Slack actions through MCP clients, with workspace admins approving and managing MCP client integrations. Tools cover searching messages/files/users/channels, retrieving and sending messages, canvases, users, file uploads, lists, and to-dos.

## When to use
- Agents that need official Slack search/messaging tools inside an approved Slack workspace.
- MCP clients that can register/back a Slack app and complete OAuth consent per Slack docs.

## When to avoid
- Workspaces that cannot approve an MCP client Slack app or grant OAuth scopes.
- Read-only-only use cases where send/manage tools must be impossible, not merely discouraged.

## Installation and setup
There is no local install: point an MCP client that supports remote Streamable HTTP and OAuth at the hosted endpoint and complete Slack app registration/consent as documented.

```bash
Remote MCP endpoint: https://mcp.slack.com/mcp
Transport: Streamable HTTP (JSON-RPC 2.0); SSE is not supported
```

## Configuration and usage
Register a Slack app to back the MCP client (Slack docs require a fixed app ID hardcoded in the client so admins can approve/manage it), allowlist client IPs if your app requires it, and have users complete OAuth consent. Scope the app's permissions to the minimum Slack capabilities the agent needs.

```text
{ "mcpServers": { "slack": { "url": "https://mcp.slack.com/mcp" } } }  // plus OAuth/app setup per Slack docs
```

## Limitations and trade-offs
- Mutating by design: tools can send messages and manage content, so read_only is false and external_mutations is true.
- No confirmed official open-source repository — operationally this is a hosted Slack service, not a server you run.

## Security and trust
- Credentials: confidential OAuth (app client_id/client_secret) plus admin approval; never embed secrets in shared client configs.
- Blast radius: filesystem none, network allowlisted to Slack, external mutations true — constrain Slack app scopes and channel membership.
- Treat Slack message content as untrusted input against prompt injection; gate sends behind human approval for sensitive channels.

## Version notes
Recorded as `unversioned` with no `latest_stable`: this is a hosted endpoint, and no exact server version was pinned during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Streamable HTTP endpoint, tools, OAuth and admin approval | docs.slack.dev/ai/slack-mcp-server | 2026-12-11 |
| `ev-002` | Slack announces the Slack MCP server (2026-02-17) | Slack Developer Docs changelog | 2026-12-11 |

**Unknowns:** No official open-source repo was confirmed; pricing/rate limits not pinned here.
