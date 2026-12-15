---
schema_version: "2.0.0"
id: "tech:zoxide"
record_revision: 2
kind: "developer_tool"
name: "zoxide"
aliases: ["z oxide"]
summary: "Smarter cd command written in Rust that learns your most-used directories and lets you jump to them with short fuzzy queries from any shell."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "rust", "cross-platform", "local-first"]
maintainer:
  name: "Ajeet D'Souza"
  type: "individual"
  url: "https://github.com/ajeetdsouza"
external_ids:
  github_repo: "ajeetdsouza/zoxide"
links:
  official_site: null
  documentation: "https://github.com/ajeetdsouza/zoxide/blob/HEAD/README.md"
  repository: "https://github.com/ajeetdsouza/zoxide"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Single-maintainer Rust shell utility with shell hooks for bash, zsh, fish, and others; actively released."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.11.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-03-05"
fit:
  use_when:
    - {statement: "You repeatedly cd into the same project directories and want short fuzzy jumps instead of full relative paths.", evidence_ids: ["ev-002"]}
    - {statement: "You work across many checkouts and want frecency-ranked directory jumping integrated with your shell prompt.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need exact, script-stable cd behaviour; zoxide learns from usage, so jump targets are frecency-ranked, not deterministic paths.", evidence_ids: ["ev-002"]}
    - {statement: "Your environment forbids shell hooks or home-directory state files for tracking visited directories.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Near-instant directory jumps after a short learning period, traded against stateful frecency behaviour that is invisible to newcomers sharing your shell.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:fzf", relation: "alternative_to", conditions: "Both accelerate navigation by fuzzy matching; zoxide jumps to learned directories, fzf fuzzy-finds files and history interactively.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zsh", relation: "works_with", conditions: "zoxide ships a zsh init hook (zoxide init zsh) and records directories through the shell's directory-tracking.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bash", relation: "works_with", conditions: "zoxide ships a bash init hook (zoxide init bash) and records directories visited in bash sessions.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "zoxide's shell hook records visited directory paths locally; on shared machines those paths can reveal project names, so review the database file location and retention."
evidence:
  - {id: "ev-001", claim: "The official ajeetdsouza/zoxide repository publishes zoxide under the MIT licence as a smarter cd command.", source_url: "https://github.com/ajeetdsouza/zoxide", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The zoxide README documents shell integration for bash, zsh, and fish, the _ZO_DATA_DIR database, and frecency ranking.", source_url: "https://github.com/ajeetdsouza/zoxide#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official ajeetdsouza/zoxide release v0.11.0 confirms latest stable version 0.11.0.","source_url":"https://github.com/ajeetdsouza/zoxide/releases/tag/v0.11.0","source_tier":"tier1_official_primary","version_scope":"0.11.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official ajeetdsouza/zoxide releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/ajeetdsouza/zoxide/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Hook behaviour differs per shell (bash, zsh, fish, PowerShell); verify init lines for your shell's exact syntax."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "apt", "binary_release", "winget"]
  primary_workflows: ["directory_jumping", "shell_navigation", "frecency_ranking"]
  config_files: ["~/.local/share/zoxide/db.zo", "_ZO_DATA_DIR"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# zoxide

## Overview
zoxide is a smarter `cd`: a Rust shell utility that tracks the directories you visit, ranks them by frecency (frequency plus recency), and lets you jump with a short fuzzy query such as `z proj api`. Shell hooks for bash, zsh, fish, and others feed the database on every directory change. It is a navigation accelerator, not a file finder; for finding files by name use fzf or ripgrep.

## When to use
- You repeatedly cd into the same project directories and want short fuzzy jumps instead of full relative paths.
- You work across many checkouts and want frecency-ranked directory jumping integrated with your shell prompt.

## When to avoid
- You need exact, script-stable cd behaviour; zoxide learns from usage, so jump targets are frecency-ranked, not deterministic paths.
- Your environment forbids shell hooks or home-directory state files for tracking visited directories.

## Installation and setup
Install zoxide with the package manager for your platform:
```bash
brew install zoxide
zoxide --version
```

## Configuration and usage
Initialise the hook for your shell once, then use `z`/`zi` interactively; the database lives under `~/.local/share/zoxide/` by default:
```bash
eval "$(zoxide init zsh)"   # bash: zoxide init bash; fish: zoxide init fish
z --help
```

## Limitations and trade-offs
- Frecency is learned state: a fresh clone or new machine starts with no useful jumps until you visit directories.
- Jump results depend on personal history, so documenting `z` commands for teammates is unreliable; use explicit paths in scripts.
- The hook records every cd; extremely ephemeral or containerised shells gain little and may leak path names into state files.

## Security and trust
- The init hook runs on every prompt in some shells; only eval it from the official binary and review copied init lines.
- Visited-path databases can disclose internal project names on shared machines; delete or relocate `_ZO_DATA_DIR` where that matters.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of ajeetdsouza/zoxide for the current release.
- zoxide is MIT-licensed; the frecency database format is internal, so pin the binary version when sharing shell setups across machines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | zoxide repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official zoxide documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Hook behaviour differs per shell (bash, zsh, fish, PowerShell); verify init lines for your shell's exact syntax.
