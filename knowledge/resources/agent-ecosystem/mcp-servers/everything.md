---
schema_version: 2.0.0
id: mcp:everything
record_revision: 3
kind: mcp_server
name: Everything MCP Server
aliases:
  - server-everything
  - '@modelcontextprotocol/server-everything'
summary: Reference demo MCP server exercising tools, resources, prompts, and sampling to show MCP feature surface to client developers.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - reference
  - local-first
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers
  npm_package: '@modelcontextprotocol/server-everything'
  mcp_registry_name: io.github.modelcontextprotocol/server-everything
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers/blob/main/src/everything/README.md
  repository: https://github.com/modelcontextprotocol/servers/tree/main/src/everything
  changelog: https://www.npmjs.com/package/@modelcontextprotocol/server-everything
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Free reference server; monorepo license is mid-transition from MIT to Apache-2.0 for new code.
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
  note: Demo/reference server in modelcontextprotocol/servers serving both protocol eras.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.4.1
  recommended_version: 2.4.1
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You are building or testing an MCP client and need a feature-complete reference server.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: 'Production agents: this server exists to demonstrate features, not to do job work.'
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Broad demo surface (including an env-echo tool) makes it unsuitable as a standing production server.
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
  - target_id: tech:cursor
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: MCP clients such as Cursor can connect to the Everything server to exercise protocol features.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: mcp:memory
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: MCP clients can connect to both the Everything reference server and the Memory server over stdio.
    status: conditional
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - network_outbound_demo_fetch
  trust_notes: 'Demo only: the get-env tool masks credential-like values, but never run this server with real secrets in its environment.'
evidence:
  - id: ev-001
    claim: README documents the everything reference server demonstrating tools, resources, and prompts over stdio and Streamable HTTP.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/everything/README.md
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition.
    source_url: https://raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official package.json for @modelcontextprotocol/server-everything in modelcontextprotocol/servers declares version 2.4.1.
    source_url: https://raw.githubusercontent.com/modelcontextprotocol/servers/main/src/everything/package.json
    source_tier: tier1_official_primary
    version_scope: 2.4.1
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/@modelcontextprotocol/server-everything
    source_tier: tier2_registry_advisory
    version_scope: 2.4.1
    observed_at: '2026-12-12'
unknowns:
  - Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
spec:
  transports:
    - stdio
    - streamable_http
  read_only: false
  auth_methods:
    - none
  capabilities:
    - tools
    - resources
    - prompts
  blast_radius:
    filesystem: read_only
    network: arbitrary_outbound
    external_mutations: false
  install_command: npx -y @modelcontextprotocol/server-everything
  remote_url: null
  env_vars: []
---

# Everything MCP Server

## Overview
The Everything MCP Server (`modelcontextprotocol/servers/src/everything`) is the protocol's kitchen-sink demo: echo/math tools, file and gzip resources, prompts, and sampling, served over stdio and Streamable HTTP for both protocol eras. It exists to exercise client implementations.

## When to use
- Client conformance testing and protocol demos.
- Learning what tools/resources/prompts look like in practice.

## When to avoid
- Any real user workload; use the dedicated reference servers instead.
- Environments carrying real credentials: one demo tool echoes (masked) environment values.

## Installation and setup
Standard npx stdio configuration:

```json
{
  "mcpServers": {
    "everything": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-everything"]
    }
  }
}
```

## Configuration and usage
Environment variables can restrict which URLs the demo gzip-fetch tool will retrieve (see the README). Run it with a scrubbed environment even for demos.

## Limitations and trade-offs
- Feature demos are intentionally toy implementations.
- Resource/tools surface is far larger than a production server should expose by default.

## Security and trust
- Never attach real secrets to its environment; the env-echo demo tool is masked but unnecessary risk.
- Keep it behind local stdio in test setups only.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents the everything reference server demonstrating tools, resources, and prompts over stdio and Streamable HTTP. | github.com/modelcontextprotocol/servers/blob/main/src/everything/README.md | 2026-12-11 |
| `ev-002` | Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition. | raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE | 2026-12-11 |
| `ev-003` | npm package @modelcontextprotocol/server-everything latest 2.4.1 observed via registry at check time. | registry.npmjs.org/@modelcontextprotocol%2fserver-everything | 2026-12-11 |

**Unknowns:** Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
