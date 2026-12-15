---
schema_version: 2.0.0
id: mcp:mongodb-mcp-server
record_revision: 2
kind: mcp_server
name: MongoDB MCP Server
aliases:
- mongodb-mcp-server
summary: Official MongoDB MCP server connecting agents to MongoDB databases and Atlas clusters for schema inspection and data operations.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- sql
- nosql
maintainer:
  name: MongoDB
  type: company
  url: https://www.mongodb.com
external_ids:
  github_repo: mongodb-js/mongodb-mcp-server
links:
  official_site: null
  documentation: https://github.com/mongodb-js/mongodb-mcp-server/blob/main/README.md
  repository: https://github.com/mongodb-js/mongodb-mcp-server
  changelog: https://github.com/mongodb-js/mongodb-mcp-server/releases
  security_advisories: https://github.com/mongodb-js/mongodb-mcp-server/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 server code; you supply MongoDB/Atlas connection credentials for your own clusters.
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
  note: Official MongoDB server under mongodb-js (candidate repo mongodb/mongodb-mcp-server does not exist; 404).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: "3.5.0"
  recommended_version: "3.5.0"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agent needs MongoDB schema exploration or data operations through MCP.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: Pure SQL workloads (use a relational MCP server) or read-only audits with mongosh access.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Write-capable tools demand read-only users or Atlas-scoped credentials for inspection tasks.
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
- target_id: tech:mongodb
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Connects agents to MongoDB databases and Atlas clusters using connection strings or Atlas API credentials.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:nodejs"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "The README documents a Node 22.13+ requirement for running the server."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - mongodb_connection_string_env
  - network_outbound_mongodb_atlas
  trust_notes: Pass connection strings via environment variables, use least-privilege database users, and prefer read-only roles for exploration.
evidence:
- id: ev-001
  claim: README documents local setup via npx mongodb-mcp-server, environment-variable credentials, and Node 22.13+ requirement.
  source_url: https://github.com/mongodb-js/mongodb-mcp-server/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub search/API metadata shows Apache-2.0 license for mongodb-js/mongodb-mcp-server.
  source_url: https://github.com/mongodb-js/mongodb-mcp-server
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
  source_url: https://github.com/mongodb-js/mongodb-mcp-server/releases/tag/v3.5.0
  source_tier: tier1_official_primary
  version_scope: "3.5.0"
  observed_at: '2026-12-12'
unknowns:
- Candidate repo mongodb/mongodb-mcp-server returned 404; the verified official repo is mongodb-js/mongodb-mcp-server.
- Exact environment variable names for each auth mode were not recorded; use the README setup flow.
spec:
  transports:
  - stdio
  read_only: false
  auth_methods:
  - env_credentials
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: npx -y mongodb-mcp-server@latest setup
  remote_url: null
  env_vars: []
---

# MongoDB MCP Server

## Overview
MongoDB MCP Server (`mongodb-js/mongodb-mcp-server`) is MongoDB's official MCP server for MongoDB databases and Atlas clusters. It runs locally via npx, inspects schemas and collections, and can perform data operations with credentials supplied through environment variables (Node 22.13+; Node 20 support is deprecated upstream).

## When to use
- Schema and collection exploration for agents working with MongoDB data.
- Atlas-managed workflows guided by the server's setup command.

## When to avoid
- Production writes with a broad connection string attached to an autonomous agent.
- Node 20 runtimes (deprecated upstream).

## Installation and setup
The README's manual local setup command:

```bash
npx -y mongodb-mcp-server@latest setup
```

## Configuration and usage
Follow the setup flow to register the server with your client, and pass connection strings/API credentials via environment variables (recommended by the README over command-line arguments). Separate managed (Atlas) and self-managed builds are published.

## Limitations and trade-offs
- Capabilities follow the privileges of the supplied MongoDB user/API key.
- Atlas-specific features need Atlas credentials, not just a local connection string.

## Security and trust
- Use least-privilege database users; read-only roles for inspection workloads.
- Keep connection strings in environment/secret stores, never in committed MCP config.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents local setup via npx mongodb-mcp-server, environment-variable credentials, and Node 22.13+ requirement. | github.com/mongodb-js/mongodb-mcp-server/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub search/API metadata shows Apache-2.0 license for mongodb-js/mongodb-mcp-server. | github.com/mongodb-js/mongodb-mcp-server | 2026-12-11 |

**Unknowns:** Candidate repo mongodb/mongodb-mcp-server returned 404; the verified official repo is mongodb-js/mongodb-mcp-server. Exact environment variable names for each auth mode were not recorded; use the README setup flow.
