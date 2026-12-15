---
schema_version: "2.0.0"
id: "tech:vim"
record_revision: 2
kind: "developer_tool"
name: "Vim"
aliases: ["Vi IMproved"]
summary: "Modal terminal text editor descended from Vi, with a mature Vimscript and plugin ecosystem, available on virtually every Unix-like system and Windows."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "terminal", "cli-first", "local-first", "extensible", "cross-platform"]
maintainer:
  name: "Vim project"
  type: "community"
  url: "https://www.vim.org"
external_ids:
  github_repo: "vim/vim"
links:
  official_site: "https://www.vim.org/"
  documentation: "https://www.vim.org/docs.php"
  repository: "https://github.com/vim/vim"
license:
  spdx: "Vim"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source software; exact pricing terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["C", "Vimscript"]
software_status:
  state: "active"
  note: "Decades-old modal editor still widely shipped; Vim 9 line is the maintained branch, with Neovim as a separate fork."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.2.1514"
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You work over SSH or in tmux and want one modal editor available on almost every host without a GUI.", evidence_ids: ["ev-002"]}
    - {statement: "You rely on Vim motions, macros, and registers for fast edits across many files and languages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want built-in LSP, a graphical debugger, or extensions managed in-app; Vim needs plugins for those.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardises on Neovim as its maintained Vim fork with a Lua configuration ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Unmatched reach and keystroke efficiency, traded against a steep modal learning curve and plugin-based modern features.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Both are Vim-family modal editors; Vim is Bram Moolenaar's original line and its own licence, Neovim is a Lua-configured fork.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:emacs", relation: "alternative_to", conditions: "Both are keyboard-driven extensible editors; Vim is a modal terminal editor, Emacs is a Lisp-based environment with Magit-grade tooling.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are code editors; Vim is a modal terminal editor while VS Code is a graphical extensible IDE.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Vim scripts and plugins execute with your privileges, and compatible mode settings in cloned dotfiles can run code; only load trusted vimrc and plugin files."
evidence:
  - {id: "ev-001", claim: "The official vim/vim repository publishes Vim under the Vim licence terms, a GPL-compatible licence specific to the project.", source_url: "https://github.com/vim/vim", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Vim site documents downloads, documentation, and the current Vim 9 development line for all major platforms.", source_url: "https://www.vim.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official LICENSE file in vim/vim contains the Vim license text.","source_url":"https://raw.githubusercontent.com/vim/vim/master/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 9.2.1514 confirmed via Official Vim GitHub tags page: newest tag is v9.2.1514, above v9.2.1513 and the preceding sequential patch tags (the repo publishes tags, no GitHub Release objects). (accessed 2026-12-12).", "source_url": "https://github.com/vim/vim/tags", "source_tier": "tier1_official_primary", "version_scope": "9.2.1514", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Copying section: Vim is Charityware with no restrictions on using/distributing an unmodified copy and GPL-compatible license summary; donation encouraged, no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/vim/vim", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check vim.org before citing one."
  - "No single SPDX identifier is recorded here for the Vim licence; check vim.org licence terms before redistributing modified Vim."
spec:
  interface: "tui"
  install_methods: ["apt", "dnf", "homebrew", "winget", "source_build"]
  primary_workflows: ["modal_text_editing", "terminal_code_editing", "scripted_editing", "remote_server_editing"]
  config_files: ["~/.vimrc", "~/.vim/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Vim

## Overview
Vim is the modal text editor descended from Vi: normal, insert, visual, and command-line modes make editing a composable language of motions, operators, and macros rather than pointing and clicking. It ships on virtually every Unix-like system and Windows, carries a deep Vimscript and plugin ecosystem, and is the default editor countless remote and container environments provide. Neovim is a separate maintained fork; this record tracks upstream Vim itself.

## When to use
- You work over SSH or in tmux and want one modal editor available on almost every host without a GUI.
- You rely on Vim motions, macros, and registers for fast edits across many files and languages.

## When to avoid
- You want built-in LSP, a graphical debugger, or extensions managed in-app; Vim needs plugins for those.
- Your team standardises on Neovim as its maintained Vim fork with a Lua configuration ecosystem.

## Installation and setup
Install Vim with the package manager for your platform:
```bash
sudo apt install vim
vim --version
```

## Configuration and usage
Put personal settings in `~/.vimrc`; share only portable options with your team, and keep machine-specific paths out of committed dotfiles:
```bash
cat >> ~/.vimrc <<'EOF'
set number relativenumber expandtab shiftwidth=4
EOF
vim --cmd 'set nomore' --version | head -1
```

## Limitations and trade-offs
- Modal editing has a real learning curve; accidental mode confusion is the classic beginner failure.
- Modern features such as LSP, tree-sitter, and fuzzy finding arrive via plugins whose quality and maintenance vary.
- Upstream Vim 9 and the Neovim fork now diverge in configuration language and APIs; pick one per team.

## Security and trust
- Plugins and vimrc files run arbitrary code with your privileges; treat cloned dotfiles like shell scripts.
- Vim swap and undo files can contain sensitive text; configure persistent undo locations deliberately on shared hosts.

## Version notes
- Exact latest stable release was not pinned for this record; check vim.org download pages for the current release.
- Vim uses its own licence rather than a standard SPDX identifier in this record; check vim.org licence terms before redistributing modified Vim.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Vim repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Vim documentation | vim.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check vim.org before citing one. No single SPDX identifier is recorded here for the Vim licence; check vim.org licence terms before redistributing modified Vim.
