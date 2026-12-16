---
schema_version: "2.0.0"
id: mcp:databricks-mcp
record_revision: 3
kind: mcp_server
name: Databricks MCP Server
aliases: []
summary: "Databricks' official managed MCP servers that let AI agents securely connect to Unity Catalog data, Databricks tools, and external APIs over MCP."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, analytics, api-first, auth]
maintainer:
  name: Databricks
  type: company
  url: https://www.databricks.com
external_ids:
  github_repo: databrickslabs/mcp
links:
  official_site: https://www.databricks.com
  documentation: https://docs.databricks.com/aws/en/agents/mcp-tools/
  repository: https://github.com/databrickslabs/mcp
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Managed MCP runs on Databricks usage-based pricing (pricing based on compute usage; e.g. Data Warehousing starting at $0.22/DBU), per official Databricks pricing page."
  status: verified
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based pricing quoted on official page: $ 0.15 / DBU Orchestrate data processin'
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Databricks Managed MCP servers entered Public Preview in January 2026 per Databricks release notes; exact workspace endpoints and tools were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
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
  - statement: Your agents run on Databricks and need governed access to Unity Catalog data and Databricks-provided tools through MCP.
    evidence_ids: ["ev-002"]
  - statement: You want Databricks-hosted managed MCP servers instead of registering and operating your own MCP endpoints.
    evidence_ids: ["ev-001"]
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself against a non-Databricks stack.
    evidence_ids: ["ev-002"]
  - statement: Your workspace has not enabled MCPs in Unity Catalog / Agent Bricks governance yet.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed Databricks MCPs inherit workspace governance, at the cost of Databricks-specific hosting, preview status, and configuration.
    evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:databricks", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Databricks-provided MCPs in the system.ai schema are Unity Catalog securables invoked through Unity Gateway in a Databricks workspace.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:cursor", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Databricks documentation describes connecting agents to Databricks-provided MCPs, so MCP clients such as Cursor connect to them.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "resource:mcp-specification", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Databricks-provided MCP servers implement the Model Context Protocol specification for agent tool access.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [databricks_workspace_auth, outbound_https]
  trust_notes: "Agents act under workspace identities and Unity Catalog grants; apply least-privilege grants per MCP server, keep external-API tools scoped, and audit agent calls in workspace logs."
evidence:
- id: ev-001
  claim: Official Databricks release notes state Databricks Managed MCP servers allow AI agents to securely connect to Databricks resources and external APIs.
  source_url: https://docs.databricks.com/aws/en/release-notes/product/2026/january
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Databricks documentation describes Databricks-provided MCPs in the system.ai schema and connecting agents without hosting or registering your own server.
  source_url: https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Managed MCP runs on Databricks usage-based pricing (pricing based on compute usage; e.g. Data Warehousing starting at $0.22/DBU), per official Databricks pricing page. (accessed 2026-12-12)."
  source_url: https://www.databricks.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "integrates_with tie to tech:databricks documented: Databricks-provided MCPs in the system.ai schema are Unity Catalog securables invoked through Unity Gateway in a Databricks workspace."
  source_url: https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-005
  claim: "Official MCP repository for Databricks MCP Server maintained by Databricks Labs: README is titled Databricks MCP servers and covers Databricks managed MCP servers."
  source_url: https://github.com/databrickslabs/mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- The full tool list, exact workspace endpoints, and per-tool mutation behaviour were not pinned beyond official documentation references.
spec:
  transports: [streamable_http]
  read_only: false
  auth_methods: [oauth2, bearer_token]
  capabilities: [tools]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: null
  env_vars: []
---

# Databricks MCP Server

## Overview
The Databricks MCP Server record covers Databricks' official managed Model Context Protocol servers. Databricks provides MCPs in the `system.ai` schema for data and external services, and its Managed MCP servers let AI agents securely connect to Databricks resources and external APIs without the customer hosting or registering a separate server.

This hosted record has `repository: null` because the official offering is Databricks-managed. Custom MCP servers hosted as Databricks apps are a separate shape and are not this record.

## When to use
- Your agents run on Databricks and need governed access to Unity Catalog data and Databricks-provided tools through MCP.
- You want Databricks-hosted managed MCP servers instead of registering and operating your own MCP endpoints.

## When to avoid
- You need a self-hosted MCP server you operate yourself against a non-Databricks stack.
- Your workspace has not enabled MCPs in Unity Catalog / Agent Bricks governance yet.

## Installation and setup
No local server to run for the managed offering: in your Databricks workspace, find MCPs via Unity Catalog and connect your agent per the official documentation:

```bash
# in the Databricks workspace, open Unity Catalog / MCPs and connect the managed server per official docs
```

## Configuration and usage
Choose a Databricks-provided MCP whose governance model matches the data, grant only the Unity Catalog permissions the agent needs, and review tools before enabling external calls:

```json
{
  "mcpServers": {
    "databricks-mcp": {
      "url": "https://<workspace-host>/api/2.0/mcp-servers/<name>"
    }
  }
}
```

## Limitations and trade-offs
- Managed MCP servers were in Public Preview in January 2026 release notes; feature behaviour may still change between workspace releases.
- Tools can reach external APIs and workspace data under granted identities, so the blast radius is recorded honestly as external mutations possible.

## Security and trust
- Agents act under workspace identities and Unity Catalog grants; apply least-privilege grants per MCP server, keep external-API tools scoped, and audit agent calls in workspace logs.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Databricks release notes state Databricks Managed MCP servers | Official primary source | 2026-12-11 |
| `ev-002` | Official Databricks documentation describes Databricks-provided MCPs | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
