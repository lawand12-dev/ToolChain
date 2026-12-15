---
schema_version: "2.0.0"
id: "tech:dify"
record_revision: 3
kind: "developer_tool"
name: "Dify"
aliases: []
summary: "Open-source AI agent/application platform with visual workflow studio, RAG knowledge pipelines, and multi-deployment publishing."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["source-available", "self-hosted", "agent-framework", "rag", "workflows"]
maintainer:
  name: "LangGenius, Inc."
  type: "company"
  url: "https://dify.ai"
external_ids:
  github_repo: "langgenius/dify"
links:
  official_site: "https://dify.ai"
  documentation: "https://docs.dify.ai"
  repository: "https://github.com/langgenius/dify"
  changelog: "https://github.com/langgenius/dify/releases"
  pricing: "https://dify.ai/pricing"
  security_advisories: null
license:
  spdx: LicenseRef-Dify-Open-Source-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Community Edition free self-hosted; Dify Cloud Sandbox free, Professional $590/workspace/year and Team $1590/workspace/year (annual pricing), Enterprise custom."
  status: "verified"
  evidence_ids: ["ev-001", "ev-004"]
  tiers:
    - name: "Sandbox (Cloud)"
      price_usd_month: 0
      summary: "Free cloud tier for trying core features, with message-credit and app/document limits."
    - name: "Professional (Cloud)"
      price_usd_month: null
      summary: "$590 per workspace/year on annual pricing shown on official pricing page."
    - name: "Team (Cloud)"
      price_usd_month: null
      summary: "$1590 per workspace/year on annual pricing shown on official pricing page."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact sales for self-hosted/VPC enterprise deployment."
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community Edition is source-available under a modified Apache-2.0 license with extra conditions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.21.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-05-15"
    - major: '1'
      status: current
      released_at: "2025-02-28"
