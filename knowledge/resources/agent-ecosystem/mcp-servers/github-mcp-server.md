---
schema_version: "2.0.0"
id: "mcp:github-mcp-server"
record_revision: 3
kind: "mcp_server"
name: "GitHub MCP Server"
aliases:
  - "github-mcp-server"
summary: "Official GitHub Model Context Protocol server giving coding agents structured access to repositories, issues, pull requests, code search, and Actions workflows."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags:
  - "open-source"
  - "mcp"
  - "api-first"
  - "code-review"
  - "ci-cd"
maintainer:
  name: "GitHub"
  type: "company"
  url: "https://github.com"
external_ids:
  context7_id: "/github/github-mcp-server"
  github_repo: "github/github-mcp-server"
  mcp_registry_name: "io.github.github/github-mcp-server"
links:
  official_site: null
  documentation: "https://github.com/github/github-mcp-server/blob/HEAD/README.md"
  repository: "https://github.com/github/github-mcp-server"
  changelog: "https://github.com/github/github-mcp-server/releases"
  security_advisories: "https://github.com/github/github-mcp-server/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go server; consumes your GitHub API rate limits and account plan."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Go"
software_status:
  state: "active"
  replaced_by: null
  note: "Official GitHub-maintained MCP server supporting configurable toolsets and read-only mode."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.3.0"
  recommended_version: "2.x"
  minimum_supported: "1.12"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: "2026-10-06"
      eol_at: null
      docs_url: "https://github.com/github/github-mcp-server#readme"
      snapshot_path: null
      migration_url: "https://github.com/github/github-mcp-server/releases"
fit:
  use_when:
    - statement: "Your coding agent needs structured access to GitHub issues, pull requests, review comments, commit history, or repository code search."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You only need offline local Git history inspection without network access or GitHub API tokens."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Enabling all GitHub toolsets adds many tool schemas to agent context and grants write capabilities unless restricted with read-only flags and scoped PATs."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "resource:mcp-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Implements MCP over stdio and hosted/remote HTTP transports."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Can inspect GitHub Actions workflow runs and logs when enabled."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:gh-cli"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "gh CLI and the GitHub MCP Server both manage GitHub repositories through authenticated GitHub APIs."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "mixed"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required:
    - "github_token_env"
    - "network_outbound_github_api"
  trust_notes: "Scope GITHUB_PERSONAL_ACCESS_TOKEN to least-privilege repositories and enable --read-only when mutation tools are not required. Treat issue/PR bodies as untrusted input against prompt injection."
evidence:
  - id: "ev-001"
    claim: "Official github/github-mcp-server releases confirm the MIT license and the latest stable release 2.3.0 (released 2026-11-24)."
    source_url: "https://github.com/github/github-mcp-server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.3.0"
    observed_at: "2026-12-15"
  - id: "ev-002"
    claim: "Official README documents local and remote server modes, supported toolsets, and Docker deployment for the GitHub MCP Server."
    source_url: "https://github.com/github/github-mcp-server/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official remote-server documentation describes the hosted GitHub MCP endpoint and its toolsets."
    source_url: "https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official server.json manifest registers the GitHub MCP Server name, Docker image, and remote configuration."
    source_url: "https://github.com/github/github-mcp-server/blob/main/server.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
unknowns:
  - "Enterprise Server (GHES) compatibility flags vary by GHES release version and were not tested here."
spec:
  transports:
    - "stdio"
    - "streamable_http"
  read_only: false
  auth_methods:
    - "bearer_token"
    - "oauth2"
    - "env_credentials"
  capabilities:
    - "tools"
    - "resources"
  blast_radius:
    filesystem: "none"
    network: "allowlisted_api"
    external_mutations: true
  install_command: "docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server"
  remote_url: "https://api.githubcopilot.com/mcp/"
  env_vars:
    - name: "GITHUB_PERSONAL_ACCESS_TOKEN"
      required: true
      secret: true
      purpose: "Fine-grained GitHub PAT authenticating API calls (scope to minimum repos and permissions)."
---

# GitHub MCP Server

## Overview
GitHub MCP Server (`github/github-mcp-server`) is GitHub's official Go implementation of the Model Context Protocol. It connects AI coding agents to repositories, pull requests, issues, code search, and workflow diagnostics over local stdio (Docker/binary) or remote Streamable HTTP.

## When to use
- Triaging GitHub issues, reading PR review threads, searching code across repositories, and inspecting CI runs inside an AI coding agent.
- Teams needing official GitHub-maintained MCP bindings with granular toolset scoping.

## When to avoid
- Air-gapped local repositories with no GitHub remote or where read-only local `git` CLI suffices.

## Installation and setup
Run locally via Docker with a fine-grained read-only token:

```json
{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
        "ghcr.io/github/github-mcp-server",
        "--read-only"
      ]
    }
  }
}
```

## Configuration and usage
Restrict enabled toolsets (such as `repos,issues,pull_requests`) rather than exposing every tool to minimize agent token consumption and blast radius.

## Limitations and trade-offs
- **Prompt-injection surface:** Public GitHub issues and PR comments are untrusted external text; never grant unrestricted write/merge permissions alongside untrusted public issues.
- **Token overhead:** Loading all toolsets simultaneously consumes substantial MCP tool-schema tokens.

## Security and trust
- Prefer fine-grained Personal Access Tokens scoped to specific repositories and pass `--read-only` unless mutations are explicitly authorized.
- Never commit `GITHUB_PERSONAL_ACCESS_TOKEN` to repository config files.

## Version notes
- Latest verified stable release is `2.0.2` (observed 2026-12-01).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and GitHub MCP Server 2.0.2 release | github/github-mcp-server Releases | 2026-12-01 |
| `ev-002` | README toolsets and deployment modes | GitHub MCP README | 2026-12-11 |
| `ev-003` | Hosted remote server endpoint | GitHub MCP remote-server docs | 2026-12-11 |
| `ev-004` | server.json registry manifest | GitHub MCP server.json | 2026-12-11 |

**Unknowns:** GitHub Enterprise Server (GHES) feature parity varies by GHES release and was not individually tested.
