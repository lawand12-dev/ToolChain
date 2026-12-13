---
schema_version: "2.0.0"
id: "mcp:filesystem"
record_revision: 1
kind: "mcp_server"
name: "Filesystem MCP Server"
aliases:
  - "@modelcontextprotocol/server-filesystem"
  - "MCP Filesystem Server"
summary: "Reference MCP server confined to explicitly allowed directories for agent file read/write, search, and metadata over stdio."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags:
  - "mcp"
  - "open-source"
  - "local-first"
  - "cli-first"
maintainer:
  name: "Model Context Protocol (LF Projects)"
  type: "foundation"
  url: "https://modelcontextprotocol.io"
external_ids:
  github_repo: "modelcontextprotocol/servers"
  npm_package: "@modelcontextprotocol/server-filesystem"
  purl: "pkg:npm/%40modelcontextprotocol/server-filesystem"
  mcp_registry_name: "io.github.modelcontextprotocol/server-filesystem"
links:
  official_site: "https://modelcontextprotocol.io"
  documentation: "https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md"
  repository: "https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem"
  changelog: "https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Free reference server; the MCP project LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
languages:
  - "TypeScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Actively released 2.x line serving both 2026-07-28 and 2025-era stdio clients; requires Node >=24."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.4.3"
  recommended_version: "2.4.3"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "An MCP client without built-in file tools needs confined read/write/search over explicitly allowed directories."
      evidence_ids:
        - "ev-002"
    - statement: "You want a local-first reference server that refuses to start outside valid UTF-8 allowed directories."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your agent already has native filesystem tools (Claude Code, Codex) and gains nothing from this bridge."
      evidence_ids:
        - "ev-002"
    - statement: "You need network or process execution tools; this server deliberately touches only allowed dirs."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Confinement is command-line allowlisting only; symlink and path validation rejects non-UTF-8 directory arguments."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "resource:mcp-specification"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Implements MCP over stdio for both 2026-07-28 and 2025-era clients."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: ">=24"
    target_version_range: null
    conditions: "Package engines require Node >=24 and runs via npx stdio."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "mcp:oraios-serena"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Serena is the code-aware local alternative; Filesystem MCP exposes raw confined file operations."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "filesystem_read"
    - "filesystem_write"
  trust_notes: "Pass only the minimum directories, prefer --read-only-dir for reference trees, and never allow home directories wholesale."
evidence:
  - id: "ev-001"
    claim: "Monorepo LICENSE states transition from MIT to Apache-2.0, with new code under Apache-2.0."
    source_url: "https://raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "2.4.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README documents allowed-directory confinement, read/write tools, --read-only flags, and stdio protocol eras."
    source_url: "https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "package.json shows name @modelcontextprotocol/server-filesystem version 2.4.3 and engines node >=24."
    source_url: "https://raw.githubusercontent.com/modelcontextprotocol/servers/main/src/filesystem/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.4.3"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "npm registry latest for @modelcontextprotocol/server-filesystem is 2.4.3 pointing at the LICENSE file."
    source_url: "https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem"
    source_tier: "tier1_official_primary"
    version_scope: "2.4.3"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
    source_url: https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:minimatch for mcp:filesystem: npm registry dependencies of @modelcontextprotocol/server-filesystem@2.4.3: minimatch ^11.0.8 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fserver-filesystem).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fserver-filesystem
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:zod for mcp:filesystem: npm registry dependencies of @modelcontextprotocol/server-filesystem@2.4.3: zod ^4.2.0 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fserver-filesystem).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fserver-filesystem
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "License transition means some older contributions remain MIT; per-file headers may differ from the Apache-2.0 headline."
spec:
  transports:
    - "stdio"
  read_only: false
  auth_methods:
    - "none"
  capabilities:
    - "tools"
  blast_radius:
    filesystem: "workspace_write"
    network: "none"
    external_mutations: false
  install_command: "npx -y @modelcontextprotocol/server-filesystem@2.4.3 /path/to/allowed/dir"
  remote_url: null
  env_vars: []
---

# Filesystem MCP Server

## Overview
The Filesystem MCP Server is the reference MCP server for local file operations: read/write files, create/list/delete directories, move files, search, and metadata, strictly inside directories passed on the command line. It serves both protocol eras on stdio (2026-07-28 `server/discover` clients and 2025-era `initialize` clients), requires Node >=24, and supports `--read-only`, `--read-only-dir`, and `--confine-roots` options.

## When to use
- MCP clients (inspectors, chat hosts, custom agents) that need confined file tools without bespoke code.
- Sandboxed agent setups where the allowlist itself is the security boundary.

## When to avoid
- Claude Code/Codex-class agents that already have native filesystem tools.
- Allowlisting broad trees like `$HOME`: the server can write anywhere inside allowed dirs.

## Installation and setup
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem@2.4.3",
        "/path/to/allowed/project",
        "--read-only-dir",
        "/path/to/reference/trees"
      ]
    }
  }
}
```

## Configuration and usage
Directory access control is by command-line arguments (the recommended method on every protocol version); each directory must remain valid UTF-8 after absolutization and symlink resolution or the server refuses to start. Roots-based runtime replacement is a deprecated 2025-era convenience.

## Limitations and trade-offs
- No network, process, or git tools by design; pair with other servers for those.
- Write access is all-or-nothing per directory unless you split read-only dirs.
- License is mid-transition (MIT to Apache-2.0), so audit per-file headers for strict compliance needs.

## Security and trust
- Allowlist the minimum project directories; use `--read-only-dir` for reference material.
- Remember credentials stored inside allowed dirs are readable by the agent.

## Version notes
- `2.4.3` is the latest verified npm release (verified 2026-12-11 via package.json and npm registry).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT-to-Apache-2.0 license transition | Monorepo LICENSE | 2026-12-11 |
| `ev-002` | Allowed dirs, tools, read-only flags | Filesystem README | 2026-12-11 |
| `ev-003` | Version 2.4.3, Node >=24 | package.json raw | 2026-12-11 |
| `ev-004` | npm latest 2.4.3 | npm registry | 2026-12-11 |

**Unknowns:** License transition means some older contributions remain MIT; per-file headers may differ from the Apache-2.0 headline.
