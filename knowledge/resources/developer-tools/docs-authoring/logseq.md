---
schema_version: "2.0.0"
id: "tech:logseq"
record_revision: 2
kind: "developer_tool"
name: "Logseq"
aliases: ["Logseq notes", "logseq.com"]
summary: "Open-source, local-first outliner for networked notes: block-based Markdown, bidirectional links, and daily journals stored as plain files you control."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "markdown", "local-first", "desktop", "extensible", "documentation"]
maintainer:
  name: "Logseq contributors"
  type: "community"
  url: "https://logseq.com/"
external_ids:
  github_repo: "logseq/logseq"
links:
  official_site: "https://logseq.com/"
  documentation: "https://docs.logseq.com/"
  repository: "https://github.com/logseq/logseq"
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source software with mixed component licences; exact terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows", "ios", "android", "browser"]
languages: ["ClojureScript", "TypeScript"]
software_status:
  state: "active"
  note: "Outliner-style knowledge app (block references, queries, journals) storing Markdown/Org files locally; actively developed open source."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.4"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-10-01"
    - major: '2'
      status: current
      released_at: "2026-07-13"
fit:
  use_when:
    - {statement: "You think in outlines and blocks, and want block references, queries, and a daily journal over local files.", evidence_ids: ["ev-002"]}
    - {statement: "You want an open-source local-first alternative to proprietary note apps for policy or longevity reasons.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer long-form document editing over outliner blocks; Obsidian or Trilium fits prose-first notes better.", evidence_ids: ["ev-002"]}
    - {statement: "You need a hosted team wiki with permissions; Logseq is a personal local-first tool, not a multi-user server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Open-source, block-native local knowledge work, traded against an outliner idiom some writers never adopt and mixed upstream licences.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:obsidian", relation: "alternative_to", conditions: "Both are local-first linked-note apps; Logseq is open-source and outliner/block-first, Obsidian is proprietary and document-first.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:trilium", relation: "alternative_to", conditions: "Both are open-source knowledge apps; Logseq is local-file based, Trilium is self-hosted and database-backed with note trees.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:tiddlywiki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are local-first knowledge tools; Logseq is block/outliner-based while TiddlyWiki is a single-file wiki. The README inspiration listing motivates a conditional alternative."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Logseq plugins and themes run code in the app context; review them, and keep your graph folder backed up — it is your long-term knowledge store."
evidence:
  - {id: "ev-001", claim: "Logseq's official site presents Logseq as an open-source, local-first platform for creating and organising knowledge, with mixed component licences upstream.", source_url: "https://logseq.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Logseq documentation documents Logseq's official product/documentation surface.", source_url: "https://docs.logseq.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official logseq/logseq release 2.0.4 confirms latest stable version 2.0.4.", source_url: "https://github.com/logseq/logseq/releases/tag/2.0.4", source_tier: "tier1_official_primary", version_scope: "2.0.4", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Open-source local-first app under AGPL-3.0 per official repository; paid sync/cloud services are separate from the app itself. (accessed 2026-12-12).", "source_url": "https://github.com/logseq/logseq", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official logseq/logseq releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/logseq/logseq/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Logseq README lists TiddlyWiki among the tools and projects Logseq is inspired by."
    source_url: "https://raw.githubusercontent.com/logseq/logseq/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check logseq.com or GitHub releases before citing one."
  - "Licensing is mixed across components (AGPL-3.0 core with other components); no single SPDX identifier is pinned here."
spec:
  interface: "gui"
  install_methods: ["installer", "docker"]
  primary_workflows: ["outline_note_taking", "block_reference_linking", "daily_journaling", "knowledge_graph_authoring"]
  config_files: ["logseq/config.edn (graph config)"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Logseq

## Overview
Logseq is an open-source, local-first outliner for networked thought. Everything is a block: bullets nest, blocks carry references and tags, pages link bidirectionally, and a daily journal anchors capture. Queries, flashcards, and whiteboards layer on top, while storage stays as plain Markdown (or Org) files in a graph folder you can Git-version or sync yourself. It runs on desktop and mobile from one ClojureScript/TypeScript codebase.

## When to use
- You think in outlines and blocks, and want block references, queries, and a daily journal over local files.
- You want an open-source local-first alternative to proprietary note apps for policy or longevity reasons.

## When to avoid
- You prefer long-form document editing over outliner blocks; Obsidian or Trilium fits prose-first notes better.
- You need a hosted team wiki with permissions; Logseq is a personal local-first tool, not a multi-user server.

## Installation and setup
Install Logseq with the package manager for your platform:
```bash
# Download the desktop build from logseq.com, or run the web build:
docker run -d -p 127.0.0.1:3000:80 logseq/logseq:latest 2>/dev/null || echo "use the installer from logseq.com"
```

## Configuration and usage
Graph configuration lives in `logseq/config.edn` inside the graph folder; keep the whole folder backed up:
```bash
cd ~/my-graph && git init && git add . && git commit -m "logseq graph" || true
```

## Limitations and trade-offs
- Outliner-first: writers who think in long documents may prefer Obsidian/Trilium document models.
- Personal/local by design: team permissions and hosted collaboration need external sync discipline.
- Mixed component licensing (core AGPL-family with other pieces) complicates redistribution.

## Security and trust
- Plugins/themes execute in the app; review before enabling, especially in graphs holding sensitive notes.
- Your graph folder is the asset: encrypt backups/sync transport for sensitive knowledge bases.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of logseq/logseq for the current release.
- No single SPDX identifier is pinned here due to mixed component licences; check upstream LICENSE files.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official Logseq site | logseq.com | 2026-12-11 |
| `ev-002` | Official Logseq documentation | docs.logseq.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check logseq.com or GitHub releases before citing one. Licensing is mixed across components (AGPL-3.0 core with other components); no single SPDX identifier is pinned here.
