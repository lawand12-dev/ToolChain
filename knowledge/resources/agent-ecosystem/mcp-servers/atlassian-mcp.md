---
schema_version: 2.0.0
id: mcp:atlassian-mcp
record_revision: 3
kind: mcp_server
name: Atlassian MCP Server
aliases:
- atlassian-mcp-server
- Rovo MCP Server
summary: Atlassian's official remote MCP server connecting agents to Jira, Confluence, Service Management, Bitbucket, and Compass over OAuth 2.1 or API token.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
- documentation
- code-review
maintainer:
  name: Atlassian
  type: company
  url: https://www.atlassian.com
external_ids:
  github_repo: atlassian/atlassian-mcp-server
links:
  official_site: https://support.atlassian.com/atlassian-rovo-mcp-server/docs/getting-started-with-the-atlassian-mcp-server/
  documentation: https://atlassian.github.io/atlassian-mcp-server/
  repository: https://github.com/atlassian/atlassian-mcp-server
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed official remote MCP server repository; connects to Atlassian products with OAuth 2.1 or API tokens, per official repository."
  status: verified
platforms:
- cloud
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Official remote MCP server (Rovo MCP); README recommends the v2 endpoint https://mcp.atlassian.com/v2/mcp for new setups.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agent needs Jira/Confluence/Bitbucket data in context without switching tools or pasting tickets manually.
    evidence_ids: ["ev-002"]
  - statement: Your Atlassian Cloud workspace can authorize the MCP client via OAuth 2.1 or API token.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted/local stdio server or a self-managed Atlassian Server/DC deployment with no cloud endpoint.
    evidence_ids: ["ev-002"]
  - statement: Your agent must be strictly read-only against Jira/Confluence and can never create or edit issues/pages.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Remote mutating server: read_only is false and external_mutations is true, bounded by the authenticated user''s Atlassian permissions.'
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:confluence", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Atlassian MCP tools read, write, and search Confluence pages under the signed-in user's permissions.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:cursor", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The official README describes connecting the Atlassian MCP server to Claude, ChatGPT, Cursor, VS Code, and other AI tools.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: "resource:mcp-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Atlassian MCP server exposes Jira, Confluence, and other Atlassian product tools through its remote MCP endpoint."
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["oauth2_or_api_token", "outbound_https_mcp_atlassian_com"]
  trust_notes: Authenticate as a real Atlassian user (OAuth 2.1 or API token); the server acts with that user's permissions, so least-privilege accounts and human gating matter.
evidence:
- id: ev-001
  claim: 'atlassian/atlassian-mcp-server README: official remote MCP server for Jira, Confluence, JSM, Bitbucket, Compass; v2 endpoint recommended.'
  source_url: https://github.com/atlassian/atlassian-mcp-server/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Atlassian MCP server site describes the remote server and supported products.
  source_url: https://atlassian.github.io/atlassian-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Apache-2.0 licensed official remote MCP server repository; connects to Atlassian products with OAuth 2.1 or API tokens, per official repository. (accessed 2026-12-12)."
  source_url: https://github.com/atlassian/atlassian-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "integrates_with tie to tech:confluence documented: Atlassian MCP tools read, write, and search Confluence pages under the signed-in user's permissions."
  source_url: https://github.com/atlassian/atlassian-mcp-server/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-005
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://developer.atlassian.com/cloud/rovo-mcp/changelog/). Changelog headings are dates/features only: ''9 December 2026'', ''2 November 2026 > Announcement…'
  source_url: https://developer.atlassian.com/cloud/rovo-mcp/changelog/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- The GitHub repository is Apache-2.0, but the hosted remote service itself is governed by Atlassian Cloud terms; exact service pricing was not pinned here.
- Exact latest v2 tool inventory changes over time; re-check the official docs when clients cache tool lists.
spec:
  transports: ["streamable_http"]
  read_only: false
  auth_methods: ["oauth2", "bearer_token"]
  capabilities: ["tools"]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: https://mcp.atlassian.com/v2/mcp
  env_vars: []
---

# Atlassian MCP Server

## Overview
The Atlassian MCP Server is Atlassian's official, cloud-hosted MCP bridge to Jira, Confluence, Jira Service Management, Bitbucket, Compass, Loom, and the wider Atlassian platform. It gives AI tools secure, real-time access to work data in place. New setups should use the v2 endpoint per the official README; the service is also known as the Rovo MCP server.

## When to use
- Agents that need live Jira/Confluence/Bitbucket context inside an IDE or chat client.
- Teams whose Atlassian Cloud admins can authorize MCP clients via OAuth 2.1.

## When to avoid
- Self-hosted/local-only requirements with no Atlassian Cloud remote endpoint.
- Strictly read-only agents that must never create/edit issues or pages.

## Installation and setup
No local server to install: configure your MCP client with Atlassian's remote URL and complete OAuth 2.1 (or use an API token where supported) per Atlassian's getting-started docs.

```bash
Remote MCP endpoint (v2): https://mcp.atlassian.com/v2/mcp
```

## Configuration and usage
After connecting, search/create Jira issues or read Confluence pages from your MCP client using your Atlassian permissions. Clear cached client IDs or .well-known credentials if an existing v1 connection breaks after the v2 rollout, per the README migration note.

```text
{ "mcpServers": { "atlassian": { "url": "https://mcp.atlassian.com/v2/mcp" } } }  // OAuth 2.1 in client
```

## Limitations and trade-offs
- Mutating remote server: read_only is false and external_mutations is true; actions run as the authenticated Atlassian user.
- Tool inventory evolves with v2; cached client tool lists can go stale.

## Security and trust
- Credentials: OAuth 2.1 user consent or API token, scoped to a least-privilege Atlassian account where possible.
- Blast radius: filesystem none, network allowlisted to Atlassian, external mutations true (issues/pages/comments).
- Treat ticket/page text as untrusted input; require human approval before issue transitions that trigger notifications or automation.

## Version notes
Recorded as `unversioned` with no `latest_stable`: the hosted v2 endpoint is recommended in the README, but no exact server release version was pinned during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official remote server, products, and v2 endpoint recommendation | atlassian/atlassian-mcp-server README | 2026-12-11 |
| `ev-002` | Official Atlassian MCP server documentation site | atlassian.github.io/atlassian-mcp-server | 2026-12-11 |

**Unknowns:** Hosted-service pricing/terms and the full current v2 tool list were not pinned here.
