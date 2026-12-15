---
schema_version: "2.0.0"
id: "tech:windows-terminal"
record_revision: 2
kind: "developer_tool"
name: "Windows Terminal"
aliases: ["Microsoft Windows Terminal"]
summary: "Microsoft terminal application for Windows hosting tabbed, pane-based sessions for PowerShell, Command Prompt, Azure Cloud Shell, and WSL shells."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["terminal", "open-source", "desktop", "local-first", "extensible"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://learn.microsoft.com/windows/terminal/"
external_ids:
  github_repo: "microsoft/terminal"
links:
  official_site: "https://learn.microsoft.com/en-us/windows/terminal/"
  documentation: "https://learn.microsoft.com/en-us/windows/terminal/command-line-arguments"
  repository: "https://github.com/microsoft/terminal"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "The standard modern terminal host on Windows 11, with tabbed profiles, GPU-accelerated rendering, and settings.json configuration."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.25.3131.0"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2019-07-09'
    - major: '1'
      status: current
      released_at: '2020-05-19'
    - major: '1708'
      status: eol
      released_at: '2017-08-14'
      snapshot_path: "knowledge/versions/tech-windows-terminal/1708.md"
      migration_url: "https://api.github.com/repos/microsoft/terminal/releases?per_page=100&page=1"
    - major: '1810'
      status: unknown
      released_at: '2018-10-02'
    - major: '1904'
      status: unknown
      released_at: '2019-04-29'
fit:
  use_when:
    - {statement: "You work in PowerShell, Command Prompt, or WSL on Windows and want tabs, panes, profiles, and GPU text rendering in one host.", evidence_ids: ["ev-002"]}
    - {statement: "You need to switch between Windows and Linux shells from a single terminal application with per-profile settings.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are on macOS or Linux; Windows Terminal is Windows-only, so use WezTerm, Alacritty, or Kitty instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need a Unix multiplexer that survives disconnects; Windows Terminal hosts shells but is not tmux.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polished native Windows terminal with profiles and panes, traded against Windows-only availability and GUI-host scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both are GPU-capable terminal emulators with tabs and panes; Windows Terminal is Windows-native, WezTerm is cross-platform and Lua-configured.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are fast GPU terminal hosts; Alacritty is a minimal cross-platform emulator, Windows Terminal adds Windows profiles and shell integration.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kitty", relation: "alternative_to", conditions: "Both are GPU-accelerated terminal emulators with tabs and panes; Windows Terminal is Windows-native while Kitty is cross-platform.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Windows Terminal launches your shells with your credentials; treat settings.json profiles and startup commands like shell dotfiles and review imported profiles."
evidence:
  - {id: "ev-001", claim: "The official microsoft/terminal repository publishes Windows Terminal under the MIT licence as the modern terminal application for Windows.", source_url: "https://github.com/microsoft/terminal", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Microsoft Learn documentation covers Windows Terminal profiles, tabs, panes, settings.json, and shell hosts including PowerShell and WSL.", source_url: "https://learn.microsoft.com/en-us/windows/terminal/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official microsoft/terminal release v1.25.3131.0 confirms Windows Terminal version 1.25.3131.0.", "source_url": "https://github.com/microsoft/terminal/releases/tag/v1.25.3131.0", "source_tier": "tier1_official_primary", "version_scope": "1.25.3131.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official microsoft/terminal releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/microsoft/terminal/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official microsoft/terminal releases page lists versioned Windows Terminal releases."
    source_url: "https://github.com/microsoft/terminal/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Profile schema and shell integration differ by Windows build; confirm PowerShell and WSL profile behaviour on your target machines."
spec:
  interface: "gui"
  install_methods: ["installer", "package_manager"]
  primary_workflows: ["terminal_emulation", "shell_profile_management", "tab_and_pane_sessions", "wsl_shell_access"]
  config_files: ["%LOCALAPPDATA%\\Microsoft\\Windows Terminal\\settings.json"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Windows Terminal

## Overview
Windows Terminal is Microsoft's modern terminal application for Windows, hosting multiple shells — PowerShell, Command Prompt, Azure Cloud Shell, and Windows Subsystem for Linux distributions — in tabs and panes. Profiles define shell, appearance, and startup behaviour in `settings.json`, and rendering is GPU-accelerated. It ships as the default terminal experience on current Windows and is open source under the MIT licence.

## When to use
- You work in PowerShell, Command Prompt, or WSL on Windows and want tabs, panes, profiles, and GPU text rendering in one host.
- You need to switch between Windows and Linux shells from a single terminal application with per-profile settings.

## When to avoid
- You are on macOS or Linux; Windows Terminal is Windows-only, so use WezTerm, Alacritty, or Kitty instead.
- You need a Unix multiplexer that survives disconnects; Windows Terminal hosts shells but is not tmux.

## Installation and setup
Install Windows Terminal from the Microsoft Store or winget:
```bash
winget install --id Microsoft.WindowsTerminal -e
wt --version
```

## Configuration and usage
Profiles and keybindings live in settings.json; open it from the settings dropdown and edit a profile's commandline:
```bash
wt -p "Windows PowerShell" --title work
```

## Limitations and trade-offs
- Windows-only; no macOS or Linux builds.
- Hosts shells rather than replacing them, so shell-specific features still come from PowerShell, pwsh, or your chosen shell.
- Settings are JSON-plus-GUI; complex automation belongs in the underlying shells and scripts.

## Security and trust
- Profiles can launch arbitrary commands; review imported settings.json files before use.
- Environment variables in profiles may carry credentials; avoid committing secrets in shared settings.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- Windows Terminal is MIT-licensed; check Microsoft Learn for current release and profile schema changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official microsoft/terminal repository publishes Windows Terminal under the MIT licenc | github.com | 2026-12-11 |
| `ev-002` | Official Microsoft Learn documentation covers Windows Terminal profiles, tabs, panes, sett | learn.microsoft.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Profile schema and shell integration differ by Windows build; confirm PowerShell and WSL profile behaviour on your target machines.
