---
schema_version: "2.0.0"
id: "tech:yazi"
record_revision: 1
kind: "developer_tool"
name: "Yazi"
aliases: ["yazi file manager"]
summary: "Blazing-fast terminal file manager written in Rust with image previews, archive handling, and Lua plugins that replace directory listing in the shell."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "rust", "cli-first", "local-first", "cross-platform"]
maintainer:
  name: "sxyazi"
  type: "individual"
  url: "https://github.com/sxyazi"
external_ids:
  github_repo: "sxyazi/yazi"
links:
  official_site: "https://yazi-rs.github.io/"
  documentation: "https://yazi-rs.github.io/docs/quick-start/"
  repository: "https://github.com/sxyazi/yazi"
  changelog: "https://github.com/sxyazi/yazi/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source file manager."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Async Rust file manager with preview panes, archive extraction, and a Lua plugin ecosystem for terminal browsing."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.9.1"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-07-19"
    - major: '25'
      status: unknown
      released_at: "2025-02-07"
    - major: '26'
      status: current
      released_at: "2026-01-04"
fit:
  use_when:
    - {statement: "You browse, preview, and manipulate files from the terminal faster with previews than with ls and less.", evidence_ids: ["ev-002"]}
    - {statement: "You want archive previews, image previews, and batch operations in one keyboard-driven file manager.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a GUI file manager or scripted file operations that belong in shell commands and CI.", evidence_ids: ["ev-002"]}
    - {statement: "Your terminal lacks image-protocol support and you do not need previews.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Very fast preview-rich terminal browsing, traded against learning Yazi keybindings and Lua plugin configuration.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:fzf
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:ripgrep
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:zoxide
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "terminal_shell"]
  trust_notes: "Yazi plugins in Lua run with user privileges and previewers can execute helper tools; review plugins from dotfiles repos."
evidence:
  - {id: "ev-001", claim: "The official sxyazi/yazi repository publishes Yazi under the MIT licence.", source_url: "https://github.com/sxyazi/yazi", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Yazi documentation covers installation, keybindings, configuration, plugins, and previews.", source_url: "https://yazi-rs.github.io/docs/quick-start/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms sxyazi/yazi latest stable version 26.9.1 (accessed 2026-12-12).","source_url":"https://github.com/sxyazi/yazi/releases/tag/v26.9.1","source_tier":"tier2_registry_advisory","version_scope":"26.9.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:yazi: versions.tracked_majors (source: https://github.com/sxyazi/yazi/releases).'
    source_url: https://github.com/sxyazi/yazi/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:fzf for tech:yazi: README features: "Integration with ripgrep, fd, fzf, zoxide, Rclone" (source: https://raw.githubusercontent.com/sxyazi/yazi/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/sxyazi/yazi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:ripgrep for tech:yazi: README features: "Integration with ripgrep, fd, fzf, zoxide, Rclone" (source: https://raw.githubusercontent.com/sxyazi/yazi/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/sxyazi/yazi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:zoxide for tech:yazi: README features: "Integration with ripgrep, fd, fzf, zoxide, Rclone" (source: https://raw.githubusercontent.com/sxyazi/yazi/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/sxyazi/yazi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "tui"
  install_methods: ["homebrew", "apt", "dnf", "winget", "cargo", "binary_release"]
  primary_workflows: ["file_browsing", "file_preview", "batch_file_operations"]
  config_files: ["~/.config/yazi/yazi.toml", "~/.config/yazi/keymap.toml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Yazi

## Overview
Yazi is a terminal file manager written in Rust that respects speed: asynchronous directory loading, rich previews for images, video, PDFs and archives, and keyboard-first navigation. A Lua plugin system extends previewers and operations, making it a credible everyday replacement for ls/cd workflows.

## When to use
- You browse, preview, and manipulate files from the terminal faster with previews than with ls and less.
- You want archive previews, image previews, and batch operations in one keyboard-driven file manager.

## When to avoid
- You need a GUI file manager or scripted file operations that belong in shell commands and CI.
- Your terminal lacks image-protocol support and you do not need previews.

## Installation and setup
Install Yazi from Homebrew or cargo:
```bash
brew install yazi
yazi --version
```

## Configuration and usage
Launch it in a directory; configuration lives in `~/.config/yazi/`. A typical session:
```bash
yazi ~/projects
# q quits, g<letter> jumps, Space selects, y copies/yanks files
```

## Limitations and trade-offs
- Keybindings are a second interface to learn on top of shell navigation.
- Image previews depend on terminal protocol support (Kitty, WezTerm, iTerm2).
- Scripted bulk renames are still clearer as shell one-liners in automation.

## Security and trust
- Previewers and plugins execute helper binaries; only enable plugins from trusted sources.
- Deleting and moving files from a TUI is fast: confirm paths before bulk operations.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Config key names have been renamed across releases; regenerate defaults after major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Yazi repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Yazi documentation | yazi-rs.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
