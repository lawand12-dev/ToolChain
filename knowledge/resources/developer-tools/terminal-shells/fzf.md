---
schema_version: "2.0.0"
id: "tech:fzf"
record_revision: 2
kind: "developer_tool"
name: "fzf"
aliases: ["fzf finder"]
summary: "MIT-licensed interactive fuzzy finder that filters lists from files, history, and processes with preview panes in the terminal."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first", "go"]
maintainer:
  name: "Junegunn Choi"
  type: "individual"
  url: "https://junegunn.github.io/fzf"
external_ids:
  github_repo: "junegunn/fzf"
links:
  official_site: "https://junegunn.github.io/fzf/"
  documentation: "https://junegunn.github.io/fzf/reference/"
  repository: "https://github.com/junegunn/fzf"
  changelog: "https://github.com/junegunn/fzf/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source command-line tool."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "The common fuzzy-selection component behind shell Ctrl-R history search, file pickers, and editor integrations."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.75.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-10-27"
fit:
  use_when:
    - {statement: "You repeatedly pick files, branches, commands, or processes from long lists in the terminal.", evidence_ids: ["ev-002"]}
    - {statement: "You script interactive selection with previews and actions (`--preview`, `--bind`) in dotfiles and tmux workflows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full editor or file manager UI rather than a list filter feeding other programs.", evidence_ids: ["ev-002"]}
    - {statement: "Your lists are tiny enough that plain shell tab completion is clearer.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tiny, embeddable fuzzy selection for every list in your workflow, traded against shell-integration setup in dotfiles.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:tmux", relation: "works_with", conditions: "fzf pickers commonly run inside tmux panes and drive tmux session/window switching scripts.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ripgrep", relation: "works_with", conditions: "fzf pairs with ripgrep as its file/content source, with previews showing matched lines in context.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zsh", relation: "integrates_with", conditions: "fzf integrates with zsh through key bindings and completion for fuzzy history and file selection.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["stdin_stdout", "filesystem_read", "subprocess_execution"]
  trust_notes: "Preview and bind commands execute shell snippets from your config; review dotfiles and avoid interpolating untrusted filenames into `--preview` strings."
evidence:
  - {id: "ev-001", claim: "The official junegunn/fzf repository publishes fzf under the MIT licence.", source_url: "https://github.com/junegunn/fzf", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official fzf project page documents fuzzy matching, previews, shell integration, and options.", source_url: "https://junegunn.github.io/fzf/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official junegunn/fzf release v0.75.0 confirms latest stable version 0.75.0.","source_url":"https://github.com/junegunn/fzf/releases/tag/v0.75.0","source_tier":"tier1_official_primary","version_scope":"0.75.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official junegunn/fzf releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/junegunn/fzf/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "dnf", "winget", "binary_release", "git_clone"]
  primary_workflows: ["fuzzy_file_search", "history_search", "interactive_selection", "preview_actions"]
  config_files: ["~/.fzf.bash", "~/.fzf.zsh", "FZF_DEFAULT_COMMAND"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# fzf

## Overview

fzf is the interactive fuzzy finder used inside countless shell and editor setups. It reads a list (from `find`, `rg --files`, `git branch`, shell history), filters it as you type with fuzzy matching and ranking, and shows a preview pane. Results flow back to the shell, editor, or script on stdout.

## When to use

- You repeatedly pick files, branches, commands, or processes from long lists in the terminal.
- You script interactive selection with previews and actions (`--preview`, `--bind`) in dotfiles and tmux workflows.

## When to avoid

- You need a full editor or file manager UI rather than a list filter feeding other programs.
- Your lists are tiny enough that plain shell tab completion is clearer.

## Installation and setup

Install fzf and its shell integration:

```bash
brew install fzf
$(brew --prefix)/opt/fzf/install --all
```

## Configuration and usage

Drive it with ripgrep as the source and a bat preview:

```bash
export FZF_DEFAULT_COMMAND='fd --type f --hidden --exclude .git'
rg --files | fzf --preview 'bat --style=numbers --line-range=:80 {}'
```

`Ctrl-R` (history), `Ctrl-T` (files), and `Alt-C` (directories) bindings come from the shell integration installers.

## Limitations and trade-offs

- Preview commands are shell snippets: complex quoting needs care with unusual filenames.
- Performance depends on the source command (`fd`/`rg --files` beat naive `find` on large trees).
- Windows support exists but shell integration is centred on Unix shells.

## Security and trust

- Files named with leading dashes or quotes can break naive `--preview` interpolations; use `{}` handling documented by fzf.
- Review `FZF_DEFAULT_COMMAND` in cloned dotfiles: it is executed whenever fzf starts.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Shell-integration scripts differ per shell; pin fzf and regenerate integrations after upgrades.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | fzf repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official fzf project page | junegunn.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
