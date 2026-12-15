---
schema_version: "2.0.0"
id: "tech:waveterm"
record_revision: 2
kind: "developer_tool"
name: "Wave Terminal"
aliases: ["Wave"]
summary: "Open-source terminal workspace that combines shell blocks with previews, web content, file editors, and an AI assistant in one cross-platform application."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "desktop", "cross-platform", "local-first"]
maintainer:
  name: "Wave Terminal contributors"
  type: "community"
  url: "https://github.com/wavetermdev"
external_ids:
  github_repo: "wavetermdev/waveterm"
links:
  official_site: "https://www.waveterm.dev/"
  documentation: "https://docs.waveterm.dev/"
  repository: "https://github.com/wavetermdev/waveterm"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source terminal workspace."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  note: "Block-based terminal that embeds previews, editors, and web widgets next to ordinary shells."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.14.5"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-09-08"
fit:
  use_when:
    - {statement: "You switch constantly between terminal output, file previews, docs, and dashboards and want them in one workspace.", evidence_ids: ["ev-002"]}
    - {statement: "You want shell blocks with persistent widgets for files, SSH connections, and web content on macOS, Linux, or Windows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a minimal, scriptable terminal emulator with no embedded widgets or AI features.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow is SSH/tmux-based and must run identically on headless servers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Integrated previews and widgets reduce app switching, traded against a heavier Electron-style workspace than Kitty or WezTerm.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:kitty", relation: "alternative_to", conditions: "Both are GPU/scriptable terminals; Wave Terminal is a block workspace with widgets, Kitty is a lean GPU emulator with kittens.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both are cross-platform terminals; Wave emphasises embedded previews and widgets, WezTerm emphasises Lua config and multiplexing.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:alacritty"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are cross-platform terminals; Wave Terminal is a block-based workspace with previews and connections while Alacritty is a lean GPU emulator without tabs or splits."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "Wave blocks and widgets run shell commands and load web content with user privileges; review settings and connections before sharing a workspace."
evidence:
  - {id: "ev-001", claim: "The official wavetermdev/waveterm repository publishes Wave Terminal under the Apache License 2.0 terms.", source_url: "https://github.com/wavetermdev/waveterm", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Wave Terminal documentation covers blocks, widgets, previews, connections, and the wsh helper.", source_url: "https://docs.waveterm.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official wavetermdev/waveterm release v0.14.5 confirms latest stable version 0.14.5.", source_url: "https://github.com/wavetermdev/waveterm/releases/tag/v0.14.5", source_tier: "tier1_official_primary", version_scope: "0.14.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official wavetermdev/waveterm releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/wavetermdev/waveterm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Alacritty repository describes Alacritty as a fast, cross-platform, OpenGL terminal emulator."
    source_url: "https://github.com/alacritty/alacritty"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "AI-assistant features may require a configured model provider; confirm data handling for any enabled provider before use."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "winget"]
  primary_workflows: ["terminal_emulation", "block_based_shell", "file_preview_and_editing", "ssh_connections"]
  config_files: ["~/.config/waveterm/settings.json"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Wave Terminal

## Overview
Wave Terminal is an open-source terminal workspace for macOS, Linux, and Windows that organises shell work into blocks. Alongside ordinary prompts it embeds file previews and editing, web views, and connection widgets, so documentation, output, and files stay next to the commands that produced them.

## When to use
- You switch constantly between terminal output, file previews, docs, and dashboards and want them in one workspace.
- You want shell blocks with persistent widgets for files, SSH connections, and web content on macOS, Linux, or Windows.

## When to avoid
- You need a minimal, scriptable terminal emulator with no embedded widgets or AI features.
- Your workflow is SSH/tmux-based and must run identically on headless servers.

## Installation and setup
Install Wave Terminal from waveterm.dev (Homebrew shown on macOS):
```bash
brew install --cask waveterm
```

## Configuration and usage
Settings live under `~/.config/waveterm/`; the `wsh` helper extends Wave from inside blocks and over SSH:
```bash
wsh --help
# inside a block: run commands as usual, then open previews/widgets from the block UI
```

## Limitations and trade-offs
- Heavier than lean GPU terminals; startup and memory use suit a workspace app, not a minimal emulator.
- Widget and AI features are Wave-specific; layouts do not port to Kitty, WezTerm, or tmux.
- Some preview/web features need network access, unlike a purely local terminal.

## Security and trust
- Blocks execute arbitrary shell commands, including commands restored from a saved workspace; review restored sessions.
- Only enable AI providers you trust with terminal output; output can contain secrets from commands you ran.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Workspace/layout formats evolve between releases; pin Wave where teams share saved workspaces.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Wave Terminal repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Wave Terminal documentation | docs.waveterm.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. AI-assistant features may require a configured model provider; confirm data handling for any enabled provider before use.
