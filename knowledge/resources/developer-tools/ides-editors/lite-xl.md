---
schema_version: "2.0.0"
id: "tech:lite-xl"
record_revision: 2
kind: "developer_tool"
name: "Lite XL"
aliases: ["LiteXL editor"]
summary: "Lightweight fast text editor written in C and Lua, a community fork of Lite Editor, with a small core, scriptable configuration, and plugin support."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "cross-platform", "local-first", "extensible"]
maintainer:
  name: "Lite XL contributors"
  type: "community"
  url: "https://github.com/lite-xl"
external_ids:
  github_repo: "lite-xl/lite-xl"
links:
  official_site: "https://lite-xl.com/"
  documentation: "https://lite-xl.com/user-guide/introduction/"
  repository: "https://github.com/lite-xl/lite-xl"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Lua", "C"]
software_status:
  state: "active"
  note: "Community-maintained fork of the Lite editor with a small C core and Lua configuration; releases continue on GitHub."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1.8"
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2021-03-20"
    - major: '2'
      status: current
      released_at: "2021-08-17"
fit:
  use_when:
    - {statement: "You want a tiny, fast GUI editor that starts instantly and is configured entirely in Lua.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a small hackable core with plugins over a large Electron editor for everyday text work.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full IDE with integrated LSP, debugging, and marketplace extensions out of the box.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow is terminal-modal editing; Lite XL is a graphical editor, so Vim/Neovim fit SSH work better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tiny footprint and Lua hackability, traded against a deliberately small core where IDE features arrive as community plugins of varying maturity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:micro-editor", relation: "alternative_to", conditions: "Both are small fast editors; Lite XL is a GUI C/Lua editor, Micro is a terminal editor written in Go.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are extensible GUI editors; Lite XL is a minimal MIT-licensed Lua editor, VS Code is a large Electron platform with a marketplace.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Lite XL and Neovim are both extensible code editors, with Lite XL as a Lua-configured GUI editor and Neovim extending Vim modal editing.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Lite XL loads Lua plugins and configuration with user privileges; only enable plugins from trusted sources, as Lua code runs unsandboxed in the editor process."
evidence:
  - {id: "ev-001", claim: "The official lite-xl/lite-xl repository publishes Lite XL under the MIT licence as a lightweight text editor written in C and Lua.", source_url: "https://github.com/lite-xl/lite-xl", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Lite XL's official site presents the editor as a lightweight, fast, Lua-configured code editor descended from Lite Editor.", source_url: "https://lite-xl.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official lite-xl/lite-xl release v2.1.8 confirms latest stable version 2.1.8.","source_url":"https://github.com/lite-xl/lite-xl/releases/tag/v2.1.8","source_tier":"tier1_official_primary","version_scope":"2.1.8","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official lite-xl/lite-xl releases page publishes the 2.x release history used for tracked majors.'
    source_url: https://github.com/lite-xl/lite-xl/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check lite-xl.com downloads before citing one."
  - "Plugin maturity varies by community plugin; core editor support does not imply every plugin is maintained."
spec:
  interface: "gui"
  install_methods: ["binary_release", "homebrew", "apt"]
  primary_workflows: ["code_editing", "lua_configuration", "plugin_extensibility", "text_editing"]
  config_files: ["~/.config/lite-xl/", "init.lua"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Lite XL

## Overview
Lite XL is a lightweight GUI text editor in C and Lua, forked from Lite Editor and maintained by the community. Its core is deliberately small: configuration is Lua code, most behaviour comes from bundled modules and plugins, and it starts almost instantly compared with Electron editors. It suits developers who want a hackable everyday editor without adopting a full IDE platform.

## When to use
- You want a tiny, fast GUI editor that starts instantly and is configured entirely in Lua.
- You prefer a small hackable core with plugins over a large Electron editor for everyday text work.

## When to avoid
- You need a full IDE with integrated LSP, debugging, and marketplace extensions out of the box.
- Your workflow is terminal-modal editing; Lite XL is a graphical editor, so Vim/Neovim fit SSH work better.

## Installation and setup
Install Lite XL with the package manager for your platform:
```bash
brew install --cask lite-xl
lite-xl --version
```

## Configuration and usage
User configuration is Lua under `~/.config/lite-xl/` (typically `init.lua`), which you edit like any other Lua file:
```bash
mkdir -p ~/.config/lite-xl
# edit init.lua in Lite XL itself: core.reload_module etc. apply on restart
```

## Limitations and trade-offs
- Small core by design: LSP, advanced search, and debugging depend on community plugins of uneven quality.
- Lua configuration is powerful but means settings are code; teams must review shared configs like code.
- Windows/macOS builds are community binaries; verify signatures or build from source for strict environments.

## Security and trust
- Lua plugins run unsandboxed with your privileges; install only plugins you have read or that come from the official plugin repository.
- Keep Lite XL updated from official releases; the small codebase still processes untrusted text files daily.

## Version notes
- Exact latest stable release was not pinned for this record; check lite-xl.com downloads or GitHub releases for the current release.
- Lite XL is MIT-licensed; plugin releases are independent of the core editor and should be pinned separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Lite XL repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Lite XL documentation | lite-xl.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check lite-xl.com downloads before citing one. Plugin maturity varies by community plugin; core editor support does not imply every plugin is maintained.
