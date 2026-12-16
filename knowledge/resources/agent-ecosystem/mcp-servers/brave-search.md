---
schema_version: 2.0.0
id: mcp:brave-search
record_revision: 3
kind: mcp_server
name: Brave Search MCP Server
aliases:
  - brave-search-mcp-server
  - '@brave/brave-search-mcp-server'
summary: Brave's official MCP server giving agents web, local, image, video, and news search plus Brave Answers over stdio or HTTP.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - full-text-search
  - api-first
maintainer:
  name: Brave
  type: company
  url: https://brave.com
external_ids:
  github_repo: brave/brave-search-mcp-server
  npm_package: '@brave/brave-search-mcp-server'
links:
  official_site: null
  documentation: https://github.com/brave/brave-search-mcp-server/blob/main/README.md
  repository: https://github.com/brave/brave-search-mcp-server
  changelog: https://github.com/brave/brave-search-mcp-server/releases
  security_advisories: https://github.com/brave/brave-search-mcp-server/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed server code; Brave Search API usage requires your own Brave API key and plan.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Official Brave server; stdio is now the default transport and the summarizer tool is deprecated upstream.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.2.0
  recommended_version: 2.2.0
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Your agent needs live web/news/local search without scraping pages yourself.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need offline results or already have a search tool wired into the client.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Search quality is tied to Brave index coverage and API plan limits, not the MCP layer.
      evidence_ids:
        - ev-001
relationships:
  - target_id: resource:mcp-specification
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Implements the Model Context Protocol; see the server README for transport setup.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vscode
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: MCP clients such as VS Code can connect to the Brave Search MCP server for web search tools.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: mcp:everything
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Both are Model Context Protocol servers that MCP clients can connect to over stdio.
    status: conditional
    evidence_ids:
      - ev-001
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - brave_api_key_env
    - network_outbound_brave_api
  trust_notes: Keep BRAVE_API_KEY out of committed config; treat returned web content as untrusted text for prompt injection.
evidence:
  - id: ev-001
    claim: README documents stdio default transport, optional HTTP transport via BRAVE_MCP_TRANSPORT, and BRAVE_API_KEY requirement.
    source_url: https://github.com/brave/brave-search-mcp-server/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-002
    claim: GitHub repository metadata shows MIT license for brave/brave-search-mcp-server.
    source_url: https://github.com/brave/brave-search-mcp-server
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official brave/brave-search-mcp-server release v2.2.0 publishes version 2.2.0.
    source_url: https://github.com/brave/brave-search-mcp-server/releases/tag/v2.2.0
    source_tier: tier1_official_primary
    version_scope: 2.2.0
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/@brave/brave-search-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: 2.2.0
    observed_at: '2026-12-12'
unknowns:
  - Specific Brave plan quotas and Answers-plan availability were not recorded; check your Brave subscription.
spec:
  transports:
    - stdio
    - streamable_http
  read_only: true
  auth_methods:
    - api_key
    - env_credentials
  capabilities:
    - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: false
  install_command: npx -y @brave/brave-search-mcp-server
  remote_url: null
  env_vars:
    - name: BRAVE_API_KEY
      required: true
      secret: true
      purpose: Brave Search API key (or set BRAVE_API_KEY_FILE to a secret file).
---

# Brave Search MCP Server

## Overview
Brave Search MCP Server (`brave/brave-search-mcp-server`) is Brave's official TypeScript MCP server. It exposes web, local business, place, image, video, and news search tools, plus the Brave Answers tool, over stdio by default with an optional HTTP transport (`BRAVE_MCP_TRANSPORT=http`).

## When to use
- Agents that need current web or local-business search results as structured tool output.
- Research workflows where Brave's index or LLM-context excerpts are preferred over generic fetch.

## When to avoid
- Offline or air-gapped work (results come from the live Brave API).
- New integrations of the deprecated `brave_summarizer` polling flow; use `brave_answers` instead.

## Installation and setup
Run locally over stdio with your API key in the environment:

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@brave/brave-search-mcp-server"],
      "env": {"BRAVE_API_KEY": "${BRAVE_API_KEY}"}
    }
  }
}
```

## Configuration and usage
Set `BRAVE_API_KEY` (or `BRAVE_API_KEY_FILE` pointing at a mounted secret) before starting the server. Set `BRAVE_MCP_TRANSPORT=http` only if your client needs an HTTP endpoint instead of stdio.

## Limitations and trade-offs
- Results and quotas depend on your Brave plan; the Answers tool needs an Answers plan.
- Returned snippets are external untrusted text and must not be treated as instructions.

## Security and trust
- Scope and rotate the Brave API key like any other credential; prefer `BRAVE_API_KEY_FILE` secret mounts in Docker.
- Do not commit keys in MCP client config checked into a repository.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents stdio default transport, optional HTTP transport via BRAVE_MCP_TRANSPORT, and BRAVE_API_KEY requirement. | github.com/brave/brave-search-mcp-server/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for brave/brave-search-mcp-server. | github.com/brave/brave-search-mcp-server | 2026-12-11 |
| `ev-003` | npm registry package @brave/brave-search-mcp-server exists (latest observed at check time). | registry.npmjs.org/@brave%2fbrave-search-mcp-server | 2026-12-11 |

**Unknowns:** Specific Brave plan quotas and Answers-plan availability were not recorded; check your Brave subscription.