fit:
  use_when:
    - statement: "You need a visual studio to build, publish, and monitor AI agents/workflows/RAG apps as web apps, APIs, or MCP tools."
      evidence_ids: ["ev-002", "ev-003"]
    - statement: "You want a self-hostable single-workspace deployment (Docker) rather than only a hosted cloud."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You need multi-tenant operation of the community source or frontend/logo removal without a commercial license; the license forbids both."
      evidence_ids: ["ev-001"]
    - statement: "You need a pure in-process Python library; Dify is a deployed platform/service, not an embeddable library record."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full visual agent/RAG platform and cloud-to-self-hosted continuity, traded against modified-license restrictions and platform-operating overhead."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:langflow"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dify is an agent platform with a visual workflow studio and RAG pipelines, while Langflow is a visual Python framework for building agents and flows."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:postgresql"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Dify docker-compose defines a PostgreSQL service (postgres:15-alpine) that the API service depends on."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dify README says the easiest way to start the server is through Docker Compose with Docker installed."
    status: "verified"
    evidence_ids: ["ev-008"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["model_provider_api_keys", "outbound_https", "docker_or_kubernetes"]
  trust_notes: "Self-hosted deployments hold model keys and user data: pin versions, set the agent API token secrets, back up before upgrades, and review 1.21.0 breaking changes."
evidence:
  - id: "ev-001"
    claim: "Repository LICENSE is a modified Apache-2.0: commercial use allowed, but multi-tenant operation and removing/modifying frontend LOGO/copyright need a commercial license, so no clean SPDX is recorded."
    source_url: "https://github.com/langgenius/dify/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official site describes Dify as an AI agent management platform with Workflow Studio, knowledge pipeline, marketplace, and Cloud/Enterprise/Community (self-hosted Docker) deployments."
    source_url: "https://dify.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "GitHub releases/latest resolves to release 1.21.0 (tagged 1.21.0), the latest stable release observed."
    source_url: "https://github.com/langgenius/dify/releases/latest"
    source_tier: "tier1_official_primary"
    version_scope: "1.21.0"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official pricing page lists Cloud Sandbox free, Professional $590/workspace/year, Team $1590/workspace/year (annual), Community free, and Enterprise custom."
    source_url: "https://dify.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official langgenius/dify releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/langgenius/dify/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official LICENSE file in the langgenius/dify repository states Dify is licensed under a modified Apache License 2.0 with additional conditions."
    source_url: "https://raw.githubusercontent.com/langgenius/dify/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Dify docker-compose file defines a db_postgres service using the postgres:15-alpine image that the API service depends on."
    source_url: "https://github.com/langgenius/dify/blob/main/docker/docker-compose.yaml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Dify repository README states the easiest way to start the Dify server is through Docker Compose and to install Docker with a running daemon."
    source_url: "https://github.com/langgenius/dify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier is recorded: the modified Apache-2.0 terms (multi-tenant and branding/LOGO conditions) are not clean Apache-2.0."
  - "Monthly-equivalent Cloud prices were not pinned; only annual per-workspace prices above were observed."
spec:
  interface: "browser"
  install_methods: ["docker compose (self-hosted)", "dify cloud", "kubernetes/helm (enterprise)"]
  primary_workflows: ["visual workflow/agent building", "RAG knowledge pipelines", "publish as app/API/MCP tool", "monitor runs and logs"]
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: null
---

# Dify

## Overview
Dify is an AI agent/application development platform: a visual Workflow Studio for agents and workflows, a knowledge pipeline for RAG, a plugin marketplace for models/tools/data sources, and publishing/monitoring for apps shipped as web apps, APIs, embeds, or MCP-compatible tools. It runs as Dify Cloud, self-hosted Enterprise, or the free Community Edition.

## When to use
- You need a visual studio to build, publish, and monitor AI agents/workflows/RAG apps as web apps, APIs, or MCP tools.
- You want a self-hostable single-workspace deployment (Docker) rather than only a hosted cloud.

## When to avoid
- You need multi-tenant operation of the community source or frontend/logo removal without a commercial license; the license forbids both.
- You need a pure in-process Python library; Dify is a deployed platform/service, not an embeddable library record.

## Installation and setup
For the Community Edition, clone the repository and bring up the Docker Compose stack in `docker/` per the official docs, or start free on Dify Cloud:

```bash
git clone https://github.com/langgenius/dify.git
cd dify/docker
docker compose up -d
```

## Configuration and usage
Build in Workflow Studio, connect model providers/tools and a knowledge base, then publish as a web app, API, embed, or MCP tool and monitor logs/latency/usage from the console. Configure edition secrets (for example the agent API tokens in 1.21.0) via environment files, never defaults in production.

## Limitations and trade-offs
- Full visual agent/RAG platform and cloud-to-self-hosted continuity, traded against modified-license restrictions and platform-operating overhead.
- Upgrades can carry breaking changes and DB migrations (1.21.0 lists several); back up database, vector store, uploads, and env files first.

## Security and trust
- Self-hosted deployments hold model keys and user data: pin versions, set the agent API token secrets, back up before upgrades, and review 1.21.0 breaking changes.
- The modified license requires a commercial license for multi-tenant service operation or frontend LOGO/copyright changes.

## Version notes
- Latest stable observed from GitHub releases/latest: `1.21.0`. Its notes flag fail-closed agent authentication (`DIFY_AGENT_API_TOKEN` / `AGENT_BACKEND_API_TOKEN` now required) and other breaking changes; read the upgrade guide before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Modified Apache-2.0 with multi-tenant/branding conditions; no clean SPDX | github.com/langgenius/dify LICENSE | 2026-12-12 |
| `ev-002` | Agent platform, Workflow Studio, Cloud/Enterprise/Community | dify.ai | 2026-12-12 |
| `ev-003` | GitHub latest release is 1.21.0 | github.com/langgenius/dify/releases/latest | 2026-12-12 |
| `ev-004` | Sandbox free; Professional $590/yr; Team $1590/yr; Enterprise custom | dify.ai/pricing | 2026-12-12 |

**Unknowns:** No clean SPDX is recorded for the modified license; monthly-equivalent Cloud prices were not pinned.
