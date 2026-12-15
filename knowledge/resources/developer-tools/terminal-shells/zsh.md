---
schema_version: "2.0.0"
id: "tech:zsh"
record_revision: 2
kind: "developer_tool"
name: "Zsh"
aliases: ["Z shell"]
summary: "Extended Bourne-style shell with powerful completion, spelling correction, globbing, and prompt theming, widely used as the default interactive shell on macOS."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "cross-platform", "local-first"]
maintainer:
  name: "Zsh contributors"
  type: "community"
  url: "https://www.zsh.org"
external_ids:
  github_repo: "zsh-users/zsh"
links:
  official_site: "https://www.zsh.org/"
  documentation: "https://zsh.sourceforge.io/Doc/Release/"
  repository: "https://github.com/zsh-users/zsh"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source shell maintained by the Zsh project."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C", "Shell"]
software_status:
  state: "active"
  note: "Default interactive shell on macOS; POSIX-mode compatible enough for most scripts, richer interactively than Bash."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.9.2"
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want programmable completion, glob qualifiers, and prompt control beyond Bash in an interactive shell.", evidence_ids: ["ev-002"]}
    - {statement: "You are on macOS, where zsh is the default login shell, or you maintain ~/.zshrc dotfiles shared across machines.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You write portable scripts for minimal containers where only sh/Bash is guaranteed to exist.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer batteries-included structured pipelines (try Nushell) or opinionated defaults (try Fish).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deepest completion and prompt customisation in a POSIX-like shell, traded against a large option surface to learn and audit.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nushell", relation: "alternative_to", conditions: "Both are modern interactive shells; Zsh extends the POSIX text-pipeline model, Nushell carries typed structured data.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "Zsh commonly runs as the pane shell inside tmux sessions; tmux provides multiplexing, Zsh provides completion and prompts.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:bash"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Zsh and Bash are both interactive shells; Zsh extends command-line interaction with programmable completion while Bash is the default shell on many Linux systems."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read", "filesystem_write"]
  trust_notes: "~/.zshrc, ~/.zshenv, and plugins execute at every shell start; review cloned dotfiles and plugin managers like shell code."
evidence:
  - {id: "ev-001", claim: "The official zsh-users/zsh repository publishes Zsh under MIT-style licence terms for the shell code.", source_url: "https://github.com/zsh-users/zsh", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Zsh documentation covers options, completion, scripting, and interactive features of the shell.", source_url: "https://zsh.sourceforge.io/Doc/Release/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.9.2 confirmed via Official Zsh SourceForge files page: 'Download Latest Version zsh-5.9.2.tar.xz'; newest folder 5.9.2 (2026-07-12). (accessed 2026-12-12).", "source_url": "https://sourceforge.net/projects/zsh/files/zsh/", "source_tier": "tier1_official_primary", "version_scope": "5.9.2", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently."
  - "Third-party frameworks (Oh My Zsh, Prezto) carry their own licences and update behaviour; vet them separately."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "pacman", "source_build"]
  primary_workflows: ["interactive_shell", "scripting", "completion_and_prompts", "job_control"]
  config_files: ["~/.zshrc", "~/.zshenv", "~/.zprofile"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Zsh

## Overview
Zsh is an extended Bourne-compatible shell best known for programmable tab completion, powerful globbing with qualifiers, spelling correction, and highly customisable prompts. It is the default interactive shell on macOS and a common upgrade from Bash on Linux, while its scripting extensions go well beyond POSIX sh.

## When to use
- You want programmable completion, glob qualifiers, and prompt control beyond Bash in an interactive shell.
- You are on macOS, where zsh is the default login shell, or you maintain ~/.zshrc dotfiles shared across machines.

## When to avoid
- You write portable scripts for minimal containers where only sh/Bash is guaranteed to exist.
- You prefer batteries-included structured pipelines (try Nushell) or opinionated defaults (try Fish).

## Installation and setup
Install Zsh from your package manager and make it your login shell:
```bash
sudo apt install zsh
zsh --version
chsh -s "$(which zsh)"
```

## Configuration and usage
Interactive configuration lives in `~/.zshrc`; a minimal, safe start:
```bash
# ~/.zshrc
autoload -Uz compinit && compinit
setopt HIST_IGNORE_DUPS EXTENDED_GLOB
export EDITOR=helix
bindkey -v
```

## Limitations and trade-offs
- Rich interactive features are non-POSIX; keep portable scripts in sh/Bash (`#!/bin/sh`) for CI containers.
- The option and completion surface is large, so dotfiles need ownership and testing on upgrades.
- Prompt frameworks can slow startup noticeably if they run many external checks on every prompt.

## Security and trust
- `~/.zshrc` and completion functions execute at shell start; treat cloned dotfiles as code execution.
- Audit plugins and prompt themes: they run in your login shell and can read environment variables and history.

## Version notes
- Exact latest stable release was not pinned for this record; check your distro package or zsh.org for the current release.
- Zsh is distributed under MIT-style licence terms; bundled completion functions carry their project licences.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Zsh repository and MIT licence terms | github.com | 2026-12-11 |
| `ev-002` | Official Zsh documentation | zsh.sourceforge.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently. Third-party frameworks (Oh My Zsh, Prezto) carry their own licences and update behaviour; vet them separately.
