---
schema_version: "2.0.0"
id: "tech:notepad-plus-plus"
record_revision: 2
kind: "developer_tool"
name: "Notepad++"
aliases: ["Notepad Plus Plus"]
summary: "Free source editor for Windows built on Scintilla with syntax highlighting, macros, plug-ins, and multi-file search, distributed under GPLv3-or-later terms."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "gpl", "local-first"]
maintainer:
  name: "Notepad++ contributors"
  type: "community"
  url: "https://notepad-plus-plus.org"
external_ids:
  github_repo: "notepad-plus-plus/notepad-plus-plus"
links:
  official_site: "https://notepad-plus-plus.org/"
  documentation: "https://notepad-plus-plus.org/docs/"
  repository: "https://github.com/notepad-plus-plus/notepad-plus-plus"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later licensed free and open-source editor for Windows."
  status: "verified"
platforms: ["windows"]
languages: ["C++"]
software_status:
  state: "active"
  note: "Windows-only Scintilla editor; a Notepad replacement with macros, plug-ins, and multi-file replace."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.9.9.1"
  tracked_majors:
    - major: '6'
      status: eol
      released_at: '2015-06-12'
      eol_at: '2016-09-21'
    - major: '7'
      status: eol
      released_at: '2016-09-22'
      snapshot_path: "knowledge/versions/tech-notepad-plus-plus/7.md"
      migration_url: "https://endoflife.date/api/v1/products/notepad-plus-plus/releases/6.9"
      eol_at: '2021-06-07'
    - major: '8'
      status: current
      released_at: '2021-06-06'
fit:
  use_when:
    - {statement: "You are on Windows and want a free, fast editor for quick edits, log inspection, encoding fixes, and search and replace.", evidence_ids: ["ev-002"]}
    - {statement: "You need macros, plug-ins, and multi-file find/replace without adopting a full IDE.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a native macOS or Linux editor; Notepad++ is Windows-only.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow depends on LSP, debugging, or extensions that only exist for VS Code or IntelliJ.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Lightweight GPL Windows editing with macros and plug-ins, traded against no native non-Windows build and IDE-grade language features.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are desktop code editors on Windows; Notepad++ is a lightweight GPL Scintilla editor, VS Code is an extension-host platform.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Both are fast source editors with macros and plug-ins; Notepad++ is a Windows GUI, Neovim is a terminal editor.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:sublime-text"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are desktop GUI text/code editors; Notepad++ is Windows GPL Scintilla-based, Sublime Text is a cross-platform commercial editor."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "plugin_subprocesses"]
  trust_notes: "Notepad++ plug-ins and macros run with user privileges; only install plug-ins from trusted sources and review shared macro/config files."
evidence:
  - {id: "ev-001", claim: "The official notepad-plus-plus/notepad-plus-plus repository publishes Notepad++ under GPLv3-or-later terms.", source_url: "https://github.com/notepad-plus-plus/notepad-plus-plus", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Notepad++ documentation covers editing features, plug-ins, macros, settings, and supported languages.", source_url: "https://notepad-plus-plus.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official notepad-plus-plus/notepad-plus-plus release v8.9.9.1 confirms latest stable version 8.9.9.1.", source_url: "https://github.com/notepad-plus-plus/notepad-plus-plus/releases/tag/v8.9.9.1", source_tier: "tier1_official_primary", version_scope: "8.9.9.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official notepad-plus-plus/notepad-plus-plus releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/notepad-plus-plus/notepad-plus-plus/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official notepad-plus-plus/notepad-plus-plus releases page lists versioned releases with publication dates."
    source_url: "https://github.com/notepad-plus-plus/notepad-plus-plus/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Sublime Text site describes Sublime Text as the sophisticated text editor for code, markup and prose."
    source_url: "https://www.sublimetext.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check notepad-plus-plus.org downloads before citing one."
  - "Plug-in licences and maintenance vary per plug-in; confirm terms for any plug-in you standardise on."
spec:
  interface: "gui"
  install_methods: ["installer", "winget"]
  primary_workflows: ["code_editing", "multi_file_search_and_replace", "macro_recording", "log_and_text_inspection"]
  config_files: ["%APPDATA%/Notepad++/config.xml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Notepad++

## Overview
Notepad++ is a free, GPL-licensed source editor for Windows built on the Scintilla editing component. It adds syntax highlighting for many languages, a plugin/macro system, multi-file find and replace, and document-map conveniences to a plain Notepad-style workflow, without becoming a full IDE.

## When to use
- You are on Windows and want a free, fast editor for quick edits, log inspection, encoding fixes, and search and replace.
- You need macros, plug-ins, and multi-file find/replace without adopting a full IDE.

## When to avoid
- You require a native macOS or Linux editor; Notepad++ is Windows-only.
- Your workflow depends on LSP, debugging, or extensions that only exist for VS Code or IntelliJ.

## Installation and setup
Install Notepad++ from notepad-plus-plus.org (winget shown):
```powershell
winget install Notepad++.Notepad++
notepad++ --help
```

## Configuration and usage
Settings and session state live in `%APPDATA%\Notepad++\config.xml`; open files from PowerShell like a default editor:
```powershell
notepad++ .\src\main.cpp
# config.xml stores settings, shortcuts, and plugin state; back it up with dotfiles
```

## Limitations and trade-offs
- Windows-only: macOS/Linux users need VS Code, Sublime Text, or a terminal editor instead.
- No built-in LSP or debugger; language intelligence is limited compared with full IDEs.
- Plug-in quality and maintenance vary widely across the plugin list.

## Security and trust
- Macros and plug-ins execute with user privileges; review imported macro files before running them.
- Keep the editor updated from the official site; downloaded plug-in DLLs are code you choose to load.

## Version notes
- Exact latest stable release was not pinned for this record; check notepad-plus-plus.org downloads for the current release.
- Notepad++ is GPL-3.0-or-later licensed; individual plug-ins carry their own licences.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Notepad++ repository and GPL licence | github.com | 2026-12-11 |
| `ev-002` | Official Notepad++ documentation | notepad-plus-plus.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check notepad-plus-plus.org downloads before citing one. Plug-in licences and maintenance vary per plug-in; confirm terms for any plug-in you standardise on.
