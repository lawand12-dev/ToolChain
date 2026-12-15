---
schema_version: "2.0.0"
id: "tech:gitui"
record_revision: 2
kind: "developer_tool"
name: "gitui"
aliases: ["gitui tui"]
summary: "Blazing-fast terminal UI for Git written in Rust, offering staged diffs, branching, stashing, and commit workflows without leaving the terminal on large repos."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "terminal", "cli-first", "rust", "local-first"]
maintainer:
  name: "gitui contributors"
  type: "community"
  url: "https://github.com/gitui-org"
external_ids:
  github_repo: "gitui-org/gitui"
links:
  official_site: null
  documentation: "https://github.com/gitui-org/gitui/blob/HEAD/README.md"
  repository: "https://github.com/gitui-org/gitui"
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
  note: "Actively developed Rust TUI for Git focused on performance in large repositories where GUI clients stall."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.28.1"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-04-14"
fit:
  use_when:
    - {statement: "You work in huge repositories where Electron Git GUIs stall and want a responsive keyboard-driven alternative.", evidence_ids: ["ev-002"]}
    - {statement: "You stage hunks, branch, stash, and inspect commits from the terminal without dropping to raw git plumbing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a GUI with mouse-first diff review and merge tooling; gitui is a keyboard TUI.", evidence_ids: ["ev-002"]}
    - {statement: "You need GitHub/GitLab PR workflows in the same tool; use gh/glab or a hosted review UI for those.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Native-speed Git operations in the terminal, traded against TUI discoverability (keybindings to memorise) and no hosted-forge integration.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:lazygit", relation: "alternative_to", conditions: "Both are terminal UIs for Git; gitui (Rust) emphasises performance on giant repos, lazygit emphasises configurability and breadth of operations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:git", relation: "works_with", conditions: "gitui shells out to the installed git binary for all repository operations and configuration.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:forgit", relation: "alternative_to", conditions: "gitui and forgit both provide terminal interfaces over Git workflows, with gitui as a dedicated TUI and forgit wrapping Git commands interactively.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "gitui executes Git commands with your credentials and repository config; hooks in the repository run on commit operations, so review hooks in untrusted clones before committing."
evidence:
  - {id: "ev-001", claim: "The official gitui-org/gitui repository publishes gitui under the MIT licence as a blazing-fast terminal UI for Git.", source_url: "https://github.com/gitui-org/gitui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The gitui README documents keybindings, installation, and features such as staging, branching, stashing, and submodules.", source_url: "https://github.com/gitui-org/gitui#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official gitui-org/gitui release v0.28.1 confirms latest stable version 0.28.1.","source_url":"https://github.com/gitui-org/gitui/releases/tag/v0.28.1","source_tier":"tier1_official_primary","version_scope":"0.28.1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official gitui-org/gitui releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/gitui-org/gitui/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Keybindings are customisable via key_bindings.ron; shared team setups should pin both version and binding file."
spec:
  interface: "tui"
  install_methods: ["cargo", "homebrew", "apt", "winget", "scoop", "binary_release"]
  primary_workflows: ["git_status_and_staging", "branch_and_stash_management", "commit_review", "history_browsing"]
  config_files: ["~/.config/gitui/key_bindings.ron", "~/.gitconfig"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# gitui

## Overview
gitui is a terminal UI for Git written in Rust, built for speed on giant repositories where GUI clients become unresponsive. It covers the everyday loop — status, staging hunks and files, branching, stashing, resetting, and browsing history — with a small set of popup panels and keyboard shortcuts. It complements rather than replaces hosted review: PRs still live on GitHub/GitLab, reached through tools like gh or glab.

## When to use
- You work in huge repositories where Electron Git GUIs stall and want a responsive keyboard-driven alternative.
- You stage hunks, branch, stash, and inspect commits from the terminal without dropping to raw git plumbing.

## When to avoid
- You prefer a GUI with mouse-first diff review and merge tooling; gitui is a keyboard TUI.
- You need GitHub/GitLab PR workflows in the same tool; use gh/glab or a hosted review UI for those.

## Installation and setup
Install gitui with the package manager for your platform:
```bash
brew install gitui
gitui --version
```

## Configuration and usage
Key bindings live in `key_bindings.ron` under the gitui config directory; launch it inside any repository:
```bash
cd ~/project && gitui
# press ? inside gitui for the binding help popup
```

## Limitations and trade-offs
- Keyboard-first TUI: discoverability depends on learning bindings; mouse users may prefer a GUI client.
- No built-in forge integration: pull requests, CI status, and issues need gh/glab or the web UI.
- Advanced plumbing (rebase internals, bisect, worktree surgery) still drops back to the git CLI.

## Security and trust
- gitui runs Git with your SSH keys and runs repository hooks on commit/amend; inspect `.git/hooks` in untrusted clones.
- Reset and stash popups are one keystroke from destructive operations; confirm targets before pressing Enter on shared checkouts.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of gitui-org/gitui for the current release.
- gitui is MIT-licensed; it requires a separately installed Git, whose version determines supported operations.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | gitui repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official gitui documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Keybindings are customisable via key_bindings.ron; shared team setups should pin both version and binding file.
