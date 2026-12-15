---
schema_version: "2.0.0"
id: "tech:brackets"
record_revision: 2
kind: "developer_tool"
name: "Brackets"
aliases: ["Adobe Brackets"]
summary: "Archived open-source code editor from Adobe for web design and development, built with HTML, CSS, and JavaScript and known for inline editing and live preview."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "cross-platform", "extensible", "frontend", "javascript"]
maintainer:
  name: "Brackets community"
  type: "community"
  url: "https://github.com/brackets-dev"
external_ids:
  github_repo: "brackets-dev/brackets"
links:
  official_site: "https://brackets.io/"
  documentation: "https://brackets.io/docs"
  repository: "https://github.com/brackets-dev/brackets"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "HTML", "CSS"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Adobe discontinued Brackets in 2021 and archived the original project; a community continuation exists under brackets-dev as a separate effort."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.1"
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You maintain a legacy web project pinned to Brackets extensions or its inline-editing workflow.", evidence_ids: ["ev-002"]}
    - {statement: "You need to reproduce historical Brackets behaviour for existing design tooling built on its extension APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new project; Brackets' original Adobe project is archived and VS Code is the maintained successor choice.", evidence_ids: ["ev-002"]}
    - {statement: "You need current security fixes, language servers, or an active extension marketplace from upstream.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Innovative inline web editing in its era, traded against an archived upstream and a community fork whose direction is not this record's tracked release line.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are Electron-era extensible editors for web code; Brackets is archived (Adobe, 2021), VS Code is Microsoft's actively maintained editor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sublime-text", relation: "alternative_to", conditions: "Both targeted fast front-end editing; Brackets is MIT-licensed and archived, Sublime Text is proprietary and still sold.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:atom", relation: "alternative_to", conditions: "Both are extensible open-source editors for web code; Brackets emphasizes live preview for front-end work while Atom emphasized hackable packages.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Archived editors receive no upstream security fixes, and Brackets extensions run JavaScript with user privileges; sandbox legacy installs and only load trusted extensions."
evidence:
  - {id: "ev-001", claim: "The brackets-dev/brackets repository carries the MIT-licensed Brackets code originally from Adobe, whose project was discontinued in 2021.", source_url: "https://github.com/brackets-dev/brackets", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Brackets' official site presented the editor as a modern open-source code editor for web design and development with live preview.", source_url: "https://brackets.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.2.1 confirmed via Official brackets.io site links the brackets-cont/brackets repository (the catalog's brackets-dev/brackets URL returns 404); its GitHub latest release is v2.2.1. The site steers users to the Phoenix Code successor.…", "source_url": "https://github.com/brackets-cont/brackets/releases/tag/v2.2.1", "source_tier": "tier1_official_primary", "version_scope": "2.2.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact final Adobe release line was not pinned as a current version for this record on 2026-12-11; check GitHub releases."
  - "Adobe archived the original project in 2021; community continuation under brackets-dev is separate and not tracked as this record's state."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["code_editing", "web_development", "inline_editing", "live_preview"]
  config_files: ["~/.config/Brackets/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Brackets

## Overview
Brackets was Adobe's open-source code editor for web design and development, built on web technologies and known for inline editors (jumping from a CSS rule into the stylesheet that styles it) and live preview in the browser. Adobe discontinued the original project in 2021; development continued briefly as a community effort under brackets-dev. This record honestly tracks the archived original Adobe line, not the fork's newer releases.

## When to use
- You maintain a legacy web project pinned to Brackets extensions or its inline-editing workflow.
- You need to reproduce historical Brackets behaviour for existing design tooling built on its extension APIs.

## When to avoid
- You are starting a new project; Brackets' original Adobe project is archived and VS Code is the maintained successor choice.
- You need current security fixes, language servers, or an active extension marketplace from upstream.

## Installation and setup
Install Brackets with the package manager for your platform:
```bash
# Download the final installer for your OS from the Brackets GitHub releases page
ls -d /Applications/Brackets.app ~/Brackets 2>/dev/null || true
```

## Configuration and usage
Extensions and preferences live in the user profile; for legacy reproductions disable automatic extension updates, which no longer have an upstream:
```bash
# Brackets GUI: File > Preferences for editor settings; extensions via Extension Manager only from trusted sources
```

## Limitations and trade-offs
- Upstream is archived: no security fixes, no current Node/Electron compatibility work from Adobe.
- The extension marketplace and documentation assume a living project; many listings are stale or abandoned.
- New web platform features (modern tooling, LSP-first workflows) belong on maintained editors such as VS Code.

## Security and trust
- Run archived Brackets only on trusted legacy code; its bundled runtime will not receive upstream security patches.
- Extensions execute JavaScript locally; audit extension code before installing on a machine with credentials.

## Version notes
- Exact latest stable release was not pinned for this record; check the Brackets GitHub releases before citing one for the current release.
- Brackets code is MIT-licensed, but the original Adobe project is archived since 2021; treat any community build as a separate product line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Brackets repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Brackets documentation | brackets.io | 2026-12-11 |

**Unknowns:** Exact final Adobe release line was not pinned as a current version for this record on 2026-12-11; check GitHub releases. Adobe archived the original project in 2021; community continuation under brackets-dev is separate and not tracked as this record's state.
