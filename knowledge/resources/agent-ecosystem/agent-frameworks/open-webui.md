---
schema_version: "2.0.0"
id: "tech:open-webui"
record_revision: 3
kind: "developer_tool"
name: "Open WebUI"
aliases: ["openwebui"]
summary: "Self-hosted AI interface connecting any model behind one workspace UI with chat, RAG, tools, functions, and admin controls."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["self-hosted", "llm", "rag", "api-first"]
maintainer:
  name: "Open WebUI Inc."
  type: "company"
  url: "https://openwebui.com"
external_ids:
  github_repo: "open-webui/open-webui"
links:
  official_site: "https://openwebui.com"
  documentation: "https://docs.openwebui.com"
  repository: "https://github.com/open-webui/open-webui"
  changelog: "https://github.com/open-webui/open-webui/releases"
  pricing: null
  security_advisories: "https://github.com/open-webui/open-webui/security"
license:
  spdx: LicenseRef-Open-WebUI-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Self-hosted software is free to run on your own machine/cloud (pip/Docker) with your own model/provider costs; enterprise options are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted interface; enterprise/sovereign offerings are separate. License carries a branding condition (see unknowns)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.14.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-02-23"
fit:
  use_when:
    - statement: "You need one self-hosted chat workspace over local (Ollama) and cloud models, with RAG, tools, skills, and Python functions."
      evidence_ids: ["ev-002"]
    - statement: "You need SSO/RBAC/audit and on-prem/air-gapped deployment options for regulated teams."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must remove or replace Open WebUI branding in a deployment over 50 end users without written permission or an enterprise license."
      evidence_ids: ["ev-001"]
    - statement: "You need a programmatic agent framework/library rather than a deployed end-user interface."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Self-hosted, model-agnostic UI with data staying on your infrastructure, traded against operating the app/database/model connections yourself and the branding clause."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:librechat"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open WebUI connects any model behind one self-hosted workspace UI with chat and RAG, while LibreChat unifies multiple model providers in one customizable interface."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:ollama"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Connect Ollama models to Open WebUI via OLLAMA_BASE_URL or the bundled ollama image."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Install and run Open WebUI via its Docker image ghcr.io/open-webui/open-webui."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["model_provider_api_keys", "outbound_https", "filesystem_read_write"]
  trust_notes: "Self-hosted chats/files stay on your infra but tools/functions and connected models expand the surface: lock down admin accounts, sandbox Python tools, and apply security-fix releases promptly."
evidence:
  - id: "ev-001"
    claim: "Repository LICENSE is a custom permissive license (BSD-style conditions plus clause 4): altering/removing Open WebUI branding is prohibited above 50 end users without permission/enterprise license, so no clean SPDX is recorded."
    source_url: "https://github.com/open-webui/open-webui/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official site describes a self-hosted AI interface connecting Ollama/OpenAI/Anthropic/compatible models, with RAG/tools/functions, SSO/RBAC/audit, and pip or Docker install."
    source_url: "https://openwebui.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "GitHub releases/latest resolves to v0.14.0; its notes include security fixes and recommend updating all deployments as soon as possible."
    source_url: "https://github.com/open-webui/open-webui/releases/latest"
    source_tier: "tier1_official_primary"
    version_scope: "0.14.0"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official open-webui/open-webui releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/open-webui/open-webui/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official open-webui/open-webui LICENSE file contains the Open WebUI License text."
    source_url: "https://raw.githubusercontent.com/open-webui/open-webui/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Open WebUI README states it connects local models through Ollama, with an OLLAMA_BASE_URL option and an ollama-bundled image tag."
    source_url: "https://raw.githubusercontent.com/open-webui/open-webui/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Open WebUI README gives Docker installation with docker run ghcr.io/open-webui/open-webui:main and lists Docker image tags including slim, cuda, ollama and dev."
    source_url: "https://raw.githubusercontent.com/open-webui/open-webui/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier is recorded: LICENSE_History/prior-license files and the clause-4 branding condition mean the current LICENSE is custom."
  - "Enterprise/sovereign pricing was not pinned here; the free tier is the self-hosted install."
spec:
  interface: "browser"
  install_methods: ["pip install open-webui", "docker"]
  primary_workflows: ["multi-model chat workspace", "RAG knowledge bases", "tools/skills/functions", "admin SSO/RBAC deployments"]
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: null
---

# Open WebUI

## Overview
Open WebUI is a self-hosted AI interface: one workspace UI over local and cloud models (Ollama, OpenAI, Anthropic, OpenAI-compatible endpoints) with conversations, knowledge/RAG, tools, skills, Python functions/pipelines, and admin controls. Data stays on your own machine or cloud when self-hosted.

## When to use
- You need one self-hosted chat workspace over local (Ollama) and cloud models, with RAG, tools, skills, and Python functions.
- You need SSO/RBAC/audit and on-prem/air-gapped deployment options for regulated teams.

## When to avoid
- You must remove or replace Open WebUI branding in a deployment over 50 end users without written permission or an enterprise license.
- You need a programmatic agent framework/library rather than a deployed end-user interface.

## Installation and setup
Official site offers a one-command pip or Docker install, no account required:

```bash
pip install open-webui
```

For production, prefer the documented Docker deployment and place it behind your own auth/reverse proxy.

## Configuration and usage
Connect model providers (Ollama/OpenAI-compatible/cloud) in Admin Settings, create workspace models with instructions/tools/knowledge attached, and grant users/teams access via RBAC/SSO. Review tool permissions and sandbox settings before enabling Python tools/functions for untrusted users.

## Limitations and trade-offs
- Self-hosted, model-agnostic UI with data staying on your infrastructure, traded against operating the app/database/model connections yourself and the branding clause.
- Clause 4 of the LICENSE treats branding removal/alteration above 50 end users (rolling 30 days) as a material breach unless permitted/licensed.

## Security and trust
- Self-hosted chats/files stay on your infra but tools/functions and connected models expand the surface: lock down admin accounts, sandbox Python tools, and apply security-fix releases promptly.
- The 0.14.0 release notes contain security fixes and strongly recommend updating; do not run outdated public instances.

## Version notes
- Latest stable observed from GitHub releases/latest: `0.14.0` (07 Dec). The official blog still highlighted v0.13.4 in November, so check releases before deploying.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Custom LICENSE with branding clause 4; no clean SPDX recorded | github.com/open-webui/open-webui LICENSE | 2026-12-12 |
| `ev-002` | Self-hosted multi-model interface, RAG/tools, SSO/RBAC, pip/Docker | openwebui.com | 2026-12-12 |
| `ev-003` | Latest release v0.14.0 with security fixes | github.com/open-webui/open-webui/releases/latest | 2026-12-12 |

**Unknowns:** No clean SPDX is recorded (custom branding condition; prior-license history applies to older material); enterprise/sovereign pricing was not pinned.
