---
schema_version: "2.0.0"
id: tech:composio
record_revision: 2
kind: framework
name: Composio
aliases:
- ComposioHQ/composio
summary: Tool-use framework and integration platform that gives LLM agents authenticated access to external apps and services through managed tool calls.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- typescript
- python
- agent-framework
- api-first
- auth
- mcp
maintainer:
  name: Composio
  type: company
  url: https://composio.dev
external_ids:
  context7_id: "/ComposioHQ/composio"
  github_repo: ComposioHQ/composio
links:
  official_site: https://composio.dev
  documentation: https://docs.composio.dev
  repository: https://github.com/ComposioHQ/composio
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source SDKs are free to run locally; hosted Composio platform usage terms are separate.
  status: verified
platforms:
- linux
- macos
- windows
- cloud
languages:
- TypeScript
- Python
software_status:
  state: active
  replaced_by: null
  note: SDK plus hosted integration platform; exact hosted pricing and tool catalogue size were not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: Your agent needs authenticated tool access to many external apps without building each OAuth integration yourself.
    evidence_ids:
    - ev-002
  - statement: You want framework-ready tools or generated MCP servers over third-party services for your agent stack.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Tool calls must execute entirely inside your own infrastructure with no hosted integration layer involved.
    evidence_ids:
    - ev-002
  - statement: You only need one or two stable API integrations that a small hand-written client covers better.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Managed integrations speed development but make tool availability, scopes, and pricing partly vendor-controlled.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langchain
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Composio provides tool definitions and authenticated execution that LangChain agents can call alongside their other tools.
  status: conditional
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - composio_api_key
  - third_party_oauth_connections
  trust_notes: Connected accounts grant real third-party access; scope connections per user, review tool scopes, and revoke unused connections.
evidence:
- id: ev-001
  claim: ComposioHQ/composio is licensed under MIT and provides the Composio agent tooling SDKs.
  source_url: https://github.com/ComposioHQ/composio/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Composio documentation describes connecting agents to external apps with managed authentication and tool execution.
  source_url: https://docs.composio.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: Repository README describes Composio as giving AI agents 2000+ pre-authenticated toolkits, per-user sessions, authentication, triggers, and a sandbox.
  source_url: https://github.com/ComposioHQ/composio/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
- id: ev-004
  claim: Quickstart documentation describes building an agent that chooses Composio tools at runtime, connecting apps via Connect Link, and using COMPOSIO_API_KEY.
  source_url: https://docs.composio.dev/docs/quickstart
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Hosted platform pricing, plan limits, and current tool counts were not pinned here.
spec:
  domain: tool_use_framework
  primary_languages:
  - TypeScript
  - Python
  rendering_or_execution_model: SDK plus hosted integration layer executing authenticated third-party tool calls for agents
  install_command: npm install @composio/core
  routing_model: null
  deployment_targets:
  - local
  - cloud
  built_in_capabilities:
  - tool_integration
  - authentication
  - mcp_servers
  starter_cli: null
---

# Composio

## Overview
Composio is a tool-use framework and integration platform for LLM agents. Its SDKs and hosted layer connect agents to external applications with managed authentication, normalized tool definitions, and execution, and can expose those tools to frameworks or MCP clients.

## When to use
- Your agent needs authenticated tool access to many external apps without building each OAuth integration yourself.
- You want framework-ready tools or generated MCP servers over third-party services for your agent stack.

## When to avoid
- Tool calls must execute entirely inside your own infrastructure with no hosted integration layer involved.
- You only need one or two stable API integrations that a small hand-written client covers better.

## Installation and setup
```bash
npm install @composio/core
```

## Configuration and usage
Create a Composio API key and a user connection for each third-party account your agent may act on, fetch the scoped tools, and pass them to your agent framework:

```text
COMPOSIO_API_KEY is provided through environment config; connections are authorized per user
```

## Limitations and trade-offs
- Convenience trades against vendor control of tool availability and scopes, so pin tool versions and audit consequential actions.

## Security and trust
- Connected accounts grant real third-party access; scope connections per user, review tool scopes, and revoke unused connections.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ComposioHQ/composio is licensed under MIT and provides the Composio agent tool | Official primary source | 2026-12-11 |
| `ev-002` | Official Composio documentation describes connecting agents to external apps w | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
