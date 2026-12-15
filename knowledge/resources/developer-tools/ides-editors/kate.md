---
schema_version: "2.0.0"
id: "tech:kate"
record_revision: 2
kind: "developer_tool"
name: "Kate"
aliases: ["KDE Kate"]
summary: "KDE text editor for programmers with multi-document views, integrated terminal, highlighting, and LSP support on Linux and other KDE-supported platforms."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "cross-platform", "lsp", "extensible", "local-first"]
maintainer:
  name: "KDE"
  type: "foundation"
  url: "https://kde.org"
external_ids:
  github_repo: "KDE/kate"
links:
  official_site: "https://kate-editor.org/"
  documentation: "https://apps.kde.org/kate/"
  repository: "https://github.com/KDE/kate"
license:
  spdx: (LGPL-2.0-or-later OR MIT)
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source software; exact pricing terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  note: "KDE's flagship multi-document editor, actively released with KDE Frameworks and Plasma as the KDE Applications component."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: 26.12.0
  tracked_majors:
  - major: "26"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You use KDE Plasma and want a fast native editor integrated with KTextEditor highlighting, terminal, and documents.", evidence_ids: ["ev-002"]}
    - {statement: "You need built-in LSP client support, projects, and multiple cursors in a free desktop editor without Electron.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a terminal-only modal editor for SSH work; Kate is a graphical KDE application.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is built around VS Code extensions or JetBrains IDE tooling that Kate does not host.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Native KDE integration and real LSP support in a lightweight GUI, traded against KDE-platform coupling and a smaller extension ecosystem than VS Code.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are extensible GUI code editors with LSP support; Kate is a native KDE C++ editor, VS Code is an Electron extension host.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sublime-text", relation: "alternative_to", conditions: "Both are fast GUI editors for programmers; Kate is KDE/GPL-family and open source, Sublime Text is proprietary with a paid licence.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Both are extensible editors with LSP support; Kate is a GUI KDE editor while Neovim is a terminal-based editor.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Kate plugins and LSP servers execute locally with your privileges; only enable language servers and plugins from trusted sources for untrusted codebases."
evidence:
  - {id: "ev-001", claim: "KDE publishes Kate on apps.kde.org as a fast multi-document, multi-view text editor for programmers with LSP features, under KDE component licences.", source_url: "https://apps.kde.org/kate/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Kate's official site describes highlighting, multiple cursors, an integrated terminal, and language-server support for programmers.", source_url: "https://kate-editor.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: KDE Kate contributions are licensed LGPLv2+ or MIT with SPDX identifiers LGPL-2.0-or-later or MIT per official repository licensing notes. (accessed 2026-12-12).", "source_url": "https://github.com/KDE/kate", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official KDE/kate release v26.12.0 confirms Kate version 26.12.0."
    source_url: "https://github.com/KDE/kate/releases/tag/v26.12.0"
    source_tier: "tier1_official_primary"
    version_scope: "26.12.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official KDE/kate README states contributions are licensed under LGPLv2+ or MIT."
    source_url: "https://raw.githubusercontent.com/KDE/kate/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable KDE release number was not pinned for this record on 2026-12-11; check apps.kde.org/kate before citing one."
  - "Licences span the GPL/LGPL family across KDE components; no single SPDX identifier is recorded here."
spec:
  interface: "gui"
  install_methods: ["apt", "dnf", "homebrew", "flatpak"]
  primary_workflows: ["code_editing", "multi_document_editing", "lsp_editing", "integrated_terminal_work"]
  config_files: ["~/.config/kate/", "~/.config/katerc"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Kate

## Overview
Kate is KDE's text editor aimed at programmers: a native Qt/KDE Frameworks application with multi-document and multi-view editing, syntax highlighting through KTextEditor, an integrated terminal, projects, and an LSP client for language features. It is the default graphical editor in Plasma environments and a capable free alternative for developers who want a native desktop editor rather than an Electron one.

## When to use
- You use KDE Plasma and want a fast native editor integrated with KTextEditor highlighting, terminal, and documents.
- You need built-in LSP client support, projects, and multiple cursors in a free desktop editor without Electron.

## When to avoid
- You want a terminal-only modal editor for SSH work; Kate is a graphical KDE application.
- Your stack is built around VS Code extensions or JetBrains IDE tooling that Kate does not host.

## Installation and setup
Install Kate with the package manager for your platform:
```bash
sudo apt install kate
kate --version
```

## Configuration and usage
Kate stores session and editor settings under `~/.config/kate/`; configure language servers per project rather than globally where secrets or paths differ:
```bash
kate ~/project &
# Settings GUI: enable LSP servers, then open a file to verify diagnostics appear
```

## Limitations and trade-offs
- Best experience is inside KDE; on other desktops some KIO and framework integration is absent or duplicated.
- Extension ecosystem is far smaller than VS Code's marketplace; many workflows rely on LSP servers instead.
- KDE release cadence ties Kate features to Frameworks releases, so distro packaging determines what you get.

## Security and trust
- LSP servers run as subprocesses with your privileges; only auto-start servers you trust for a given codebase.
- The integrated terminal runs shell commands from the GUI; confirm commands before running snippets from untrusted files.

## Version notes
- Exact latest stable release was not pinned for this record; check invent.kde.org/utilities/kate or apps.kde.org/kate for the current release.
- No single SPDX identifier is recorded: Kate components carry GPL/LGPL-family KDE licences; check component terms before redistribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Kate repository and licence | apps.kde.org | 2026-12-11 |
| `ev-002` | Official Kate documentation | kate-editor.org | 2026-12-11 |

**Unknowns:** Exact latest stable KDE release number was not pinned for this record on 2026-12-11; check apps.kde.org/kate before citing one. Licences span the GPL/LGPL family across KDE components; no single SPDX identifier is recorded here.
