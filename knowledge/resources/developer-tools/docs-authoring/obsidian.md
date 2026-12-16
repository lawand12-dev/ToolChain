---
schema_version: "2.1.0"
id: "tech:obsidian"
record_revision: 3
kind: "developer_tool"
name: "Obsidian"
aliases: ["Obsidian notes", "obsidian.md"]
summary: "Local-first Markdown knowledge-base app for linked notes with a graph view, extensible plugin ecosystem, and plain-text vaults you own on every platform."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["desktop", "markdown", "local-first", "extensible", "documentation"]
maintainer:
  name: "Obsidian"
  type: "company"
  url: "https://obsidian.md/"
links:
  official_site: "https://obsidian.md/"
  documentation: "https://help.obsidian.md/"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free for personal use with optional commercial and supporter licences; proprietary terms were not pinned as one SPDX record here."
  status: "unknown"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free without limits; no sign-up required.
    - name: Sync
      price_usd_month: 4
      summary: Per user, per month, billed annually; sync notes across devices, end-to-end encryption, version history, shared-vault collaboration, and priority support.
    - name: Publish
      price_usd_month: 8
      summary: Per site, per month, billed annually; publish notes to the web with customizable theme, graph and full text search, and priority support.
    - name: Catalyst
      price_usd_month: null
      summary: One-time payment of $25 USD; includes early beta access, community badges, and exclusive channels.
    - name: Commercial
      price_usd_month: null
      summary: $50 USD per user, per year; supports development and features the organization.
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["TypeScript", "JavaScript"]
target_ecosystems: ["polyglot"]
runtime_targets: ["native-binary"]
manifest_file: "none"
software_status:
  state: "active"
  note: "Widely adopted proprietary local-first note app; vaults are plain Markdown files, with plugins and Sync/Publish as paid extras."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.15.1"
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You think in linked Markdown notes and want graph/backlink navigation over files on your own disk.", evidence_ids: ["ev-002"]}
    - {statement: "You want daily-driver note-taking that stays usable offline and keeps data in portable files.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require fully open-source software for policy reasons; Logseq/Trilium-class alternatives are open.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs synchronous multi-user editing rather than vault sync through files/Git.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polished local-first Markdown workflows and plugins, traded against proprietary app licensing (vault files stay yours and portable regardless.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:logseq", relation: "alternative_to", conditions: "Both are local-first linked-note apps over Markdown; Obsidian is proprietary and file-centric, Logseq is open-source and block/outliner-centric.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:trilium", relation: "alternative_to", conditions: "Both note apps with trees/graphs; Obsidian is local-file based, Trilium is a self-hosted database-backed knowledge base.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:joplin", relation: "alternative_to", conditions: "Both are local-first note apps storing Markdown; Obsidian adds linking and plugins while Joplin focuses on sync and notebooks.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:notion", relation: "alternative_to", conditions: "Choose Obsidian for local-first plain Markdown file ownership and offline speed; choose Notion for collaborative cloud databases and official remote MCP.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:affine", relation: "alternative_to", conditions: "Choose Obsidian for plain-text Markdown vaults and plugins; choose AFFiNE for open-source licensing and self-hosted collaborative docs+whiteboards.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
lock_in:
  level: "low"
  database_portable: true
  auth_portable: true
  storage_portable: true
  export_formats: ["markdown"]
  bulk_export_api: true
  self_service_export_without_support: true
  self_hostable: true
  self_host_complexity: "single_binary"
  local_dev_parity: "full"
  notes: "Vaults are plain Markdown files on local disk; zero vendor lock-in and trivial Git backup."
agent_access:
  mcp_server_id: null
  mcp_official: false
  mcp_transports: []
  cli_command: null
  cli_json_output: null
  api_style: "none"
  openapi_spec_url: null
  structured_errors: null
  auth_methods: ["none"]
  granular_scopes: false
  agent_capabilities: ["read", "write", "search"]
  webhooks: false
  sandbox_mode: true
  dry_run_supported: false
  idempotency_keys: false
  rate_limit_headers: false
  rate_limit_notes: "Local filesystem vault; coding agents read and write Markdown files directly without remote API rate limits."
  human_only_gaps:
    - "Plugin installation, Obsidian Sync billing, and visual canvas/graph exploration require desktop or mobile UI."
human_fit:
  team_sizes: ["solo", "startup_2_20"]
  target_roles: ["engineers", "product_managers"]
  learning_curve: "medium"
  setup_time: "minutes"
  workflow_style: "highly_configurable"
  admin_overhead: "none"
  migration_effort: "trivial"
  official_importers: ["Notion", "Evernote", "Apple Notes", "Roam", "HTML", "Markdown"]
  migration_notes: "Plain Markdown vault makes exiting Obsidian trivial; official Importer plugin handles Notion and Evernote imports."
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Notes are local files, but community plugins execute JS in the app; install plugins from trusted sources and sync vaults via encrypted channels, since vaults often hold sensitive thinking."
evidence:
  - {id: "ev-001", claim: "Obsidian's official site presents Obsidian as a private, local-first Markdown knowledge base app available on desktop and mobile.", source_url: "https://obsidian.md/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Obsidian help documentation documents Obsidian's official product/documentation surface.", source_url: "https://help.obsidian.md/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.15.1 confirmed via Official Obsidian releases GitHub repo: '1.15.1 Latest' with Obsidian-1.15.1 installers. (accessed 2026-12-12).", "source_url": "https://github.com/obsidianmd/obsidian-releases/releases", "source_tier": "tier1_official_primary", "version_scope": "1.15.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "The official Obsidian licence page describes the terms for using the proprietary Obsidian software."
    source_url: "https://obsidian.md/license"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:obsidian: pricing.tiers (source: https://obsidian.md/pricing).'
    source_url: https://obsidian.md/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check obsidian.md before citing one."
  - "The app is proprietary with free personal use and paid commercial/Sync/Publish terms; no single SPDX identifier is recorded here."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["markdown_note_taking", "knowledge_base_authoring", "link_graph_navigation", "daily_notes_and_journaling"]
  config_files: ["<vault>/.obsidian/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Obsidian

## Overview
Obsidian is a local-first knowledge-base application built around a vault of plain Markdown files. Notes link with wikilinks, backlinks and a graph view surface the web of your thinking, and daily notes, templates, and community plugins extend it into a personal wiki, research notebook, or docs drafting space. The app is proprietary (free for personal use, paid commercial/Sync/Publish plans) but your vault remains ordinary files you can move, Git-version, or open anywhere.

## When to use
- You think in linked Markdown notes and want graph/backlink navigation over files on your own disk.
- You want daily-driver note-taking that stays usable offline and keeps data in portable files.

## When to avoid
- You require fully open-source software for policy reasons; Logseq/Trilium-class alternatives are open.
- Your team needs synchronous multi-user editing rather than vault sync through files/Git.

## Installation and setup
Install Obsidian with the package manager for your platform:
```bash
# Download the installer for your OS from obsidian.md, then open or create a vault folder
ls ~/Documents  # pick any folder as your vault; notes are plain .md files
```

## Configuration and usage
App and plugin settings live in `<vault>/.obsidian/`; because vaults are folders, you can version them with Git (mind large attachments):
```bash
cd ~/my-vault && git init && git add .obsidian *.md && git status --short
```

## Limitations and trade-offs
- Proprietary client: open-source-only organisations should weigh Logseq/Trilium instead.
- Sync/Publish are paid services; multi-device setups need them or your own file-sync/Git discipline.
- Plugin count is a trust surface: community plugins run arbitrary JS inside the app.

## Security and trust
- Audit community plugins before enabling them in vaults containing secrets; plugins see every note.
- Encrypted sync exists as a paid option — if you sync via third-party file sync, verify its encryption story.

## Version notes
- Exact latest stable release was not pinned for this record; check obsidian.md download page for the current release.
- No single SPDX identifier is pinned here; personal use is free, commercial use needs the applicable licence.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official Obsidian site | obsidian.md | 2026-12-11 |
| `ev-002` | Official Obsidian help documentation | help.obsidian.md | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check obsidian.md before citing one. The app is proprietary with free personal use and paid commercial/Sync/Publish terms; no single SPDX identifier is recorded here.
