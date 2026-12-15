---
schema_version: "2.0.0"
id: "tech:librechat"
record_revision: 3
kind: "developer_tool"
name: "LibreChat"
aliases: []
summary: "Open-source AI chat platform unifying multiple model providers in one customizable interface with agents, tools, memory, and search."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source", "self-hosted", "llm", "mcp", "rag"]
maintainer:
  name: "LibreChat"
  type: "community"
  url: "https://www.librechat.ai"
external_ids:
  github_repo: "LibreChat-AI/LibreChat"
links:
  official_site: "https://www.librechat.ai"
  documentation: "https://www.librechat.ai/docs"
  repository: "https://github.com/LibreChat-AI/LibreChat"
  changelog: "https://www.librechat.ai/changelog"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source platform is free to self-host with your own provider keys/accounts; hosted model costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted chat platform; official site notes LibreChat joining ClickHouse for the open-source agentic data stack."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.8.9
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-03-07"
fit:
  use_when:
    - statement: "You need one self-hosted chat UI across many providers (OpenAI, Anthropic, Google, Ollama, Bedrock and more) with agents, artifacts, memory, and MCP."
      evidence_ids: ["ev-002"]
    - statement: "You want enterprise-ready auth (OAuth/SAML/LDAP/2FA) in an MIT open-source deployment you operate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a framework/library to embed agents in your own app rather than a deployed chat platform."
      evidence_ids: ["ev-002"]
    - statement: "You require a pinned latest stable release; the newest GitHub releases observed are marked pre-release."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Unified multi-provider workspace with no licence fee, traded against operating auth, database, file/code-interpreter services, and tracking fast-moving pre-releases."
      evidence_ids: ["ev-002", "ev-003"]
relationships:
  - target_id: "tech:open-webui"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "LibreChat unifies multiple model providers in one customizable chat interface, while Open WebUI connects any model behind one self-hosted workspace UI."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LibreChat ships bundled Docker Compose stacks for one-command setup."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:redis"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LibreChat supports horizontally scaled deployments with Redis."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["model_provider_api_keys", "outbound_https", "oauth_saml_ldap_credentials"]
  trust_notes: "Self-hosted instances hold provider keys and conversation data: use SSO/2FA, scope code-interpreter and MCP tool access, and review changelog security fixes before exposing the UI."
evidence:
  - id: "ev-001"
    claim: "Repository LICENSE is the standard MIT License (Copyright 2026 LibreChat), granting use/copy/modify/distribute with notice."
    source_url: "https://github.com/LibreChat-AI/LibreChat/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official site describes an open-source AI platform unifying providers/models in one interface, with agents, subagents, code interpreter, MCP, memory, web/message search, and SSO auth."
    source_url: "https://www.librechat.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "GitHub releases page lists v0.8.9 (newest) marked Pre-release, with v0.8.8 and earlier also pre-release; no non-pre-release latest was observed, so latest_stable is null."
    source_url: "https://github.com/LibreChat-AI/LibreChat/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.8.9 pre-release"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official LibreChat-AI/LibreChat releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/LibreChat-AI/LibreChat/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LibreChat README describes bundled Docker Compose stacks for one-command setup and Docker deployment configuration."
    source_url: "https://github.com/LibreChat-AI/LibreChat/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official LibreChat README states LibreChat works from single-server setups to horizontally scaled deployments with Redis."
    source_url: "https://github.com/LibreChat-AI/LibreChat/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest_stable is null: the newest GitHub releases observed (v0.8.9 and earlier) are marked pre-release, so no stable version is invented here."
  - "Managed/hosted LibreChat pricing, if any, was not pinned here; this record covers the MIT self-hosted platform."
spec:
  interface: "browser"
  install_methods: ["docker compose (self-hosted)", "local install per docs"]
  primary_workflows: ["multi-provider chat workspace", "agents/subagents with tools and MCP", "artifacts, memory, and search"]
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: null
---

# LibreChat

## Overview
LibreChat is an open-source AI chat platform that brings multiple model providers and local models into one unified, customizable interface. It adds agents and subagents, artifacts, projects, skills, code interpreter, MCP support, persistent memory, web/message search, and enterprise auth (OAuth, SAML, LDAP, two-factor).

## When to use
- You need one self-hosted chat UI across many providers (OpenAI, Anthropic, Google, Ollama, Bedrock and more) with agents, artifacts, memory, and MCP.
- You want enterprise-ready auth (OAuth/SAML/LDAP/2FA) in an MIT open-source deployment you operate.

## When to avoid
- You need a framework/library to embed agents in your own app rather than a deployed chat platform.
- You require a pinned latest stable release; the newest GitHub releases observed are marked pre-release.

## Installation and setup
Follow the official quickstart/local install docs, which deploy the app stack (web, API, database, search/cache services) with Docker Compose on your own host, then configure providers/auth in the documented config files:

```bash
# per official docs: clone, configure .env / librechat.yaml, then
docker compose up -d
```

## Configuration and usage
Configure pre-configured AI endpoints/providers and authentication in the documented config, then use the workspace for chat, agents with files/tools/skills/subagents, MCP servers, artifacts, and memory. Restrict code-interpreter/MCP tool access per user/group before exposing it broadly.

## Limitations and trade-offs
- Unified multi-provider workspace with no licence fee, traded against operating auth, database, file/code-interpreter services, and tracking fast-moving pre-releases.
- Provider/model catalogues churn quickly; pin and test provider configs after upgrades.

## Security and trust
- Self-hosted instances hold provider keys and conversation data: use SSO/2FA, scope code-interpreter and MCP tool access, and review changelog security fixes before exposing the UI.
- The official site notes LibreChat joining ClickHouse; verify the governing project/maintainer terms for your deployment.

## Version notes
- Recorded with `latest_stable: null`: GitHub's releases page shows v0.8.9 as the newest release but marks it (and the preceding releases checked) Pre-release, so no stable version is invented. Check the changelog/releases page before pinning a deployment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT License in repository root | github.com/LibreChat-AI/LibreChat LICENSE | 2026-12-12 |
| `ev-002` | Multi-provider open-source chat platform with agents/MCP/memory/SSO | librechat.ai | 2026-12-12 |
| `ev-003` | Newest releases (v0.8.9+) marked pre-release; latest_stable null | github.com/LibreChat-AI/LibreChat/releases | 2026-12-12 |

**Unknowns:** No non-pre-release latest version was observed; managed/hosted pricing was not pinned.
