---
schema_version: "2.1.0"
id: tech:affine
record_revision: 1
kind: developer_tool
name: AFFiNE
aliases:
  - AFFiNE Workspace
  - toeverything/AFFiNE
summary: Open-source, local-first all-in-one knowledge workspace combining Notion-style docs, databases, and Miro-style infinite whiteboards with Docker self-hosting.
primary_category: product-collaboration
subcategory: docs-knowledge-workspaces
tags:
  - open-source
  - self-hosted
  - local-first
  - markdown
  - documentation
maintainer:
  name: Toeverything
  type: company
  url: https://affine.pro
external_ids:
  github_repo: toeverything/AFFiNE
links:
  official_site: https://affine.pro
  documentation: https://docs.affine.pro
  repository: https://github.com/toeverything/AFFiNE
  changelog: https://github.com/toeverything/AFFiNE/releases
  pricing: https://affine.pro/pricing
  security_advisories: https://github.com/toeverything/AFFiNE/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Free local-first desktop app and self-hosted Docker community deployment; paid AFFiNE Cloud sync, AFFiNE AI add-on, and Enterprise plans.
  status: verified
  billing_metric: per_seat
  pricing_traps:
    - sso_tax
  scale_cost_warning: Core editor and self-hosting are free, while enterprise SSO, audit logs, and managed cloud sync/AI add-ons require paid tiers.
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Unlimited local-first workspaces, desktop/web apps, and community Docker self-hosting.
    - name: AFFiNE AI Add-on
      price_usd_month: 8.9
      summary: Optional multimodal AI copilot add-on billed annually for writing, summaries, and mind maps.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for private cloud/on-prem governance, SSO, and audit controls.
platforms:
  - linux
  - macos
  - windows
  - browser
  - cloud
languages:
  - TypeScript
  - Rust
target_ecosystems:
  - polyglot
runtime_targets:
  - browser
  - native-binary
  - node
manifest_file: none
software_status:
  state: active
  replaced_by: null
  note: Actively developed open-core local-first workspace (MIT core editor/client; self-hostable via Docker Compose with Postgres and Redis).
verification:
  status: verified
  last_verified_at: "2026-12-16"
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: "0.21.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: current
      released_at: null
fit:
  use_when:
    - statement: Teams want an open-source, local-first, self-hostable alternative to Notion that unifies block docs and infinite whiteboards (edgeless mode).
      evidence_ids:
        - ev-001
        - ev-003
    - statement: Privacy-conscious teams want Docker Compose self-hosting with local data ownership instead of vendor-only cloud SaaS.
      evidence_ids:
        - ev-003
  avoid_when:
    - statement: You want plain-text Markdown files on disk directly editable by Git and any text editor (choose Obsidian instead).
      evidence_ids:
        - ev-001
    - statement: You require a mature official remote MCP server and turnkey enterprise SaaS compliance without running Postgres + Redis infrastructure.
      evidence_ids:
        - ev-003
  tradeoffs:
    - statement: Open-source self-hosting and unified docs+whiteboards traded against 0.x maturity, multi-container ops (Postgres + Redis), and narrower third-party API ecosystem than Notion.
      evidence_ids:
        - ev-001
        - ev-003
relationships:
  - target_id: tech:notion
    relation: alternative_to
    status: verified
    conditions: Choose AFFiNE for open-source local-first ownership, self-hosting, and native infinite whiteboards; choose Notion for mature SaaS ecosystem and official MCP server.
    evidence_ids:
      - ev-001
      - ev-003
  - target_id: tech:obsidian
    relation: alternative_to
    status: verified
    conditions: Choose AFFiNE for open-source licensing, block databases, and whiteboards; choose Obsidian for plain-text Markdown vault portability and massive plugin ecosystem.
    evidence_ids:
      - ev-001
  - target_id: tech:coda
    relation: alternative_to
    status: verified
    conditions: Choose AFFiNE for self-hosted open-source docs and whiteboards; choose Coda for managed programmable spreadsheet tables and Packs.
    evidence_ids:
      - ev-001
  - target_id: tech:postgresql
    relation: requires
    status: verified
    conditions: Self-hosted AFFiNE server requires PostgreSQL (plus Redis) via Docker Compose.
    evidence_ids:
      - ev-003
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - filesystem_read
    - filesystem_write
  trust_notes: Self-hosted deployments must secure PostgreSQL, Redis, and reverse proxy TLS termination; keep Docker images updated.
lock_in:
  level: low
  database_portable: true
  auth_portable: true
  storage_portable: true
  export_formats:
    - markdown
    - html
    - pdf
    - png
  bulk_export_api: false
  self_service_export_without_support: true
  self_hostable: true
  self_host_complexity: docker_compose
  min_ops_dependencies:
    - postgresql
    - redis
  local_dev_parity: full
  notes: Local-first CRDT storage with Markdown/HTML/PDF export and Docker Compose self-hosting avoids vendor lock-in.
