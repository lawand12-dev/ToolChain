---
schema_version: 2.0.0
id: mcp:git
record_revision: 3
kind: mcp_server
name: Git MCP Server
aliases:
  - mcp-server-git
  - '@modelcontextprotocol/server-git'
summary: Reference MCP server exposing git repository inspection and operations (status, diff, log, branch, commit) as tools and prompts.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - git
  - local-first
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers
  pypi_package: mcp-server-git
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers/blob/main/src/git/README.md
  repository: https://github.com/modelcontextprotocol/servers/tree/main/src/git
  changelog: null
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
  - Python
software_status:
  state: active
  replaced_by: null
  note: Reference server in modelcontextprotocol/servers; runs git inside a trusted repository.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2026.12.11
  recommended_version: 2026.12.11
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2024-11-21'
    - major: '2025'
      status: unknown
      released_at: '2025-01-14'
    - major: '2026'
      status: current
      released_at: '2026-01-14'
fit:
  use_when:
    - statement: An MCP client without shell access needs structured git status, diff, log, and branch tools.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your agent already has a shell; direct git CLI is simpler and equally capable.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: 'The server follows git''s own trust model: hooks and drivers of the repository will run.'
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
  - target_id: tech:git
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The server runs Git commands on configured repositories and exposes git status, diff, and log tools through MCP.
    status: verified
    evidence_ids:
      - ev-004
  - target_id: tech:python
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: The README requires MCP Python SDK 2.x (mcp>=2.3,<3), so a Python runtime is required.
    status: verified
    evidence_ids:
      - ev-005
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - filesystem_read_write_repository
  trust_notes: Point the server only at repositories you trust as much as running git in them yourself; restrict with --repository.
evidence:
  - id: ev-001
    claim: README documents git tools and prompts over stdio, uvx/pip install, and the trusted-repository security model.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/git/README.md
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
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://pypi.org/project/mcp-server-git/
    source_tier: tier2_registry_advisory
    version_scope: 2026.12.11
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official MCP git server README says the server sets options on every Git command it runs and provides tools to read, search, and manipulate Git repositories.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/git/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official MCP git server README states it requires MCP Python SDK 2.x (mcp>=2.3,<3) and each tool is a typed Python function.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/git/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
spec:
  transports:
    - stdio
  read_only: false
  auth_methods:
    - none
  capabilities:
    - tools
    - prompts
  blast_radius:
    filesystem: workspace_write
    network: arbitrary_outbound
    external_mutations: true
  install_command: uvx mcp-server-git
  remote_url: null
  env_vars: []
---

# Git MCP Server

## Overview
The Git MCP Server (`modelcontextprotocol/servers/src/git`) wraps git for MCP clients: status, diff, log, branch, staging, and commit tools plus two prompts that embed repository changes. It runs via `uvx` or pip over stdio.

## When to use
- MCP clients (chat hosts, inspectors) that need structured git inspection without shell access.
- Review prompts that summarize uncommitted changes for the model.

## When to avoid
- Agents that already have direct shell/git access.
- Untrusted repositories: hooks, filters, and drivers in the repo will execute as git runs.

## Installation and setup
Run with uvx against a specific repository:

```json
{
  "mcpServers": {
    "git": {
      "command": "uvx",
      "args": ["mcp-server-git", "--repository", "/path/to/repo"]
    }
  }
}
```

## Configuration and usage
`--repository` limits which repository a tool call may name. Per the README security model, the repository itself is trusted: its hooks, filters, LFS and signing settings run just as they would for your own git commands.

## Limitations and trade-offs
- No sandboxing of hostile repository content; argument validation only defends against the model, not the repo.
- Remote operations can reach arbitrary git remotes the repo is configured with.

## Security and trust
- Only attach trusted repositories; never point it at a freshly cloned untrusted tree.
- Prefer read-oriented workflows and review commits before pushing.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents git tools and prompts over stdio, uvx/pip install, and the trusted-repository security model. | github.com/modelcontextprotocol/servers/blob/main/src/git/README.md | 2026-12-11 |
| `ev-002` | Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition. | raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE | 2026-12-11 |

**Unknowns:** Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
