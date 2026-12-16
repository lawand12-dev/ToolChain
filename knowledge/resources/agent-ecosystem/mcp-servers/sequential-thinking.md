---
schema_version: 2.0.0
id: mcp:sequential-thinking
record_revision: 3
kind: mcp_server
name: Sequential Thinking MCP Server
aliases:
  - server-sequential-thinking
  - sequentialthinking
summary: Reference MCP server providing a structured sequential-thinking tool that helps models step through complex problems.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - llm
  - local-first
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers
  npm_package: '@modelcontextprotocol/server-sequential-thinking'
  mcp_registry_name: io.github.modelcontextprotocol/server-sequential-thinking
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers/blob/main/src/sequentialthinking/README.md
  repository: https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking
  changelog: https://www.npmjs.com/package/@modelcontextprotocol/server-sequential-thinking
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
  note: Reference server in modelcontextprotocol/servers; thought history lasts for the client connection.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.2.1
  recommended_version: 2.2.1
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: A model benefits from an explicit step-by-step thinking tool for multi-step debugging or planning.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your agent already reasons well natively; the extra tool round-trips mostly add latency.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Value is prompt scaffolding, not extra model capability; results vary by underlying model.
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
    conditions: MCP clients such as Cursor can connect to the Sequential Thinking server for structured reasoning steps.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: mcp:everything
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: MCP clients can connect to both the Sequential Thinking server and the Everything reference server over stdio.
    status: conditional
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Thought logs can leak sensitive prompt content to stderr; set DISABLE_THOUGHT_LOGGING=true where logs are collected.
evidence:
  - id: ev-001
    claim: README documents the reflective problem-solving tool over stdio for both protocol eras and logs thought history per connection.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/sequentialthinking/README.md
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
    claim: Official package.json for @modelcontextprotocol/server-sequential-thinking in modelcontextprotocol/servers declares version 2.2.1.
    source_url: https://raw.githubusercontent.com/modelcontextprotocol/servers/main/src/sequentialthinking/package.json
    source_tier: tier1_official_primary
    version_scope: 2.2.1
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/@modelcontextprotocol/server-sequential-thinking
    source_tier: tier2_registry_advisory
    version_scope: 2.2.1
    observed_at: '2026-12-12'
unknowns:
  - Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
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
    network: none
    external_mutations: false
  install_command: npx -y @modelcontextprotocol/server-sequential-thinking
  remote_url: null
  env_vars:
    - name: DISABLE_THOUGHT_LOGGING
      required: false
      secret: false
      purpose: Set to true to stop logging thought content to stderr.
---

# Sequential Thinking MCP Server

## Overview
The Sequential Thinking MCP Server (`modelcontextprotocol/servers/src/sequentialthinking`) exposes one tool that lets a model record numbered thoughts, branch and revise them, and track progress on complex problems. Thought history lives only for the client connection.

## When to use
- Structured decomposition for debugging, planning, or multi-hypothesis analysis tasks.
- Clients whose models respond better with an explicit thinking-step tool.

## When to avoid
- Simple questions where native model reasoning already suffices.
- Workflows that need the thought trail persisted server-side.

## Installation and setup
Standard npx stdio configuration:

```json
{
  "mcpServers": {
    "sequential-thinking": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"]
    }
  }
}
```

## Configuration and usage
Optional environment variable `DISABLE_THOUGHT_LOGGING=true` suppresses thought logging to stderr. The server serves both protocol eras over stdio.

## Limitations and trade-offs
- No persistence beyond the connection and no external side effects by design.
- Benefit depends entirely on the calling model's instruction following.

## Security and trust
- Thought text may echo sensitive input into logs; disable logging in collected-log environments.
- No network or filesystem access is granted by this server.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents the reflective problem-solving tool over stdio for both protocol eras and logs thought history per connection. | github.com/modelcontextprotocol/servers/blob/main/src/sequentialthinking/README.md | 2026-12-11 |
| `ev-002` | Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition. | raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE | 2026-12-11 |
| `ev-003` | npm package @modelcontextprotocol/server-sequential-thinking latest 2.2.1 observed via registry at check time. | registry.npmjs.org/@modelcontextprotocol%2fserver-sequential-thinking | 2026-12-11 |

**Unknowns:** Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
