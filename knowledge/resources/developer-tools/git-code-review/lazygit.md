---
schema_version: "2.0.0"
id: "tech:lazygit"
record_revision: 2
kind: "developer_tool"
name: "lazygit"
aliases: ["lazygit tui"]
summary: "Terminal UI for Git that stages hunks, navigates branches and stashes, and resolves common workflows from the keyboard without memorising git CLI flags."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "terminal", "go"]
maintainer:
  name: "Jesse Duffield and contributors"
  type: "community"
  url: "https://github.com/jesseduffield/lazygit"
external_ids:
  github_repo: "jesseduffield/lazygit"
links:
  official_site: null
  documentation: "https://github.com/jesseduffield/lazygit/blob/master/README.md"
  repository: "https://github.com/jesseduffield/lazygit"
  changelog: "https://github.com/jesseduffield/lazygit/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source terminal UI."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Keyboard-driven Git TUI; underlying operations still execute the real `git` binary in your repository."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.67.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-08-07"
fit:
  use_when:
    - {statement: "You stage hunks, cherry-pick, stash, rebase interactively, and inspect branches faster from a keyboard TUI than memorised git flags.", evidence_ids: ["ev-002"]}
    - {statement: "You review recent commits and diffs in a terminal over SSH where a GUI Git client is unavailable.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need scripted/automated Git operations in CI, where plumbing/porcelain commands are the right interface.", evidence_ids: ["ev-002"]}
    - {statement: "Your team forbids TUIs in documentation; teach the underlying git commands instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fast visual Git workflows in the terminal, traded against learning lazygit keybindings on top of Git itself.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "lazygit drives the installed git binary and shows its status, branches, stash, and reflog.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "lazygit commonly runs in a tmux pane beside editor and test panes in persistent sessions.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:gitui"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "lazygit README explicitly lists GitUI as an alternative that may be a better fit."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "git_subprocesses"]
  trust_notes: "Custom commands in lazygit config execute shell commands; only copy configs from trusted dotfiles."
evidence:
  - {id: "ev-001", claim: "The official jesseduffield/lazygit repository publishes lazygit under the MIT licence.", source_url: "https://github.com/jesseduffield/lazygit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official lazygit README documents installation, keybindings, custom commands, and configuration file locations.", source_url: "https://github.com/jesseduffield/lazygit/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official jesseduffield/lazygit release v0.67.0 confirms latest stable version 0.67.0.", source_url: "https://github.com/jesseduffield/lazygit/releases/tag/v0.67.0", source_tier: "tier1_official_primary", version_scope: "0.67.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jesseduffield/lazygit releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/jesseduffield/lazygit/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lazygit README lists GitUI among alternatives that may be a better fit if lazygit does not quite satisfy requirements."
    source_url: "https://github.com/jesseduffield/lazygit/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "tui"
  install_methods: ["homebrew", "apt", "dnf", "winget", "scoop", "binary_release"]
  primary_workflows: ["hunk_staging", "branch_management", "interactive_rebase", "stash_and_reflog"]
  config_files: ["~/.config/lazygit/config.yml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# lazygit

## Overview

lazygit is a terminal UI for Git written in Go. Panels for status, files, branches, commits, stash, and reflog are driven entirely from the keyboard: stage individual hunks, launch interactive rebase, cherry-pick, or reset with a few keys. It shells out to the real `git` binary, so repositories and hooks behave exactly as they would from the CLI.

## When to use

- You stage hunks, cherry-pick, stash, rebase interactively, and inspect branches faster from a keyboard TUI than memorised git flags.
- You review recent commits and diffs in a terminal over SSH where a GUI Git client is unavailable.

## When to avoid

- You need scripted/automated Git operations in CI, where plumbing/porcelain commands are the right interface.
- Your team forbids TUIs in documentation; teach the underlying git commands instead.

## Installation and setup

Install lazygit alongside git:

```bash
brew install lazygit
lazygit --version
```

## Configuration and usage

Configuration lives at `~/.config/lazygit/config.yml`. A conservative starting point avoids custom shell commands:

```bash
gui:
  showIcons: true
  nerdFontsVersion: "3"
os:
  editPreset: "nvim"
```

Inside a repository, plain `lazygit` opens the TUI; press `?` for the keybinding help overlay.

## Limitations and trade-offs

- Keybindings are a second interface to learn on top of Git concepts.
- Custom commands in config are shell execution: powerful, but a footgun when copied from blogs.
- Complex merge/conflict recovery is clearer with plain git commands in some edge cases.

## Security and trust

- lazygit runs git hooks and your custom commands with user privileges; review `config.yml` from dotfiles repos.
- Destructive actions (reset, force push) are keyboard-cheap: confirm repository state before pressing them.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Config schema evolves between releases; regenerate defaults with `lazygit --help` after major upgrades.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | lazygit repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official lazygit README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
