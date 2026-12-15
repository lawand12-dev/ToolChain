---
schema_version: "2.0.0"
id: "tech:fish"
record_revision: 2
kind: "developer_tool"
name: "Fish"
aliases: ["fish shell", "friendly interactive shell"]
summary: "User-friendly interactive shell with autosuggestions, syntax highlighting, and sane defaults that requires little configuration, aimed at interactive use rather than POSIX scripting."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "cross-platform", "local-first", "gpl"]
maintainer:
  name: "Fish shell contributors"
  type: "community"
  url: "https://fishshell.com"
external_ids:
  github_repo: "fish-shell/fish-shell"
links:
  official_site: "https://fishshell.com/"
  documentation: "https://fishshell.com/docs/current/"
  repository: "https://github.com/fish-shell/fish-shell"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0 licensed open-source interactive shell."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "C++"]
software_status:
  state: "active"
  note: "Opinionated interactive shell; deliberately not POSIX-compatible, so scripts stay in sh/Bash."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.9.3"
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2013-09-01'
    - major: '3'
      status: unknown
      released_at: '2018-12-28'
    - major: '4'
      status: current
      released_at: '2025-02-27'
fit:
  use_when:
    - {statement: "You want a pleasant interactive shell with autosuggestions and highlighting out of the box and minimal dotfile tuning.", evidence_ids: ["ev-002"]}
    - {statement: "Your daily work is interactive terminal use, while scripts still target POSIX sh or Bash.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need POSIX/Bash-compatible scripting in your login shell or a huge existing ~/.bashrc/Zsh ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "Your team servers standardise on Bash/Zsh and dotfile sharing must work everywhere unchanged.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Best out-of-box interactive experience with autosuggestions, traded against deliberate non-POSIX syntax and script portability.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nushell", relation: "alternative_to", conditions: "Both are modern opinionated interactive shells; Fish keeps text pipelines with better defaults, Nushell uses typed structured data.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "Fish commonly runs as the pane shell inside tmux sessions; tmux provides multiplexing, Fish provides the interactive shell.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:bash"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Fish documentation includes guidance for Bash users; Fish is a non-POSIX interactive shell alternative to Bash for interactive use, while scripts still target Bash."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read", "filesystem_write"]
  trust_notes: "config.fish, abbreviations, and functions execute at shell start; review cloned fish dotfiles as code before sourcing them."
evidence:
  - {id: "ev-001", claim: "The official fish-shell/fish-shell repository publishes Fish under GPLv2 licence terms.", source_url: "https://github.com/fish-shell/fish-shell", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Fish documentation covers interactive features, syntax, scripting, and configuration for the shell.", source_url: "https://fishshell.com/docs/current/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official fish-shell/fish-shell release 4.9.3 confirms version 4.9.3 exists as a published GitHub release.", source_url: "https://github.com/fish-shell/fish-shell/releases/tag/4.9.3", source_tier: "tier1_official_primary", version_scope: "4.9.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official fish-shell/fish-shell releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/fish-shell/fish-shell/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official fish-shell/fish-shell releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/fish-shell/fish-shell/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Fish documentation includes a fish for Bash users page describing how Fish differs for Bash users."
    source_url: "https://fishshell.com/docs/current/fish_for_bash_users.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Third-party Fisher plugins carry their own licences and maintenance status; vet them separately."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "pacman", "winget"]
  primary_workflows: ["interactive_shell", "scripting", "autosuggestions_and_completion", "job_control"]
  config_files: ["~/.config/fish/config.fish", "~/.config/fish/functions/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Fish

## Overview
Fish ("friendly interactive shell") is an interactive shell designed to be usable with almost no configuration: autosuggestions from history, syntax highlighting, and sensible completion ship by default. It deliberately diverges from POSIX syntax — variables, loops, and conditionals read differently — so it targets interactive use while automation stays in sh/Bash.

## When to use
- You want a pleasant interactive shell with autosuggestions and highlighting out of the box and minimal dotfile tuning.
- Your daily work is interactive terminal use, while scripts still target POSIX sh or Bash.

## When to avoid
- You need POSIX/Bash-compatible scripting in your login shell or a huge existing Bash/Zsh dotfile ecosystem.
- Your team servers standardise on Bash/Zsh and dotfile sharing must work everywhere unchanged.

## Installation and setup
Install Fish from your package manager and make it your login shell:
```bash
sudo apt install fish
fish --version
chsh -s "$(which fish)"
```

## Configuration and usage
Configuration lives in `~/.config/fish/config.fish`; a minimal start using Fish idioms:
```fish
# ~/.config/fish/config.fish
set -gx EDITOR helix
abbr -a g git
alias ll 'ls -l'
```

## Limitations and trade-offs
- Not POSIX-compatible: `source`d snippets and copied Bash idioms often break; keep scripts in sh/Bash.
- Smaller plugin/framework ecosystem than Zsh (Oh My Zsh) dotfiles.
- Some enterprise images and CI runners only guarantee Bash, so Fish stays a local interactive choice.

## Security and trust
- `config.fish`, functions, and Fisher plugins execute at shell start; review cloned dotfiles before first login.
- Abbreviations expand silently at the prompt; keep destructive command abbreviations out of shared config.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (GPL-2.0).
- Fish 4-class rewrites change internals; test dotfiles against your pinned distro version before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Fish repository and GPLv2 licence | github.com | 2026-12-11 |
| `ev-002` | Official Fish documentation | fishshell.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Third-party Fisher plugins carry their own licences and maintenance status; vet them separately.
