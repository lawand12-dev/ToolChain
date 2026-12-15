---
schema_version: "2.0.0"
id: mcp:gcp-mcp
record_revision: 3
kind: mcp_server
name: Google Cloud MCP Servers
aliases: [gcloud-mcp]
summary: "Google's official MCP servers for Google Cloud, led by the gcloud MCP server that lets AI assistants interact with Google Cloud through the gcloud CLI and related APIs."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, auth, api-first]
maintainer:
  name: Google
  type: company
  url: https://cloud.google.com
external_ids:
  github_repo: googleapis/gcloud-mcp
  npm_package: "@google-cloud/gcloud-mcp"
links:
  official_site: https://cloud.google.com
  documentation: https://github.com/googleapis/gcloud-mcp/blob/HEAD/README.md
  repository: https://github.com/googleapis/gcloud-mcp
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed gcloud MCP server repository (preview; repo notes it is not an officially supported Google product), per official repository."
  status: verified
platforms: [linux, macos, windows, cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Official googleapis/gcloud-mcp repository hosting the gcloud server plus observability, storage, and backupdr servers; exact latest versions and full tool lists were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.5.3"
  recommended_version: "0.5.3"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2025-09-09"}]
fit:
  use_when:
  - statement: Your MCP client or AI assistant needs to interact with Google Cloud through the gcloud CLI using Google's official MCP server.
    evidence_ids: ["ev-001"]
  - statement: You want Google-provided MCP servers for Google Cloud surfaces such as gcloud, observability, storage, or backup and disaster recovery.
    evidence_ids: ["ev-001"]
  avoid_when:
  - statement: The agent must not be able to run mutating gcloud commands; restrict its Google Cloud credentials or do not connect the server.
    evidence_ids: ["ev-002"]
  - statement: Your workloads are only on another cloud provider and you do not need Google Cloud operations from the agent.
    evidence_ids: ["ev-001"]
  tradeoffs:
  - statement: Official Google Cloud tooling for agents in one place, at the cost of granting the local server your Google Cloud credentials and a broad command surface.
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcp", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The gcloud MCP server enables AI assistants to interact with the Google Cloud environment using the gcloud CLI.", "status": "verified", "evidence_ids": ["ev-005"]}
  - {"target_id": "tech:gcloud", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The server interacts with Google Cloud via the gcloud CLI using natural-language prompts.", "status": "verified", "evidence_ids": ["ev-005"]}
  - {"target_id": "mcp:azure-mcp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official cloud-provider MCP servers for managing cloud resources through an MCP client, GCP MCP for Google Cloud and Azure MCP for Microsoft Azure.", "status": "verified", "evidence_ids": ["ev-005"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [google_cloud_credentials, outbound_https]
  trust_notes: "The local server runs gcloud commands with your Google Cloud credentials, subject to the server's denied-command restrictions; scope credentials least-privilege and audit mutations."
evidence:
- id: ev-001
  claim: The googleapis/gcloud-mcp repository hosts Google's gcloud MCP server and related Google Cloud MCP servers for AI assistants.
  source_url: https://github.com/googleapis/gcloud-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official gcloud MCP package documentation shows npx @google-cloud/gcloud-mcp configuration and restrictions on commands the server may run.
  source_url: https://github.com/googleapis/gcloud-mcp/tree/main/packages/gcloud-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official googleapis/gcloud-mcp release gcloud-mcp-v0.5.3 publishes gcloud MCP version 0.5.3."
  source_url: "https://github.com/googleapis/gcloud-mcp/releases/tag/gcloud-mcp-v0.5.3"
  source_tier: "tier1_official_primary"
  version_scope: "0.5.3"
  observed_at: "2026-12-15"
- id: ev-004
  claim: "Official pricing page states: Apache-2.0 licensed gcloud MCP server repository (preview; repo notes it is not an officially supported Google product), per official repository. (accessed 2026-12-12)."
  source_url: https://github.com/googleapis/gcloud-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-005
  claim: "integrates_with tie to tech:gcp documented: The gcloud MCP server enables AI assistants to interact with the Google Cloud environment using the gcloud CLI."
  source_url: https://github.com/googleapis/gcloud-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-006"
  claim: "Official googleapis/gcloud-mcp releases page publishes the 0.x release history used for tracked majors."
  source_url: "https://github.com/googleapis/gcloud-mcp/releases"
  source_tier: "tier1_official_primary"
  version_scope: "0.x"
  observed_at: "2026-12-15"
- id: "ev-007"
  claim: "Official gcloud MCP package documentation in the googleapis/gcloud-mcp repository shows @google-cloud/gcloud-mcp configuration."
  source_url: "https://github.com/googleapis/gcloud-mcp/tree/main/packages/gcloud-mcp"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- The full tool list, denied-command list, and per-tool mutation behaviour were not pinned beyond official documentation references.
spec:
  transports: [stdio]
  read_only: false
  auth_methods: [env_credentials]
  capabilities: [tools]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: npx -y @google-cloud/gcloud-mcp
  remote_url: null
  env_vars: []
---

# Google Cloud MCP Servers

## Overview
Google Cloud MCP Servers are Google's official Model Context Protocol servers for Google Cloud. The `googleapis/gcloud-mcp` repository hosts the gcloud MCP server, which lets AI assistants interact with Google Cloud through the gcloud CLI, alongside servers for observability, storage, and backup and disaster recovery.

This record pins those local, package-run servers, configured in an MCP client over stdio (for example `npx -y @google-cloud/gcloud-mcp`). It is not a single vendor-hosted remote endpoint in this record, so `remote_url` is null and the official repository is linked.

## When to use
- Your MCP client or AI assistant needs to interact with Google Cloud through the gcloud CLI using Google's official MCP server.
- You want Google-provided MCP servers for Google Cloud surfaces such as gcloud, observability, storage, or backup and disaster recovery.

## When to avoid
- The agent must not be able to run mutating gcloud commands; restrict its Google Cloud credentials or do not connect the server.
- Your workloads are only on another cloud provider and you do not need Google Cloud operations from the agent.

## Installation and setup
No hosted server to sign up for: configure the local server command in your MCP client and authenticate to Google Cloud with your gcloud credentials per the official docs:

```bash
npx -y @google-cloud/gcloud-mcp
```

## Configuration and usage
Add the chosen Google Cloud MCP server to your MCP client as a stdio server, keep mutating commands behind confirmation, and rely on the server's denied-command restrictions as a backstop, not a sandbox:

```json
{
  "servers": {
    "gcloud": {
      "command": "npx",
      "args": ["-y", "@google-cloud/gcloud-mcp"]
    }
  }
}
```

## Limitations and trade-offs
- The gcloud server can run real Google Cloud commands with your credentials, subject to denied-command restrictions; blast radius is your Google Cloud permissions.
- This repository bundles several servers; the full tool list and per-tool behaviour for each were not pinned here.

## Security and trust
- The local server runs gcloud commands with your Google Cloud credentials, subject to the server's denied-command restrictions; scope credentials least-privilege and audit mutations.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The googleapis/gcloud-mcp repository hosts Google's gcloud MCP server | Official primary source | 2026-12-11 |
| `ev-002` | Official gcloud MCP package documentation shows npx @google-cloud/gcl | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
