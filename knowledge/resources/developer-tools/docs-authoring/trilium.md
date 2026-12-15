---
schema_version: "2.0.0"
id: "tech:trilium"
record_revision: 2
kind: "developer_tool"
name: "Trilium Notes"
aliases: ["Trilium", "TriliumNext"]
summary: "Open-source, self-hostable hierarchical note-taking application with note trees, versioning, scripting, and a web interface synced from your own server."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "markdown", "local-first", "self-hosted", "extensible", "documentation"]
maintainer:
  name: "TriliumNext contributors"
  type: "community"
  url: "https://github.com/TriliumNext/Trilium"
external_ids:
  github_repo: "TriliumNext/Trilium"
links:
  official_site: null
  documentation: https://triliumnotes.org
  repository: "https://github.com/TriliumNext/Trilium"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-only-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Actively developed by the TriliumNext community after the original Trilium; server + web UI with local data directory."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.108.1"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-12-20"
fit:
  use_when:
    - {statement: "You want a structured personal wiki with note trees, clones, attributes, and versioning, self-hosted on your server.", evidence_ids: ["ev-002"]}
    - {statement: "You need rich note types (text, code, canvas, relations) beyond plain Markdown files.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want notes as plain files in a folder you can grep/Git freely; Obsidian/Logseq file vaults fit that model.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot operate a small server/data directory; desktop-only note apps are lower maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A powerful self-hosted knowledge base with scripting and sync, traded against operating its data store instead of just files.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:obsidian", relation: "alternative_to", conditions: "Both organise linked knowledge; Trilium is open-source, self-hosted and database-backed, Obsidian is proprietary local-file based.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:logseq", relation: "alternative_to", conditions: "Both are open-source note apps; Trilium uses hierarchical note trees server-side, Logseq is a local-file outliner.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:joplin"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are note-taking apps for personal knowledge; Trilium is a self-hosted hierarchical note server, while Joplin is a cross-device notebook app with synchronisation."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Trilium's server exposes your whole knowledge base over HTTP; put it behind authentication/TLS (or a VPN), back up the data directory, and review custom scripts/widgets like any server code."
evidence:
  - {id: "ev-001", claim: "The official TriliumNext/Trilium repository publishes Trilium Notes under the GNU Affero General Public License v3.", source_url: "https://github.com/TriliumNext/Trilium", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The TriliumNext repository README documents installation, features, and the self-hosted note server.", source_url: "https://github.com/TriliumNext/Trilium#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TriliumNext/Trilium release tag v0.108.1 confirms latest stable version 0.108.1.", source_url: "https://github.com/TriliumNext/Trilium/releases/tag/v0.108.1", source_tier: "tier1_official_primary", version_scope: "0.108.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TriliumNext/Trilium repository publishes Trilium Notes and its self-hosted note server documentation."
    source_url: "https://github.com/TriliumNext/Trilium"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TriliumNext/Trilium releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/TriliumNext/Trilium/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Joplin site describes Joplin as an open source note-taking app for capturing thoughts and synchronising notes across devices."
    source_url: "https://joplinapp.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Data lives in Trilium's own store (exportable); plan export/backup before committing a knowledge base to it."
spec:
  interface: "gui"
  install_methods: ["installer", "docker", "binary_release"]
  primary_workflows: ["hierarchical_note_taking", "self_hosted_knowledge_base", "note_versioning_and_sync"]
  config_files: ["config.ini in the data directory"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Trilium Notes

## Overview
Trilium Notes is an open-source, self-hostable hierarchical note application (now maintained by TriliumNext). Notes form trees with clones in multiple places, rich attributes/relations, note versioning, scripting, and a full web interface served from your own machine or server, syncing with desktop clients. Where Obsidian/Logseq keep plain files, Trilium keeps a structured data store — more powerful organisation, at the cost of operating it.

## When to use
- You want a structured personal wiki with note trees, clones, attributes, and versioning, self-hosted on your server.
- You need rich note types (text, code, canvas, relations) beyond plain Markdown files.

## When to avoid
- You want notes as plain files in a folder you can grep/Git freely; Obsidian/Logseq file vaults fit that model.
- You cannot operate a small server/data directory; desktop-only note apps are lower maintenance.

## Installation and setup
Install Trilium Notes with the package manager for your platform:
```bash
docker run -d -p 127.0.0.1:8080:8080 -v ~/trilium-data:/home/node/trilium-data triliumnext/trilium:latest
curl -sI http://127.0.0.1:8080 | head -1
```

## Configuration and usage
Server settings live in `config.ini` in the data directory; back up that directory (it is the knowledge base) and keep the instance private:
```bash
ls ~/trilium-data/config.ini && echo "# back up trilium-data/ and put Trilium behind TLS/VPN"
```

## Limitations and trade-offs
- Database-backed, not plain files: grepping your knowledge with shell tools needs exports.
- Self-hosting is part of the deal: updates, backups, and TLS are yours to operate.
- Hierarchical model is powerful but opinions differ from outliner (Logseq) and file-vault (Obsidian) mental models.

## Security and trust
- The web UI exposes every note; require auth and TLS/VPN, never an open internet port.
- Custom scripts/widgets in notes execute in the web app; review imported notes like code.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of TriliumNext/Trilium for the current release.
- Trilium Notes is AGPL-3.0-only licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Trilium repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Trilium README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Data lives in Trilium's own store (exportable); plan export/backup before committing a knowledge base to it.