agent_access:
  mcp_server_id: null
  mcp_official: false
  mcp_transports: []
  cli_command: null
  cli_json_output: null
  api_style: graphql
  openapi_spec_url: null
  structured_errors: null
  auth_methods:
    - api_key
  granular_scopes: false
  agent_capabilities:
    - read
    - write
  webhooks: false
  sandbox_mode: true
  dry_run_supported: false
  idempotency_keys: false
  rate_limit_headers: null
  human_only_gaps:
    - Visual canvas/whiteboard layout editing and self-host initial admin setup require browser/desktop UI.
human_fit:
  team_sizes:
    - solo
    - startup_2_20
  target_roles:
    - engineers
    - designers
    - product_managers
  learning_curve: low
  setup_time: hours
  workflow_style: balanced
  admin_overhead: part_time
  migration_effort: moderate
  official_importers:
    - Notion
    - Markdown
    - HTML
  migration_notes: Built-in Markdown and Notion importers simplify onboarding; self-hosting adds Docker Compose maintenance.
ecosystem_health:
  maintainer_bus_factor: foundation_or_org
  governance_model: company_oss
  release_cadence: monthly
  ownership_transfer_flag: false
operations:
  uptime_sla_percent: null
  status_page_url: null
  trust_center_url: null
  sso_enterprise_gated: true
  compliance_certifications: []
  ai_training_opt_out: unknown
evidence:
  - id: ev-001
    claim: Official AFFiNE GitHub repository documents the MIT-licensed open-source local-first workspace unifying docs and whiteboards.
    source_url: https://github.com/toeverything/AFFiNE
    source_tier: tier1_official_primary
    version_scope: "0.x"
    observed_at: "2026-12-16"
  - id: ev-002
    claim: Official AFFiNE pricing page documents free local/self-hosted usage alongside paid AFFiNE Cloud, AI add-on, and Enterprise plans.
    source_url: https://affine.pro/pricing
    source_tier: tier1_official_primary
    version_scope: "0.x"
    observed_at: "2026-12-16"
  - id: ev-003
    claim: Official AFFiNE self-hosting documentation describes Docker Compose deployment backed by PostgreSQL and Redis.
    source_url: https://docs.affine.pro/self-host-affine
    source_tier: tier1_official_primary
    version_scope: "0.x"
    observed_at: "2026-12-16"
unknowns:
  - Public SOC 2 Type II report status for AFFiNE Cloud was not verified in this revision.
spec:
  interface: gui
  install_methods:
    - installer
    - docker_compose
  primary_workflows:
    - knowledge_base_authoring
    - whiteboard_canvas
    - self_hosted_workspace
  config_files:
    - compose.yml
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# AFFiNE

## Overview
AFFiNE is an open-source, local-first workspace that merges Notion-style block documents and databases with Miro-style infinite whiteboards ("Edgeless" mode). It runs locally as a desktop app or self-hosted via Docker Compose backed by PostgreSQL and Redis.

## When to use
- Teams wanting an open-source, self-hostable alternative to Notion with unified docs and visual whiteboards.
- Privacy-focused builders who want full local-first ownership and zero mandatory SaaS lock-in.

## When to avoid
- Users who specifically want plain Markdown files directly on disk for Git workflows (Obsidian is simpler).
- Teams that need a mature turnkey enterprise SaaS with an official remote MCP server and zero self-hosting operations.

## Installation and setup
Download the desktop client from `https://affine.pro` or deploy the self-hosted server via Docker Compose (`https://docs.affine.pro/self-host-affine`):

```bash
mkdir affine && cd affine
# Follow official docs.affine.pro/self-host-affine to fetch compose.yml and .env
docker compose up -d
```

## Configuration and usage
Self-hosted deployments run the AFFiNE server container alongside PostgreSQL and Redis behind a TLS reverse proxy (Caddy or Nginx). Import existing Markdown files or Notion exports directly from workspace settings.

## Limitations and trade-offs
- Pre-1.0 (`0.x`) release cadence means self-hosted upgrades require checking release migration notes carefully.
- Self-hosting requires operating PostgreSQL and Redis rather than a single binary.

## Security and trust
- Core client and editor code are MIT-licensed and inspectable at `https://github.com/toeverything/AFFiNE`.
- Harden self-hosted instances with TLS termination, database backups, and restricted network exposure.

## Version notes
- Tracks `0.x` releases on `https://github.com/toeverything/AFFiNE/releases`; pin Docker image tags rather than `latest` in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT-licensed local-first docs + whiteboards | AFFiNE GitHub repo | 2026-12-16 |
| `ev-002` | Free local/self-host + paid cloud/AI tiers | AFFiNE pricing | 2026-12-16 |
| `ev-003` | Docker Compose self-hosting (Postgres + Redis) | AFFiNE self-host docs | 2026-12-16 |

**Unknowns:** Independent SOC 2 Type II certification status for hosted AFFiNE Cloud was not verified here.
