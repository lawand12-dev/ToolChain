---
schema_version: 2.0.0
id: mcp:mcp-redis
record_revision: 3
kind: mcp_server
name: Redis MCP Server
aliases:
  - redis-mcp-server
summary: Official Redis MCP server letting agents inspect and operate Redis data structures through natural-language-driven tools.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - nosql
  - sql
maintainer:
  name: Redis
  type: company
  url: https://redis.io
external_ids:
  github_repo: redis/mcp-redis
  pypi_package: redis-mcp-server
links:
  official_site: null
  documentation: https://github.com/redis/mcp-redis/blob/main/README.md
  repository: https://github.com/redis/mcp-redis
  changelog: https://github.com/redis/mcp-redis/releases
  security_advisories: https://github.com/redis/mcp-redis/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed server code; connect to your own Redis instance (local or cloud).
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Official Redis server; supports stdio and HTTP-style transports per README, with a read-only mode.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 0.5.1
  recommended_version: 0.5.1
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: '2025-08-20'
fit:
  use_when:
    - statement: Your agent needs to read or curate Redis keys/structures through MCP tools.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Production Redis administration better done with redis-cli and ACL-scoped users.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Tool mutations follow the connecting user's ACLs; use the allowlist/read-only controls.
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
  - target_id: tech:redis
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Operates on a Redis instance supplied via --url or REDIS_URL.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: The README Python badge requires Python 3.14+; uv python install 3.14 is shown for setup.
    status: verified
    evidence_ids:
      - ev-004
  - target_id: tech:uv
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The README runs redis-mcp-server@latest via uvx, which downloads and runs the server on the fly.
    status: verified
    evidence_ids:
      - ev-005
security:
  execution_model: mixed
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - redis_url_env
    - network_outbound_redis
  trust_notes: Connect with a least-privilege Redis ACL user (read-only for inspection) and allowlist tools per deployment.
evidence:
  - id: ev-001
    claim: README documents uvx install (redis-mcp-server@latest), REDIS_URL configuration, transports, and tool allowlisting.
    source_url: https://github.com/redis/mcp-redis/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-002
    claim: GitHub repository metadata and README badge show MIT license for redis/mcp-redis.
    source_url: https://github.com/redis/mcp-redis
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://pypi.org/project/redis-mcp-server/
    source_tier: tier2_registry_advisory
    version_scope: 0.5.1
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official redis/mcp-redis README shows a Python 3.14+ badge and uv python install 3.14 with pip install redis-mcp-server instructions.
    source_url: https://github.com/redis/mcp-redis/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official redis/mcp-redis README shows running the server with uvx redis-mcp-server@latest, so uvx downloads and runs it on the fly.
    source_url: https://github.com/redis/mcp-redis/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact read-only flag spelling across transports was not recorded; see the README configuration section.
spec:
  transports:
    - stdio
    - streamable_http
  read_only: false
  auth_methods:
    - env_credentials
  capabilities:
    - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: uvx --from redis-mcp-server@latest redis-mcp-server
  remote_url: null
  env_vars:
    - name: REDIS_URL
      required: false
      secret: true
      purpose: Redis connection URL with credentials (defaults to localhost redis://localhost:6379/0).
---

# Redis MCP Server

## Overview
Redis MCP Server (`redis/mcp-redis`, PyPI `redis-mcp-server`) is Redis's official MCP server: agents list/search keys and read or write common data structures (strings, hashes, sets, lists, sorted sets, JSON) on a configured Redis instance, run via `uvx` over stdio or HTTP-style transports with tool allowlisting (`MCP_REDIS_ALLOWED_TOOLS`).

## When to use
- Cache/data-structure inspection and curation from an agent.
- Cloud Redis (e.g. Azure Redis via REDIS_URL) operations through MCP.

## When to avoid
- Unscoped writes to production Redis from an autonomous agent.
- One-off key lookups where redis-cli is simpler.

## Installation and setup
Standard uvx stdio configuration from the README:

```json
{
  "mcpServers": {
    "redis": {
      "command": "uvx",
      "args": ["--from", "redis-mcp-server@latest", "redis-mcp-server", "--url", "redis://localhost:6379/0"]
    }
  }
}
```

## Configuration and usage
Configure the target with `--url`/`--host`/`--port`/`--password` flags or `REDIS_URL`, and restrict callable tools with `MCP_REDIS_ALLOWED_TOOLS` (plus the server's read-only options) for inspection-only deployments.

## Limitations and trade-offs
- Effective permissions are exactly the Redis ACL user's permissions.
- Blocking commands and cluster-mode specifics follow the connected instance.

## Security and trust
- Use dedicated ACL users: read-only for exploration, narrowly scoped for writes.
- Never embed production passwords in committed MCP client config.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents uvx install (redis-mcp-server@latest), REDIS_URL configuration, transports, and tool allowlisting. | github.com/redis/mcp-redis/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata and README badge show MIT license for redis/mcp-redis. | github.com/redis/mcp-redis | 2026-12-11 |

**Unknowns:** Exact read-only flag spelling across transports was not recorded; see the README configuration section.
