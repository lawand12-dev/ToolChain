---
schema_version: "2.0.0"
id: "tech:emacs"
record_revision: 2
kind: "developer_tool"
name: "Emacs"
aliases: ["GNU Emacs"]
summary: "Extensible text editor and Lisp programming environment from the GNU Project that combines editing, files, mail, and project tools in one keyboard-driven workspace."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "extensible", "lsp", "local-first"]
maintainer:
  name: "GNU Project (Free Software Foundation)"
  type: "foundation"
  url: "https://www.gnu.org"
links:
  official_site: "https://www.gnu.org/software/emacs/"
  documentation: "https://www.gnu.org/software/emacs/manual/"
  repository: "https://git.savannah.gnu.org/cgit/emacs.git"
  changelog: "https://www.gnu.org/software/emacs/news.html"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-licensed open-source editor from the GNU Project."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Emacs Lisp", "C"]
software_status:
  state: "active"
  note: "GNU Emacs is actively maintained by the GNU Project; packages and major modes extend it far beyond plain text editing."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "31.1"
  tracked_majors: [{"major": "31", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want one extensible editor environment for code, prose, Magit-style Git work, org-mode notes, and shell buffers.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow is keyboard-driven and you live in Emacs Lisp configuration and packages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a lightweight editor that a new contributor can use without learning Emacs concepts and keybindings.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardises on VS Code extensions and workflows that do not port to Emacs packages.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Near-unlimited extensibility in Emacs Lisp, traded against a steep learning curve and configuration maintenance.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Both are extensible keyboard-driven editors; Emacs is a Lisp environment, Neovim is a Lua/Vim-script editor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are full programming editors; Emacs is a single extensible Lisp workspace, VS Code is an extension-host GUI.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vim", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are extensible keyboard-driven editors, with Emacs providing a Lisp environment and Vim providing modal editing with Vim script.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "terminal_shell", "package_subprocesses"]
  trust_notes: "Emacs Lisp packages and init files run with user privileges; only load package archives and configs from trusted sources."
evidence:
  - {id: "ev-001", claim: "GNU Emacs is free software distributed under GPLv3 terms by the GNU Project from its official Savannah repository.", source_url: "https://git.savannah.gnu.org/cgit/emacs.git", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GNU Emacs manuals cover editing, packages, modes, and customisation in the Emacs environment.", source_url: "https://www.gnu.org/software/emacs/manual/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 31.1 confirmed via Official GNU Emacs page news: 'Emacs 31.1 > Released Aug 24, 2026' as newest announcement (30.2 is the 30.x maintenance line). (accessed 2026-12-12).", "source_url": "https://www.gnu.org/software/emacs/", "source_tier": "tier1_official_primary", "version_scope": "31.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check gnu.org/software/emacs before citing one."
spec:
  interface: "tui"
  install_methods: ["apt", "dnf", "homebrew", "winget", "source_build"]
  primary_workflows: ["code_editing", "extensible_customisation", "file_and_project_management", "package_management"]
  config_files: ["~/.emacs.d/init.el", "~/.emacs"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Emacs

## Overview
GNU Emacs is far more than a text editor: it is an extensible programming environment written largely in Emacs Lisp, with buffers for files, shells, terminals, mail, version control, and notes. Core editing is augmented by packages and major modes for almost every language and task, so a mature configuration behaves like a personal IDE tuned over years.

## When to use
- You want one extensible editor environment for code, prose, Magit-style Git work, org-mode notes, and shell buffers.
- Your workflow is keyboard-driven and you live in Emacs Lisp configuration and packages.

## When to avoid
- You need a lightweight editor that a new contributor can use without learning Emacs concepts and keybindings.
- Your team standardises on VS Code extensions and workflows that do not port to Emacs packages.

## Installation and setup
Install Emacs from your package manager or the GNU download page:
```bash
sudo apt install emacs
emacs --version
```

## Configuration and usage
Configuration is Emacs Lisp, conventionally in `~/.emacs.d/init.el`. A minimal, safe start disables the startup screen and enables column numbers:
```lisp
(setq inhibit-startup-screen t
      column-number-mode t)
(package-initialize)
```

## Limitations and trade-offs
- The learning curve is real: buffers, modes, and chords take weeks to become fluent.
- A large init file and many packages can slow startup and create upgrade surprises.
- Emacs Lisp configuration is code you maintain like any other; version it in dotfiles.

## Security and trust
- Treat `init.el` and third-party packages as code execution: review them before loading.
- Shell and compile buffers run commands with your privileges; confirm before running project build targets.

## Version notes
- Exact latest stable release was not pinned for this record; check the GNU Emacs page for the current release.
- Emacs is GPL-3.0-only licensed; packages carry their own licences that must be checked separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GNU Emacs repository and GPLv3 licence | git.savannah.gnu.org | 2026-12-11 |
| `ev-002` | Official Emacs manuals | gnu.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check gnu.org/software/emacs before citing one.
