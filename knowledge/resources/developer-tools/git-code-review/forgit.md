---
schema_version: "2.0.0"
id: "tech:forgit"
record_revision: 1
kind: "developer_tool"
name: "forgit"
aliases: ["forgit git plugin"]
summary: "Interactive zsh plugin for Git that adds fuzzy-finder driven commands for log, diff, add, reset, stash, and branch operations inside the terminal."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["git", "cli-first", "terminal", "open-source", "local-first", "extensible"]
maintainer:
  name: "Wenxuan Zhang"
  type: "individual"
  url: "https://github.com/wfxr/forgit"
external_ids:
  github_repo: "wfxr/forgit"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/wfxr/forgit"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos"]
languages: ["Shell"]
software_status:
  state: "active"
  note: "Actively maintained zsh plugin that wraps Git commands with fzf-powered interactive selection."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.11.0"
  tracked_majors:
    - major: '22'
      status: eol
      released_at: '2022-11-24'
    - major: '23'
      status: eol
      released_at: '2023-01-01'
      snapshot_path: "knowledge/versions/tech-forgit/23.md"
      migration_url: "https://api.github.com/repos/wfxr/forgit/releases?per_page=100&page=1"
    - major: '24'
      status: unknown
      released_at: '2024-01-01'
    - major: '25'
      status: unknown
      released_at: '2025-01-01'
    - major: '26'
      status: current
      released_at: '2026-01-01'
fit:
  use_when:
    - {statement: "You use zsh and fzf daily and want fuzzy selection for git commits, branches, stashes, and hunks during interactive work.", evidence_ids: ["ev-002"]}
    - {statement: "You find plain git log and diff output hard to search and want picker-driven inspection before acting.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You use bash, fish, or PowerShell as your main shell; forgit is a zsh plugin, so other shells need different tooling.", evidence_ids: ["ev-002"]}
    - {statement: "You need scripted, non-interactive Git automation for CI; forgit commands are interactive pickers by design.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fast fuzzy Git inspection and staging inside zsh, traded against a zsh-only, interactive-first scope and an fzf dependency.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "forgit wraps local Git operations such as log, diff, add, reset, and stash behind interactive fzf selection.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fzf", relation: "works_with", conditions: "forgit uses fzf as its fuzzy finder engine for selecting commits, branches, files, and hunks.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "forgit runs shell functions in your zsh session and executes Git operations you confirm in the picker; review its aliases before binding destructive reset or clean actions."
evidence:
  - {id: "ev-001", claim: "The official wfxr/forgit repository publishes forgit under the MIT licence as an interactive Git zsh plugin.", source_url: "https://github.com/wfxr/forgit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The forgit README documents its interactive commands for log, diff, add, reset, stash, branch, and related Git workflows.", source_url: "https://github.com/wfxr/forgit#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms wfxr/forgit latest stable version 26.11.0 (accessed 2026-12-12).","source_url":"https://github.com/wfxr/forgit/releases/tag/26.11.0","source_tier":"tier2_registry_advisory","version_scope":"26.11.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:forgit: versions.tracked_majors (source: https://github.com/wfxr/forgit/releases).'
    source_url: https://github.com/wfxr/forgit/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/wfxr/forgit/releases?per_page=100&page=1). github releases wfxr/forgit: major 22 last tag 22.12.0 published 2022-12-06; major 24 first tag 24.0…'
    source_url: https://api.github.com/repos/wfxr/forgit/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "forgit requires zsh and fzf; confirm the exact command set and keybindings against your installed version."
spec:
  interface: "cli"
  install_methods: ["shell_plugin", "source_build"]
  primary_workflows: ["interactive_git_log_viewing", "fuzzy_commit_and_branch_selection", "interactive_staging_and_reset", "stash_and_diff_inspection"]
  config_files: ["~/.zshrc"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# forgit

## Overview
forgit is a zsh plugin that makes Git interactive. It adds commands such as `glo`/`glod` for fuzzy Git log viewing, `gd` for diffs, `ga`/`gap` for staging, `gr` for reset, `gs` for stash, and branch and tag pickers, all driven by fzf so commits, branches, files, and hunks can be searched and selected in the terminal. It is MIT-licensed shell code that layers pickers over ordinary Git plumbing instead of replacing Git.

## When to use
- You use zsh and fzf daily and want fuzzy selection for git commits, branches, stashes, and hunks during interactive work.
- You find plain git log and diff output hard to search and want picker-driven inspection before acting.

## When to avoid
- You use bash, fish, or PowerShell as your main shell; forgit is a zsh plugin, so other shells need different tooling.
- You need scripted, non-interactive Git automation for CI; forgit commands are interactive pickers by design.

## Installation and setup
Install forgit as a zsh plugin (zinit, antigen, or a manual clone):
```bash
git clone https://github.com/wfxr/forgit.git ~/forgit
source ~/forgit/forgit.plugin.zsh
forgit --help 2>/dev/null || echo "forgit commands loaded in zsh"
```

## Configuration and usage
Commands are bound to short aliases after loading the plugin; pickers open fzf previews you cancel with Esc:
```bash
glo   # fuzzy, previewed git log
ga    # interactive git add with hunk/file selection
```

## Limitations and trade-offs
- zsh-only by design: bash and fish users need to port aliases or choose a cross-shell Git TUI instead.
- Interactive pickers do not script: CI and automation should call plain Git commands.
- Requires fzf and a working preview toolchain, so behaviour depends on your installed tool versions.

## Security and trust
- forgit functions execute in your shell and can stage, reset, or stash changes you confirm; read picker previews before confirming destructive actions.
- Loading third-party zsh plugins is code execution at shell startup; pin the version and review updates like any dotfile change.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of wfxr/forgit for the current release.
- forgit is MIT-licensed; fzf and Git remain separate dependencies with their own terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | forgit repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official forgit README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. forgit requires zsh and fzf; confirm the exact command set and keybindings against your installed version.
