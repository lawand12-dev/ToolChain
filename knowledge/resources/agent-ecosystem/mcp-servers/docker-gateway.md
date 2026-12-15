---
schema_version: 2.0.0
id: mcp:docker-gateway
record_revision: 2
kind: mcp_server
name: Docker MCP Gateway
aliases:
- mcp-gateway
- docker mcp gateway
summary: Docker's MCP gateway that runs catalog MCP servers in isolated containers behind one endpoint with profile and secret management.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- cli-first
- containers
maintainer:
  name: Docker
  type: company
  url: https://www.docker.com
external_ids:
  github_repo: docker/mcp-gateway
links:
  official_site: null
  documentation: https://github.com/docker/mcp-gateway/blob/main/README.md
  repository: https://github.com/docker/mcp-gateway
  changelog: https://github.com/docker/mcp-gateway/releases
  security_advisories: https://github.com/docker/mcp-gateway/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed gateway code; use with Docker Desktop or Docker CE per its docs.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: Official Docker gateway for the Docker MCP Catalog; each catalog server runs in its own container.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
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
  - statement: You want one gateway fronting many catalog MCP servers with container isolation and profiles.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a single-purpose server without Docker Desktop/container machinery.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Container isolation helps, but gateway/profile configuration is an extra moving part.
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
- target_id: tech:docker
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Runs catalog MCP servers as Docker containers managed through the Docker engine.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:docker-compose"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Catalog servers fronted by the gateway run as Docker containers, which Docker Compose can also manage."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: local_code
  osv_ecosystem: Go
  openssf_scorecard: null
  permissions_required:
  - docker_socket
  - docker_desktop_secrets
  trust_notes: Catalog servers run isolated, but the gateway controls the Docker socket; keep profiles minimal and secrets in Docker Desktop secret management.
evidence:
- id: ev-001
  claim: README documents the MCP gateway run via docker mcp gateway with stdio default and sse/streaming transports, catalog profiles, and secrets handling.
  source_url: https://github.com/docker/mcp-gateway/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for docker/mcp-gateway.
  source_url: https://github.com/docker/mcp-gateway
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official docker/mcp-gateway LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/docker/mcp-gateway/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- No version was recorded during verification; Docker Desktop bundles gateway releases on its own cadence.
spec:
  transports:
  - stdio
  - streamable_http
  - sse
  read_only: false
  auth_methods:
  - local_session
  capabilities:
  - tools
  blast_radius:
    filesystem: host_write
    network: allowlisted_api
    external_mutations: true
  install_command: docker mcp gateway run
  remote_url: null
  env_vars: []
---

# Docker MCP Gateway

## Overview
Docker MCP Gateway (`docker/mcp-gateway`) is the runtime behind Docker Desktop's MCP Toolkit: it discovers servers from OCI catalogs (default image `mcp/docker-mcp-catalog`), runs each local server in an isolated container, applies profiles, and serves clients over stdio or streaming transports. It also works standalone with Docker CE/WSL2.

## When to use
- Serving multiple Docker-catalog MCP servers behind one gateway with secrets kept out of client configs.
- Teams standardizing MCP server lifecycle through catalog profiles.

## When to avoid
- Bare-metal/no-Docker environments, or a single server you can run directly with npx/uvx.
- WSL2/containerized setups until the README's profiles prerequisite is enabled.

## Installation and setup
With Docker Desktop, the gateway is the `docker mcp` CLI plugin; standalone, build/run from the repo. Typical stdio startup:

```bash
docker mcp gateway run --port 8080 --transport streaming
```

## Configuration and usage
Manage catalogs and profiles with `docker mcp catalog` commands; secrets are injected by the gateway from Docker Desktop's secrets management rather than environment variables in client config. Use `--transport streaming` (or sse) when one gateway should serve multiple clients.

## Limitations and trade-offs
- Powerful mediation layer means mis-scoped profiles can expose many servers at once.
- Profiles must be explicitly enabled outside Docker Desktop.

## Security and trust
- Grant servers only the catalog/profile entries a client needs.
- Keep credentials in Docker secrets management, never in MCP client JSON.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents the MCP gateway run via docker mcp gateway with stdio default and sse/streaming transports, catalog profiles, and secrets handling. | github.com/docker/mcp-gateway/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for docker/mcp-gateway. | github.com/docker/mcp-gateway | 2026-12-11 |

**Unknowns:** No version was recorded during verification; Docker Desktop bundles gateway releases on its own cadence.
