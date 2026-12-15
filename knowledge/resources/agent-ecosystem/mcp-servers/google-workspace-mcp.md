---
schema_version: "2.0.0"
id: mcp:google-workspace-mcp
record_revision: 2
kind: mcp_server
name: Google Workspace MCP Servers
aliases: []
summary: Google's official hosted MCP servers for Workspace services such as Gmail, Drive, Calendar, and Docs, exposed as remote endpoints with per-service tool references.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- api-first
- auth
- documentation
maintainer:
  name: Google
  type: company
  url: https://workspace.google.com
external_ids: {}
links:
  official_site: https://developers.google.com/workspace/guides/configure-mcp-servers
  documentation: https://developers.google.com/workspace/guides/mcp-server-tools
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "paid"
  summary: "Hosted Workspace MCP requires a paid Google Workspace plan; Starter/Standard/Plus/Enterprise are billed monthly in USD with a 14-day trial, per official pricing page."
  status: verified
  tiers:
    - name: Starter
      price_usd_month: 7
      summary: $7 per user/month, billed monthly; 30 GB pooled storage per person, 100 meeting participants, and maximum 300 users.
    - name: Standard
      price_usd_month: 14
      summary: $14 per user/month, billed monthly; 2 TB pooled storage per person, 150 meeting participants, and maximum 300 users.
    - name: Plus
      price_usd_month: 22
      summary: $22 per user/month, billed monthly; 5 TB pooled storage per person, 500 meeting participants, and maximum 300 users.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. 5 TB pooled storage per person or upgrade for more, 1,000 meeting participants, with no minimum or maximum user limit.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: 'Official Google Workspace MCP servers: per-service hosted remote endpoints listed in Google''s Workspace MCP configuration guide.'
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
  - statement: Your MCP client/agent needs official Google Workspace tools (for example Gmail, Drive, Calendar, Docs) via Google's hosted remote endpoints.
    evidence_ids:
    - ev-002
  - statement: Your organization can authorize the required Google account scopes for the specific Workspace services used.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a single self-hosted MCP server you operate yourself; Workspace MCP servers are Google-hosted per service.
    evidence_ids:
    - ev-002
  - statement: Your agent must be strictly read-only with no ability to send mail, edit files, or mutate Workspace data.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Per-service endpoints and OAuth scopes multiply authorization surface; write tools make this mutating (read_only false overall).
    evidence_ids:
    - ev-002
relationships:
  - {"target_id": "mcp:notion", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official hosted MCP servers for workspace knowledge, Google Workspace MCP for Gmail, Drive, Docs and Calendar and Notion MCP for pages and databases.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:cursor", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Google's Workspace MCP guides describe connecting AI tools to Workspace MCP servers, so MCP clients such as Cursor connect to them.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "resource:mcp-specification", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Google Workspace MCP servers implement the Model Context Protocol specification for agent tool access.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - google_workspace_oauth_consent
  - per_service_workspace_scopes
  - outbound_https_to_google_mcp_endpoints
  trust_notes: Grant least-privilege per-service OAuth scopes, separate read vs write agents where possible, and treat Workspace content as untrusted prompt surface.
evidence:
- id: ev-001
  claim: Google developer docs list each supported Google Workspace MCP server with its setup guide, remote MCP endpoint URL, and generated tool reference.
  source_url: https://developers.google.com/workspace/guides/configure-mcp-servers
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Google developer docs provide a consolidated reference of tools across the generally available Google Workspace MCP servers/toolsets.
  source_url: https://developers.google.com/workspace/guides/mcp-server-tools
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted Workspace MCP requires a paid Google Workspace plan; Starter/Standard/Plus/Enterprise are billed monthly in USD with a 14-day trial, per official pricing page. (accessed 2026-12-12)."
  source_url: https://workspace.google.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "alternative_to tie to mcp:notion documented: Both are official hosted MCP servers for workspace knowledge, Google Workspace MCP for Gmail, Drive, Docs and Calendar and Notion MCP for pages and databases."
  source_url: https://developers.google.com/workspace/guides/configure-mcp-servers
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact per-service endpoint URLs, tool lists, and required OAuth scopes change per service; use Google's current configure/tool-reference guides.
- google/mcp GitHub repository lists official Google MCP servers but is not itself the hosted Workspace endpoint; repository link recorded as null for this hosted record.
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

# Google Workspace MCP Servers

## Overview
Google Workspace MCP Servers are Google's official hosted Model Context Protocol servers for Workspace services. Google documents each supported server with its own remote MCP endpoint, setup guide, and generated tool reference, covering toolsets across services such as Gmail, Drive, Calendar, and Docs.

## When to use
- Your MCP client/agent needs official Google Workspace tools (for example Gmail, Drive, Calendar, Docs) via Google's hosted remote endpoints.
- Your organization can authorize the required Google account scopes for the specific Workspace services used.

## When to avoid
- You need a single self-hosted MCP server you operate yourself; Workspace MCP servers are Google-hosted per service.
- Your agent must be strictly read-only with no ability to send mail, edit files, or mutate Workspace data.

## Installation and setup
No local server to run: pick the per-service Workspace MCP server(s) in Google's configuration guide and register each remote endpoint in your MCP client.

```bash
# Per-service remote endpoints: developers.google.com/workspace/guides/configure-mcp-servers
```

## Configuration and usage
For each Workspace service, follow its official setup guide, complete OAuth consent with least-privilege scopes, and add the remote endpoint to your MCP client. Toolsets differ per service (mail, files, calendar, docs, etc.).

```text
Each Workspace MCP server has its own remote endpoint URL (see Google's configure guide)
```

## Limitations and trade-offs
- Google-hosted per service (no single self-hosted server claimed here) and workspace data is sensitive: scope OAuth grants carefully and assume write tools exist.

## Security and trust
- Grant least-privilege per-service OAuth scopes, separate read vs write agents where possible, and treat Workspace content as untrusted prompt surface.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Google developer docs list each supported Google Workspace MCP server with its s | Official primary source | 2026-12-11 |
| `ev-002` | Google developer docs provide a consolidated reference of tools across the gener | Official docs/site | 2026-12-11 |

**Unknowns:** Exact per-service endpoint URLs, tool lists, and required OAuth scopes change per service; use Google's current configure/tool-reference guides.
