---
schema_version: 2.0.0
id: mcp:memory
record_revision: 3
kind: mcp_server
name: Memory MCP Server
aliases:
  - server-memory
  - '@modelcontextprotocol/server-memory'
summary: Reference MCP server persisting a knowledge graph (entities, relations, observations) as agent long-term memory over stdio.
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
  npm_package: '@modelcontextprotocol/server-memory'
  mcp_registry_name: io.github.modelcontextprotocol/server-memory
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers/blob/main/src/memory/README.md
  repository: https://github.com/modelcontextprotocol/servers/tree/main/src/memory
  changelog: https://www.npmjs.com/package/@modelcontextprotocol/server-memory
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
  note: Reference server in modelcontextprotocol/servers; serves both protocol eras on stdio.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.2.3
  recommended_version: 2.2.3
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Your agent needs persistent entities/relations memory across sessions without a hosted service.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need managed cloud memory, embeddings, or multi-user tenancy (use a hosted memory service instead).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Local JSONL graph store is simple and inspectable, but concurrent multi-writer use is out of scope.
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
    conditions: MCP clients such as VS Code can connect to the Memory server for knowledge graph memory tools.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: mcp:everything
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: MCP clients can connect to both the Memory server and the Everything reference server over stdio.
    status: conditional
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - filesystem_write_memory_file
  trust_notes: Point MEMORY_FILE_PATH at a dedicated file; anything written there is readable by the agent in later sessions.
evidence:
  - id: ev-001
    claim: README documents both protocol eras on stdio, optional streamable-HTTP mode, and the persistent memory graph store.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/memory/README.md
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
    claim: Official package.json for @modelcontextprotocol/server-memory in modelcontextprotocol/servers declares version 2.2.3.
    source_url: https://raw.githubusercontent.com/modelcontextprotocol/servers/main/src/memory/package.json
    source_tier: tier1_official_primary
    version_scope: 2.2.3
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/@modelcontextprotocol/server-memory
    source_tier: tier2_registry_advisory
    version_scope: 2.2.3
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
  blast_radius:
    filesystem: workspace_write
    network: none
    external_mutations: false
  install_command: npx -y @modelcontextprotocol/server-memory
  remote_url: null
  env_vars:
    - name: MEMORY_FILE_PATH
      required: false
      secret: false
      purpose: Path of the JSONL memory file (defaults to a file in the server directory).
---

# Memory MCP Server

## Overview
The Memory MCP Server (`modelcontextprotocol/servers/src/memory`) is the reference persistent-memory server: it stores a knowledge graph of entities, relations, and observations in a local JSONL file and exposes create/read/search tools over stdio (with an optional `--transport streamable-http` mode).

## When to use
- Giving a local coding agent durable project facts across sessions.
- Prototyping memory tooling before adopting a hosted memory service.

## When to avoid
- Shared/team memory backends; this is a single local file store.
- Storing secrets in memory files a future agent session will read back.

## Installation and setup
Standard npx stdio configuration:

```json
{
  "mcpServers": {
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"],
      "env": {"MEMORY_FILE_PATH": "/path/to/memory.jsonl"}
    }
  }
}
```

## Configuration and usage
Set `MEMORY_FILE_PATH` to a dedicated, backed-up file. The server speaks to both 2026-07-28 and 2025-era clients over stdio from the same process.

## Limitations and trade-offs
- Single-file store with no built-in multi-writer locking guarantees.
- Recall is exact text/graph retrieval, not semantic embeddings search.

## Security and trust
- Treat the memory file as agent-visible state: never persist credentials in it.
- Back up the memory file before experimental agents write to it.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents both protocol eras on stdio, optional streamable-HTTP mode, and the persistent memory graph store. | github.com/modelcontextprotocol/servers/blob/main/src/memory/README.md | 2026-12-11 |
| `ev-002` | Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition. | raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE | 2026-12-11 |
| `ev-003` | npm package @modelcontextprotocol/server-memory latest 2.2.3 observed via registry at check time. | registry.npmjs.org/@modelcontextprotocol%2fserver-memory | 2026-12-11 |

**Unknowns:** Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
