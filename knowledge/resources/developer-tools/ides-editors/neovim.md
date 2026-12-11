---
schema_version: "2.0.0"
id: "tech:neovim"
record_revision: 1
kind: "developer_tool"
name: "Neovim"
aliases: ["nvim", "neovim-editor"]
summary: "Extensible modal terminal editor forked from Vim with a Lua-native configuration API, built-in LSP client, tree-sitter, and terminal access."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "terminal", "local-first", "lsp"]
maintainer:
  name: "Neovim contributors"
  type: "community"
  url: "https://neovim.io"
external_ids:
  github_repo: "neovim/neovim"
  context7_id: "/neovim/neovim"
links:
  official_site: "https://neovim.io"
  documentation: "https://neovim.io/doc/user/"
  repository: "https://github.com/neovim/neovim"
  changelog: "https://github.com/neovim/neovim/releases"
  security_advisories: "https://github.com/neovim/neovim/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free open-source editor; Neovim is Apache-2.0 except parts contributed under the Vim license, as stated in LICENSE.txt."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Lua", "C", "Vim script"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained Vim fork; v0.13.0 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.13.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a fast, scriptable terminal editor with modal editing, built-in LSP, and Lua-based configuration."
      evidence_ids: ["ev-002"]
    - statement: "You edit code over SSH or in containers where a local GUI editor is unavailable."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an out-of-the-box GUI IDE with graphical debugging and marketplace extensions (prefer VS Code or Zed)."
      evidence_ids: ["ev-002"]
    - statement: "Your team will not invest in maintaining a shared Lua configuration and plugin set."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extreme customisability and portability traded against a steep configuration and plugin-maintenance learning curve."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:zed"
    relation: "alternative_to"
    source_version_range: ">=0.11"
    target_version_range: ">=1.0"
    conditions: "Both are fast open-source editors; Neovim is terminal/modal/Lua-configured, Zed is a native GUI with built-in collaboration."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vscode"
    relation: "alternative_to"
    source_version_range: ">=0.11"
    target_version_range: ">=1.150"
    conditions: "VS Code provides GUI/plugin-marketplace editing; Neovim provides terminal-first modal editing with the same LSP servers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Neovim supports Go development through LSP clients such as gopls for navigation, completion, and diagnostics."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "lsp_subprocesses", "terminal_shell"]
  trust_notes: "init.lua and plugins execute with your credentials; only load configs from trusted sources and pin plugin revisions in your lockfile."
evidence:
  - id: "ev-001"
    claim: "Neovim v0.13.0 is released on GitHub; LICENSE.txt states Apache-2.0 except parts contributed under the Vim license."
    source_url: "https://github.com/neovim/neovim/releases/tag/v0.13.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Neovim documentation covers Lua configuration, built-in LSP client, tree-sitter, and terminal integration."
    source_url: "https://neovim.io/doc/user/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Neovim lists versioned releases and changes."
    source_url: "https://github.com/neovim/neovim/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Neovim describes the product, its features, and intended use."
    source_url: "https://neovim.io"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.x"
    observed_at: "2026-12-11"
unknowns:
  - "Which specific files remain under the Vim license in a given release should be checked against the release LICENSE.txt."
spec:
  interface: "tui"
  install_methods: ["binary_release", "homebrew", "apt", "scoop", "winget"]
  primary_workflows: ["code_editing", "lsp_navigation", "terminal_workflows", "remote_ssh_editing"]
  config_files: ["init.lua", "init.vim", ".nvim.lua"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Neovim

## Overview
Neovim (`nvim`) is a fork of Vim refactored for extensibility: a Lua configuration API, an async job/terminal system, a built-in Language Server Protocol client, and tree-sitter parsing. It runs everywhere a terminal does, from local shells to remote SSH sessions and dev containers.

## When to use
- Modal, keyboard-driven editing with heavy customisation (keymaps, plugins, macros).
- Editing code on remote machines or inside containers/CI images.
- Terminal-centric workflows where the editor, shell, and tools share one surface.

## When to avoid
- Teams wanting zero-config GUI editing, graphical debuggers, and extension marketplaces.
- Users unwilling to maintain Lua config and plugin updates themselves.

## Installation and setup

```bash
curl -fsSLO https://github.com/neovim/neovim/releases/download/v0.13.0/nvim-linux-x86_64.tar.gz
tar xzf nvim-linux-x86_64.tar.gz
sudo mv nvim-linux-x86_64/bin/nvim /usr/local/bin/
nvim --version
```

Package managers (Homebrew, winget, distro packages) ship the same release line.

## Configuration and usage
User config lives at `~/.config/nvim/init.lua`:

```lua
vim.opt.number = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2

-- Built-in LSP: start a server for the current buffer's filetype
vim.api.nvim_create_autocmd("FileType", {
  pattern = "lua",
  callback = function()
    vim.lsp.start({ name = "lua_ls", cmd = { "lua-language-server" } })
  end,
})
```

Open a project and edit:

```bash
nvim path/to/project
```

Project-local config is restricted by default for security; trust `.nvim.lua` explicitly per directory.

## Limitations and trade-offs
- Power comes from configuration you must own and maintain.
- No built-in graphical debugger UI; DAP support comes from plugins.
- Plugin ecosystem quality varies; pin revisions for reproducible setups.

## Security and trust
- `init.lua`, `.nvim.lua`, and plugins execute arbitrary Lua with your privileges. Never open an untrusted repo's Neovim config without inspection.
- LSP servers and formatters are subprocesses you launch; keep them updated.

## Version notes
- `v0.13.0` is the latest verified stable release as of 2026-12-11.
- Minor releases can change deprecated Lua APIs; read `:help news` after upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.13.0`, Apache-2.0 with Vim-licensed parts | GitHub releases / LICENSE.txt | 2026-12-11 |
| `ev-002` | Lua config, LSP client, tree-sitter | neovim.io/doc/user | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Per-file Vim-license exceptions should be checked in the release LICENSE.txt.
