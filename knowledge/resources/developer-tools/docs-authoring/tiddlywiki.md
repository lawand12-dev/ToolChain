---
schema_version: "2.0.0"
id: "tech:tiddlywiki"
record_revision: 2
kind: "developer_tool"
name: "TiddlyWiki"
aliases: ["TiddlyWiki5"]
summary: "Non-linear personal web notebook that runs as a single HTML file or Node.js server edition, organising linked tiddlers with tags and filters."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "local-first", "documentation", "self-hosted", "javascript"]
maintainer:
  name: "UnaMesa Association"
  type: "foundation"
  url: "https://tiddlywiki.com/"
external_ids:
  github_repo: "TiddlyWiki/TiddlyWiki5"
links:
  official_site: "https://tiddlywiki.com/"
  documentation: "https://tiddlywiki.com/static/License.html"
  repository: "https://github.com/TiddlyWiki/TiddlyWiki5"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-running single-file wiki/notebook, usable offline in a browser or as a Node.js server edition."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.4.1"
  tracked_majors:
    - major: '5'
      status: current
      released_at: "2026-07-10"
fit:
  use_when:
    - {statement: "You want a personal, non-linear notebook stored in one portable HTML file you fully control.", evidence_ids: ["ev-002"]}
    - {statement: "You need a server edition via Node.js for multi-device access to your own tiddlers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a multi-user publishing wiki with accounts and permissions; MediaWiki or BookStack fit teams better.", evidence_ids: ["ev-002"]}
    - {statement: "You want conventional notebook sync built in; Joplin provides that model instead of TiddlyWiki's file model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "One-file portability and total user control of notes, traded against single-user focus and weak built-in publishing or permissions.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:joplin", relation: "alternative_to", conditions: "Both store notes locally; Joplin is a conventional notebook app with sync, TiddlyWiki is a single-file non-linear wiki.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:obsidian", relation: "alternative_to", conditions: "Both are local-first, link-centric note tools; Obsidian uses a folder of Markdown files, TiddlyWiki uses tiddlers in one HTML file.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TiddlyWiki can be installed with npm install -g tiddlywiki and used as a Node.js application."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "mixed"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "A TiddlyWiki HTML file can contain JavaScript that runs when opened; only open tiddlers/files from trusted sources and back up single files carefully."
evidence:
  - {id: "ev-001", claim: "The official TiddlyWiki5 repository publishes TiddlyWiki as open-source software under a permissive BSD 3-Clause License.", source_url: "https://github.com/TiddlyWiki/TiddlyWiki5", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official TiddlyWiki license page states TiddlyWiki is published under a permissive BSD 3-Clause License.", source_url: "https://tiddlywiki.com/static/License.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TiddlyWiki/TiddlyWiki5 release tag v5.4.1 confirms latest stable version 5.4.1.", source_url: "https://github.com/TiddlyWiki/TiddlyWiki5/releases/tag/v5.4.1", source_tier: "tier1_official_primary", version_scope: "5.4.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TiddlyWiki/TiddlyWiki5 releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/TiddlyWiki/TiddlyWiki5/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TiddlyWiki5 repository describes using TiddlyWiki on Node.js, with npm install -g tiddlywiki commands for the command line tools."
    source_url: "https://github.com/TiddlyWiki/TiddlyWiki5"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check tiddlywiki.com before citing one."
spec:
  interface: "browser"
  install_methods: ["installer", "npm"]
  primary_workflows: ["personal_wiki", "non_linear_note_taking", "single_file_knowledge_base", "tagged_tiddler_organisation"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# TiddlyWiki

## Overview
TiddlyWiki is a non-linear personal web notebook that runs entirely in your browser as a single HTML file, or as a Node.js server edition. Content is stored as small linked chunks called tiddlers, organised with tags, links, and filters rather than a rigid hierarchy. It is BSD-3-Clause licensed open-source software designed so users keep their information under their own control without complicated server infrastructure for the single-file edition.

## When to use
- You want a personal, non-linear notebook stored in one portable HTML file you fully control.
- You need a server edition via Node.js for multi-device access to your own tiddlers.

## When to avoid
- You need a multi-user publishing wiki with accounts and permissions; MediaWiki or BookStack fit teams better.
- You want conventional notebook sync built in; Joplin provides that model instead of TiddlyWiki's file model.

## Installation and setup
Download the empty-workspace HTML file from tiddlywiki.com, or install the Node.js edition:
```bash
npm install -g tiddlywiki
tiddlywiki --version
```

## Configuration and usage
Serve a wiki folder with the Node edition, or simply open the single HTML file in a browser:
```bash
mkdir wiki && cd wiki && tiddlywiki --init server
tiddlywiki --listen port=8080
```

## Limitations and trade-offs
- Single-wiki file model suits personal use; multi-user permissions and publishing are not its strengths.
- The single HTML file holds everything, so large media collections bloat or strain it.
- Wikitext and filter syntax are their own learning curve versus plain Markdown folders.

## Security and trust
- Tiddler JavaScript runs in the browser context when the file is opened; treat wiki files like documents from untrusted sources.
- Back up the HTML file deliberately; it is both the application and the database.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- TiddlyWiki is BSD-3-Clause licensed; the official license page tracks the current release line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official TiddlyWiki5 repository publishes TiddlyWiki as open-source software under a p | github.com | 2026-12-11 |
| `ev-002` | The official TiddlyWiki license page states TiddlyWiki is published under a permissive BSD | tiddlywiki.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Exact latest stable release number was not pinned for this record on 2026-12-11; check tiddlywiki.com before citing one.
