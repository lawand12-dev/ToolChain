---
schema_version: "2.0.0"
id: "tech:atuin"
record_revision: 2
kind: "developer_tool"
name: "Atuin"
aliases: ["atuin shell history"]
summary: "Shell history tool written in Rust that stores, searches, and optionally end-to-end-encrypted-syncs command history across machines, with a global history database."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first", "rust", "cross-platform", "security"]
maintainer:
  name: "Atuin contributors"
  type: "community"
  url: "https://atuin.sh"
external_ids:
  github_repo: "atuinsh/atuin"
links:
  official_site: "https://atuin.sh/"
  documentation: "https://docs.atuin.sh/"
  repository: "https://github.com/atuinsh/atuin"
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
  note: "Actively developed Rust shell-history database with optional self-hosted or hosted encrypted sync."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "18.28.0"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-04-26'
    - major: '11'
      status: eol
      released_at: '2022-09-13'
      snapshot_path: "knowledge/versions/tech-atuin/11.md"
      migration_url: "https://api.github.com/repos/atuinsh/atuin/releases?per_page=100&page=1"
    - major: '12'
      status: eol
      released_at: '2022-11-06'
      snapshot_path: "knowledge/versions/tech-atuin/12.md"
      migration_url: "https://api.github.com/repos/atuinsh/atuin/releases?per_page=100&page=1"
    - major: '13'
      status: unknown
      released_at: '2023-02-26'
    - major: '14'
      status: unknown
      released_at: '2023-04-01'
    - major: '15'
      status: unknown
      released_at: '2023-05-28'
    - major: '16'
      status: unknown
      released_at: '2023-08-07'
    - major: '17'
      status: unknown
      released_at: '2023-10-26'
    - major: '18'
      status: current
      released_at: '2024-02-09'
fit:
  use_when:
    - {statement: "You want searchable, structured shell history across shells and machines instead of per-shell history files.", evidence_ids: ["ev-002"]}
    - {statement: "You need to recall commands by directory, exit status, or fuzzy text rather than scrolling Ctrl-R lists.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must keep history strictly ephemeral; Atuin persists a queryable local database by design.", evidence_ids: ["ev-002"]}
    - {statement: "Your compliance rules forbid any optional sync service, even encrypted and self-hosted, without approval.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Powerful cross-machine history search with encrypted sync, traded against a persistent local database that records more than plain shell history files.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:zsh", relation: "works_with", conditions: "Atuin integrates with zsh (and bash/fish) via its shell init hook, replacing plain history handling in those shells.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fzf", relation: "alternative_to", conditions: "Both offer fuzzy recall; Atuin searches a structured cross-shell history database, fzf fuzzy-finds interactively over arbitrary lists.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:bash"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Atuin README states Atuin supports Bash shell integration for history capture."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Atuin records commands, working directories, durations, and exit codes locally, and syncs only encrypted payloads when enabled; review what your history database contains before sharing a machine."
evidence:
  - {id: "ev-001", claim: "The official atuinsh/atuin repository publishes Atuin under the MIT licence as a shell-history database written in Rust.", source_url: "https://github.com/atuinsh/atuin", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Atuin's official documentation covers installation, shell integration, the local history database, and optional encrypted sync.", source_url: "https://docs.atuin.sh/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official atuinsh/atuin release v18.28.0 confirms latest stable version 18.28.0.", source_url: "https://github.com/atuinsh/atuin/releases/tag/v18.28.0", source_tier: "tier1_official_primary", version_scope: "18.28.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official atuinsh/atuin releases page publishes the 18.x release history used for tracked majors."
    source_url: "https://github.com/atuinsh/atuin/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official atuinsh/atuin releases page lists versioned Atuin releases."
    source_url: "https://github.com/atuinsh/atuin/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Atuin README states Atuin supports Zsh, Bash, fish, Nushell, Xonsh, and PowerShell shells."
    source_url: "https://raw.githubusercontent.com/atuinsh/atuin/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check atuin.sh or GitHub releases before citing one."
  - "Sync server terms (hosted Atuin Sync vs self-hosted) vary; confirm encryption and retention before enabling sync."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "apt", "binary_release", "script_installer"]
  primary_workflows: ["shell_history_search", "cross_machine_history_sync", "command_recall"]
  config_files: ["~/.config/atuin/config.toml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Atuin

## Overview
Atuin replaces scattered per-shell history files with a single SQLite-backed history database: every command records its text, directory, duration, exit code, and hostname, searchable with a fuzzy finder bound to your shell. History stays local by default; optional sync replicates an end-to-end-encrypted copy across machines or to a self-hosted server. It is aimed at developers who treat shell history as an asset rather than a scrollback buffer.

## When to use
- You want searchable, structured shell history across shells and machines instead of per-shell history files.
- You need to recall commands by directory, exit status, or fuzzy text rather than scrolling Ctrl-R lists.

## When to avoid
- You must keep history strictly ephemeral; Atuin persists a queryable local database by design.
- Your compliance rules forbid any optional sync service, even encrypted and self-hosted, without approval.

## Installation and setup
Install Atuin with the package manager for your platform:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://setup.atuin.sh | sh
atuin --version # or: brew install atuin
```

## Configuration and usage
Configuration lives in `~/.config/atuin/config.toml`; the shell hook (bash/zsh/fish) wires Ctrl-R to Atuin search:
```bash
atuin init zsh >> ~/.zshrc   # shown for zsh; see docs for bash/fish
atuin history list | tail -5
```

## Limitations and trade-offs
- A persistent history database records working directories and commands you might not want retained; prune or disable per shell where policy requires.
- Sync adds a server and encryption-key management surface; losing keys means losing synced history by design.
- In restricted CI shells the hook adds startup cost and state writes for little benefit; prefer plain history there.

## Security and trust
- History databases can contain tokens pasted as command arguments; scrub secrets from commands and review `atuin history list` before sharing backups.
- Only enable sync to servers you control or trust; encryption protects payloads, but metadata and account handling remain the server's.

## Version notes
- Exact latest stable release was not pinned for this record; check atuin.sh downloads or GitHub releases for the current release.
- Atuin core is MIT-licensed; hosted sync is a separate service whose terms and pricing are not pinned in this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Atuin repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Atuin documentation | docs.atuin.sh | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check atuin.sh or GitHub releases before citing one. Sync server terms (hosted Atuin Sync vs self-hosted) vary; confirm encryption and retention before enabling sync.
