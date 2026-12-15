---
schema_version: "2.0.0"
id: tech:arcade
record_revision: 3
kind: cloud_service
name: Arcade.dev
aliases: []
summary: "Tool-use platform that gives AI agents secure, authenticated access to external services and actions through managed tool infrastructure."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [managed-saas, api-first, mcp, auth, extensible]
maintainer:
  name: Arcade
  type: company
  url: https://arcade.dev
external_ids:
  github_repo: ArcadeAI/arcade-ai
links:
  official_site: https://arcade.dev
  documentation: https://docs.arcade.dev
  repository: https://github.com/ArcadeAI/arcade-ai
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0 plan with 2,000 tool calls/month; Team is $25/month platform fee plus $0.01 per tool call, Enterprise uses annual bundles, per official Arcade pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per month; $0 platform fee, with 2,000 tool calls per month. Fully managed on Arcade Cloud; community support on Discord and GitHub.
    - name: Team
      price_usd_month: 25
      summary: $25 per month platform fee, plus usage; tool calls cost $0.01 each. Fully managed on Arcade Cloud; next-business-day email support.
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom platform pricing includes annual bundles of tool calls, with discounted rates for additional calls as usage scales. Flexible deployment options; 24/7 SLA-backed support, dedicated FDE and account team, and SSO, RBAC, audit logs, and '
platforms: [cloud]
languages: ["Python", "TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: "Hosted agent tool platform with open-source SDKs; exact hosted pricing and tool catalogue limits were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: Your agents need authenticated actions in external SaaS tools without hand-building OAuth and credential handling per integration.
    evidence_ids: ["ev-002"]
  - statement: You want managed tool infrastructure (including MCP-compatible tool access) instead of self-hosting every integration.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Tool credentials and actions must never leave infrastructure you operate; Arcade's hosted tools are vendor-operated.
    evidence_ids: ["ev-002"]
  - statement: You only need read-only access to one API that you can call directly with your own client.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed auth and tool execution simplify agent integrations, at the cost of vendor-hosted credential handling and per-use pricing you must check.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:composio
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both give agents managed access to external tools; Arcade and Composio differ in tool catalogue, auth model, and SDK surface.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "resource:mcp-specification"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Arcade documentation describes exposing Arcade tools through an MCP server for agent clients."
  status: "verified"
  evidence_ids: ["ev-002"]
- target_id: "tech:langchain"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Arcade documentation describes using Arcade tools from LangChain applications."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [arcade_api_key, user_oauth_consents, outbound_https]
  trust_notes: "Tools act on connected user accounts; connect least-privilege users, review granted scopes, and require confirmation before consequential actions."
evidence:
- id: ev-001
  claim: ArcadeAI/arcade-ai is MIT licensed and provides Arcade's open-source SDKs for agent tool use.
  source_url: https://github.com/ArcadeAI/arcade-ai/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Arcade documentation describes giving agents secure access to tools and external services with managed authorization.
  source_url: https://docs.arcade.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free $0 plan with 2,000 tool calls/month; Team is $25/month platform fee plus $0.01 per tool call, Enterprise uses annual bundles, per official Arcade pricing page. (accessed 2026-12-12)."
  source_url: https://www.arcade.dev/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact hosted pricing, plan limits, and the current tool catalogue were not pinned during this verification.
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [rest_http, sdk]
  auth_methods: [api_key, oauth2]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Arcade.dev

## Overview
Arcade.dev is a tool-use platform for AI agents. It provides managed, authenticated access to external services so agents can perform actions such as sending mail or updating records with per-user OAuth consent, instead of every application hand-building credential handling per integration.

This record pins Arcade's hosted tool platform and its open-source SDKs. Self-hosted MCP servers and direct API clients are alternatives when you operate the integrations yourself.

## When to use
- Your agents need authenticated actions in external SaaS tools without hand-building OAuth and credential handling per integration.
- You want managed tool infrastructure (including MCP-compatible tool access) instead of self-hosting every integration.

## When to avoid
- Tool credentials and actions must never leave infrastructure you operate; Arcade's hosted tools are vendor-operated.
- You only need read-only access to one API that you can call directly with your own client.

## Installation and setup
No tool server to run for the hosted platform: create an Arcade account, and install its SDK in your agent application if you call it from code:

```bash
pip install arcade-ai  # Python SDK; see official docs for other SDKs
```

## Configuration and usage
Connect the user's authorized tools, then let the agent call only the tools and accounts you granted:

```text
execute_tool(tool_name, user_id)  # via Arcade SDK/API with user consent per official docs
```

## Limitations and trade-offs
- Hosted platform: pricing, plan limits, and tool availability were not pinned here, and credential handling is vendor-operated.
- The MIT licence recorded here covers the open-source SDK repository, not the hosted service terms.

## Security and trust
- Tools act on connected user accounts; connect least-privilege users, review granted scopes, and require confirmation before consequential actions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ArcadeAI/arcade-ai is MIT licensed and provides Arcade's open-source SDK | Official primary source | 2026-12-11 |
| `ev-002` | Official Arcade documentation describes giving agents secure access to t | Official primary source | 2026-12-11 |

**Unknowns:** Exact hosted pricing, plan limits, and the current tool catalogue were not pinned during this verification.
