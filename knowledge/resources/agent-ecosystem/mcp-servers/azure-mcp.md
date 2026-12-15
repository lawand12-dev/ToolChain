---
schema_version: "2.0.0"
id: mcp:azure-mcp
record_revision: 2
kind: mcp_server
name: Azure MCP Server
aliases: [azmcp]
summary: "Microsoft's official MCP server that gives MCP-compatible agents tools to manage Azure resources through natural language using the signed-in Azure identity."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, auth, api-first]
maintainer:
  name: Microsoft
  type: company
  url: https://www.microsoft.com
external_ids:
  github_repo: Azure/azure-mcp
  npm_package: "@azure/mcp"
links:
  official_site: https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/
  documentation: https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/get-started
  repository: https://github.com/Azure/azure-mcp
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed Azure MCP server code per official repository; repository was archived 2026-02-06 in scraped page, so successor location needs checking before adoption."
  status: verified
platforms: [linux, macos, windows, cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Official local Azure MCP Server run over stdio via package managers such as npx @azure/mcp; exact latest version and full tool list were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.0.3"
  recommended_version: "3.0.3"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-10-12"}]
fit:
  use_when:
  - statement: Your MCP client or agent needs to manage Azure resources through natural language with the signed-in Azure identity.
    evidence_ids: ["ev-001", "ev-002"]
  - statement: You want Microsoft's official Azure tools exposed to MCP clients instead of wiring individual Azure service APIs yourself.
    evidence_ids: ["ev-001"]
  avoid_when:
  - statement: The agent must not be able to mutate Azure resources; keep the server in a read-only mode or do not connect it.
    evidence_ids: ["ev-002"]
  - statement: Your workloads are only on another cloud provider and you do not need Azure resource management from the agent.
    evidence_ids: ["ev-001"]
  tradeoffs:
  - statement: One official connector for many Azure services, at the cost of granting the local server your Azure credentials and accepting a broad tool surface.
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:azure", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Azure MCP Server lets MCP-compatible clients manage Azure resources through natural-language commands using the signed-in Azure identity.", "status": "verified", "evidence_ids": ["ev-006"]}
  - {"target_id": "tech:github-copilot", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Microsoft Learn documents connecting GitHub Copilot and other MCP-compatible clients to the Azure MCP Server.", "status": "verified", "evidence_ids": ["ev-006"]}
  - {"target_id": "mcp:gcp-mcp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official cloud-provider MCP servers for managing cloud resources through an MCP client, Azure MCP for Microsoft Azure and GCP MCP for Google Cloud.", "status": "verified", "evidence_ids": ["ev-006"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [azure_credentials_via_local_tooling, outbound_https]
  trust_notes: "The server runs locally and acts on Azure with the authenticated Microsoft Entra identity it discovers; scope that identity least-privilege, prefer read-only operation, and audit mutations."
evidence:
- id: ev-001
  claim: Official Microsoft Learn documentation describes Azure MCP Server for managing Azure resources through MCP-compatible clients and agents.
  source_url: https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Azure MCP setup documentation shows stdio server configuration via npx @azure/mcp and authentication through local Azure tooling credentials.
  source_url: https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/get-started/tools/visual-studio
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: The Azure/azure-mcp GitHub repository describes the Azure MCP Server as bringing the power of Azure to agents.
  source_url: https://github.com/Azure/azure-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-004"
  claim: "Official microsoft/mcp release Azure.Mcp.Server-3.0.3 confirms Azure MCP Server version 3.0.3."
  source_url: "https://github.com/microsoft/mcp/releases/tag/Azure.Mcp.Server-3.0.3"
  source_tier: "tier1_official_primary"
  version_scope: "3.0.3"
  observed_at: "2026-12-15"
- id: ev-005
  claim: "Official pricing page states: MIT-licensed Azure MCP server code per official repository; repository was archived 2026-02-06 in scraped page, so successor location needs checking before adoption. (accessed 2026-12-12)."
  source_url: https://github.com/Azure/azure-mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-006
  claim: "integrates_with tie to tech:azure documented: Azure MCP Server lets MCP-compatible clients manage Azure resources through natural-language commands using the signed-in Azure identity."
  source_url: https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-007"
  claim: "Official microsoft/mcp releases page publishes Azure.Mcp.Server releases with publication dates, supporting tracked major 3."
  source_url: "https://github.com/microsoft/mcp/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: ev-008
  claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
  source_url: https://github.com/microsoft/mcp/blob/main/servers/Azure.Mcp.Server/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- The full tool list, server modes, and per-tool mutation behaviour were not pinned beyond official documentation references.
spec:
  transports: [stdio]
  read_only: false
  auth_methods: [env_credentials]
  capabilities: [tools]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: npx -y @azure/mcp@latest server start
  remote_url: null
  env_vars: []
---

# Azure MCP Server

## Overview
The Azure MCP Server is Microsoft's official Model Context Protocol server for Azure. It exposes Azure resource-management tools to MCP-compatible clients and agents, so an agent can carry out Azure operations through natural-language-driven tool calls instead of bespoke per-service integrations.

This record pins the local Azure MCP Server, run over stdio from a package manager (for example `npx -y @azure/mcp@latest server start`). It is not a vendor-hosted remote endpoint in this record, so `remote_url` is null and the official repository is linked.

## When to use
- Your MCP client or agent needs to manage Azure resources through natural language with the signed-in Azure identity.
- You want Microsoft's official Azure tools exposed to MCP clients instead of wiring individual Azure service APIs yourself.

## When to avoid
- The agent must not be able to mutate Azure resources; keep the server in a read-only mode or do not connect it.
- Your workloads are only on another cloud provider and you do not need Azure resource management from the agent.

## Installation and setup
No hosted server to sign up for: configure the local server command in your MCP client and authenticate to Azure through local Azure tooling per the official setup docs:

```bash
npx -y @azure/mcp@latest server start
```

## Configuration and usage
Add the server to your MCP client as a stdio server, sign in to Azure with the identity the agent should act as, and keep mutating tools behind confirmation:

```json
{
  "servers": {
    "Azure MCP Server": {
      "command": "npx",
      "args": ["-y", "@azure/mcp@latest", "server", "start"]
    }
  }
}
```

## Limitations and trade-offs
- The server can perform real Azure mutations with your identity; blast radius is your Azure permissions, not a sandbox.
- The full tool list and per-tool behaviour were not pinned here beyond official documentation references.

## Security and trust
- The server runs locally and acts on Azure with the authenticated Microsoft Entra identity it discovers; scope that identity least-privilege, prefer read-only operation, and audit mutations.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Microsoft Learn documentation describes Azure MCP Server for | Official primary source | 2026-12-11 |
| `ev-002` | Official Azure MCP setup documentation shows stdio server configurati | Official primary source | 2026-12-11 |
| `ev-003` | The Azure/azure-mcp GitHub repository describes the Azure MCP Server | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
