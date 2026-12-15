---
schema_version: 2.0.0
id: mcp:huggingface-mcp
record_revision: 2
kind: mcp_server
name: Hugging Face MCP Server
aliases:
- hf-mcp-server
summary: Hugging Face's remote MCP server giving agents Hub search, model/dataset/space discovery, and token-scoped write and Jobs tools.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- managed-saas
- api-first
maintainer:
  name: Hugging Face
  type: company
  url: https://huggingface.co
external_ids:
  github_repo: huggingface/hf-mcp-server
links:
  official_site: https://huggingface.co
  documentation: https://github.com/huggingface/hf-mcp-server/blob/main/README.md
  repository: https://github.com/huggingface/hf-mcp-server
  changelog: https://github.com/huggingface/hf-mcp-server/releases
  security_advisories: https://github.com/huggingface/hf-mcp-server/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed server code; remote endpoint is operated by Hugging Face and tool scope follows your HF token.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- cloud
- linux
- macos
- windows
languages:
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Hosted remote server at huggingface.co/mcp plus open server code; anonymous callers get read-only discovery.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: "0.5.7"
  recommended_version: "0.5.7"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agent needs Hub model/dataset/space search or token-scoped Hub actions via MCP.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: Offline model work with local files only; use local Hub caches instead.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Anonymous scope is read-only discovery; write/Jobs tools need an authenticated token.
    evidence_ids:
    - ev-001
relationships:
- target_id: resource:mcp-specification
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Remote Streamable HTTP MCP server at https://huggingface.co/mcp.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:huggingface-hub"
  relation: "integrates_with"
  source_version_range: null
  target_version_range: null
  conditions: "The hosted endpoint exposes Hugging Face Hub repositories, models, and Jobs tools to MCP clients."
  status: "verified"
  evidence_ids: ["ev-001"]
- target_id: "tech:cursor"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The server README documents Cursor install URLs for connecting Cursor to the hosted endpoint at huggingface.co/mcp."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - huggingface_token_oauth
  - network_outbound_huggingface
  trust_notes: Use a scoped HF token (read-only where possible); authenticated tokens can create repos and run Jobs.
evidence:
- id: ev-001
  claim: README documents the hosted endpoint https://huggingface.co/mcp, login-based install URLs, and token-scoped tools including write, repo creation, and Jobs.
  source_url: https://github.com/huggingface/hf-mcp-server/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for huggingface/hf-mcp-server.
  source_url: https://github.com/huggingface/hf-mcp-server
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
  source_url: https://github.com/huggingface/hf-mcp-server/releases/tag/v0.5.7
  source_tier: tier1_official_primary
  version_scope: "0.5.7"
  observed_at: '2026-12-12'
unknowns:
- Local self-hosting details beyond the hosted endpoint and Claude connector flows were not recorded.
spec:
  transports:
  - streamable_http
  read_only: false
  auth_methods:
  - oauth2
  - api_key
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: claude mcp add hf-mcp-server -t http https://huggingface.co/mcp?login
  remote_url: https://huggingface.co/mcp
  env_vars: []
---

# Hugging Face MCP Server

## Overview
Hugging Face MCP Server (`huggingface/hf-mcp-server`) is Hugging Face's remote MCP endpoint at `https://huggingface.co/mcp`: Hub-wide model/dataset/Space discovery for anonymous callers, and, with a login token, write tools, repository creation, and Jobs. The server code is MIT-licensed and also runs locally for development.

## When to use
- Finding and inspecting Hub models, datasets, and Spaces from inside an agent.
- Token-scoped Hub actions (create repo, run Jobs) through MCP tools.

## When to avoid
- Air-gapped workflows (endpoint is hosted by Hugging Face).
- Handing a broad write token to an unattended agent.

## Installation and setup
Add the remote HTTP server (login flow shown for Claude Code):

```bash
claude mcp add hf-mcp-server -t http https://huggingface.co/mcp?login
```

## Configuration and usage
Authenticate with your Hugging Face account via the `?login` URL or a scoped access token; installed tools then follow that token's permissions. Equivalent one-click installers exist for Cursor, VS Code, and Gemini CLI per the README.

## Limitations and trade-offs
- Anonymous access is discovery-only by design.
- Hosted endpoint availability and rate limits are Hugging Face's, not yours.

## Security and trust
- Prefer read-scoped tokens; grant write/Jobs scopes only to trusted agents.
- Revoke tokens that were used in shared demo environments.

## Version notes
Recorded as `unversioned`: the hosted endpoint is continuously deployed; no server release version was recorded during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents the hosted endpoint https://huggingface.co/mcp, login-based install URLs, and token-scoped tools including write, repo creation, and Jobs. | github.com/huggingface/hf-mcp-server/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for huggingface/hf-mcp-server. | github.com/huggingface/hf-mcp-server | 2026-12-11 |

**Unknowns:** Local self-hosting details beyond the hosted endpoint and Claude connector flows were not recorded.
