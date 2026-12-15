---
schema_version: "2.0.0"
id: "tech:joplin"
record_revision: 2
kind: "developer_tool"
name: "Joplin"
aliases: ["Joplin notes"]
summary: "Open-source note-taking app storing Markdown notes locally with optional synchronisation, end-to-end encryption, and clients for desktop, mobile, and terminal."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "local-first", "markdown", "desktop", "cross-platform", "documentation"]
maintainer:
  name: "Joplin contributors"
  type: "community"
  url: "https://joplinapp.org/"
external_ids:
  github_repo: "laurent22/joplin"
links:
  official_site: "https://joplinapp.org/"
  documentation: "https://joplinapp.org/help/"
  repository: "https://github.com/laurent22/joplin"
license:
  spdx: "AGPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-or-later open-source software; optional paid synchronisation services are separate."
  status: "verified"
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Actively developed cross-platform notes application (Electron desktop, mobile, CLI) with local-first Markdown storage and sync options."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.7.24"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-05-24'
    - major: '2'
      status: unknown
      released_at: '2021-05-15'
    - major: '3'
      status: current
      released_at: '2024-03-21'
fit:
  use_when:
    - {statement: "You want Markdown notes across desktop and phone with local storage and optional self-hosted or cloud sync.", evidence_ids: ["ev-002"]}
    - {statement: "You need end-to-end encrypted sync for personal or team notes without handing plaintext to a vendor cloud.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a read-only published wiki or documentation site; Joplin is a notes app, not a publishing CMS like BookStack.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow depends on graph-view note linking as the core model; Logseq or Obsidian centre that experience instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Local-first Markdown notes with encrypted sync across platforms, traded against a general note app rather than a publishing or PKM-graph tool.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:obsidian", relation: "alternative_to", conditions: "Both store Markdown notes locally; Joplin adds built-in multi-device sync concepts, Obsidian centres a vault/plugin local-first model.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:logseq", relation: "alternative_to", conditions: "Both are local-first note tools; Logseq is outline/block-reference centric, Joplin is a conventional notebook app with sync and sharing.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:notion", relation: "alternative_to", conditions: "Both organise notes and project information; Joplin stores Markdown notes locally with sync while Notion is a hosted collaborative workspace.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "Joplin notes are local by default and sync targets receive encrypted data when end-to-end encryption is enabled; protect sync credentials and master passwords like any password vault."
evidence:
  - {id: "ev-001", claim: "The official laurent22/joplin repository states code is licensed under AGPL-3.0-or-later unless a directory contains its own LICENSE file.", source_url: "https://github.com/laurent22/joplin", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Joplin site documents its cross-platform Markdown notes apps, local storage, synchronisation, and end-to-end encryption options.", source_url: "https://joplinapp.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official laurent22/joplin release v3.7.24 confirms latest stable version 3.7.24.","source_url":"https://github.com/laurent22/joplin/releases/tag/v3.7.24","source_tier":"tier1_official_primary","version_scope":"3.7.24","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official laurent22/joplin releases page publishes the 3.x release history used for tracked majors.'
    source_url: https://github.com/laurent22/joplin/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official Joplin help pages document notes, synchronisation, and end-to-end encryption options.'
    source_url: https://joplinapp.org/help/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check joplinapp.org before citing one."
  - "Some sub-directories carry their own licence files instead of the AGPL default; check component licences before redistributing builds."
spec:
  interface: "gui"
  install_methods: ["installer", "npm"]
  primary_workflows: ["markdown_note_taking", "encrypted_note_sync", "mobile_and_desktop_notes", "terminal_note_management"]
  config_files: ["~/.config/joplin/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Joplin

## Overview
Joplin is an open-source note-taking application that stores notes as Markdown locally on desktop, mobile, and terminal clients. Notes can synchronise to file systems, cloud storage, Joplin Cloud, or a self-hosted Joplin Server, with end-to-end encryption so sync targets only hold ciphertext. It suits people who want a conventional notebook model — notebooks, tags, attachments, reminders, and web clipping — without locking their notes into a proprietary format.

## When to use
- You want Markdown notes across desktop and phone with local storage and optional self-hosted or cloud sync.
- You need end-to-end encrypted sync for personal or team notes without handing plaintext to a vendor cloud.

## When to avoid
- You want a read-only published wiki or documentation site; Joplin is a notes app, not a publishing CMS like BookStack.
- Your workflow depends on graph-view note linking as the core model; Logseq or Obsidian centre that experience instead.

## Installation and setup
Install Joplin with the desktop installer or the terminal CLI package:
```bash
npm install -g joplin
joplin --version
```

## Configuration and usage
Profiles and notes live in the local profile directory; enable end-to-end encryption before configuring any sync target:
```bash
joplin help commands 2>/dev/null | head -20 || echo "open the Joplin desktop app to finish profile setup"
```

## Limitations and trade-offs
- Notebook model rather than graph/PKM-first design; linking and backlink workflows trail Obsidian and Logseq.
- Sync is an added subsystem to operate or pay for; self-hosting Joplin Server is extra infrastructure versus pure local tools.
- Rendering Markdown plugins and attachments increase client complexity versus a plain folder of .md files.

## Security and trust
- Enable end-to-end encryption before syncing sensitive notebooks; sync credentials and the encryption password are high-value secrets.
- Local profiles hold plaintext notes on disk; rely on OS disk encryption for devices that leave your control.

## Version notes
- Exact latest stable release was not pinned for this record; check joplinapp.org downloads or GitHub releases of laurent22/joplin.
- Joplin code defaults to AGPL-3.0-or-later, with some directories carrying their own licence files.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Joplin repository and AGPL-3.0-or-later licence | github.com | 2026-12-11 |
| `ev-002` | Official Joplin site | joplinapp.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check joplinapp.org before citing one. Some sub-directories carry their own licence files instead of the AGPL default; check component licences before redistributing builds.
