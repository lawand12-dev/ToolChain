---
schema_version: "2.0.0"
id: "tech:oh-my-posh"
record_revision: 2
kind: "developer_tool"
name: "Oh My Posh"
aliases: ["ohmyposh"]
summary: "Prompt theme engine for zsh, bash, PowerShell, and other shells that renders Git status, paths, runtimes, and segments from JSON theme files."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "cross-platform", "local-first"]
maintainer:
  name: "Jan De Dobbeleer"
  type: "individual"
  url: "https://github.com/JanDeDobbeleer"
external_ids:
  github_repo: "JanDeDobbeleer/oh-my-posh"
links:
  official_site: "https://ohmyposh.dev/"
  documentation: "https://ohmyposh.dev/docs/"
  repository: "https://github.com/JanDeDobbeleer/oh-my-posh"
  changelog: "https://github.com/JanDeDobbeleer/oh-my-posh/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source prompt engine."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Cross-shell prompt renderer driven by JSON themes; segments query Git and runtimes on every prompt draw."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "33.4.2"
  tracked_majors:
    - major: '23'
      status: unknown
      released_at: "2024-10-11"
    - major: '24'
      status: unknown
      released_at: "2024-11-04"
    - major: '25'
      status: unknown
      released_at: "2025-02-27"
    - major: '26'
      status: unknown
      released_at: "2025-05-29"
    - major: '27'
      status: unknown
      released_at: "2025-10-03"
    - major: '28'
      status: unknown
      released_at: "2025-11-23"
    - major: '29'
      status: unknown
      released_at: "2026-01-06"
    - major: '30'
      status: unknown
      released_at: "2026-07-30"
    - major: '31'
      status: unknown
      released_at: "2026-08-30"
    - major: '32'
      status: unknown
      released_at: "2026-11-08"
    - major: '33'
      status: current
      released_at: "2026-11-17"
fit:
  use_when:
    - {statement: "You want a rich, themeable prompt with Git, language-runtime, and cloud segments in zsh, bash, or PowerShell.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants one JSON prompt theme shared across developers on different shells and OSes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the absolute fastest prompt draw on huge repositories where segment queries add latency.", evidence_ids: ["ev-002"]}
    - {statement: "You are happy with a text-only prompt and do not want a prompt daemon binary in dotfiles.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich cross-shell prompt segments from one theme format, traded against per-prompt subprocess and query latency.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:starship", relation: "alternative_to", conditions: "Both render cross-shell prompts; Oh My Posh uses JSON themes per shell, Starship uses a single TOML configuration.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:powershell"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Initialize Oh My Posh from the PowerShell profile with oh-my-posh init pwsh."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:zsh"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Initialize Oh My Posh in Zsh by adding eval $(oh-my-posh init zsh) to ~/.zshrc."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "git_subprocesses", "filesystem_read"]
  trust_notes: "Prompt segments execute Git and runtime queries at every prompt; only use themes and segment configs from trusted dotfiles."
evidence:
  - {id: "ev-001", claim: "The official JanDeDobbeleer/oh-my-posh repository publishes Oh My Posh under the MIT licence.", source_url: "https://github.com/JanDeDobbeleer/oh-my-posh", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Oh My Posh documentation covers installation, themes, segments, and shell integration for supported shells.", source_url: "https://ohmyposh.dev/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official JanDeDobbeleer/oh-my-posh release v33.4.2 confirms latest stable version 33.4.2.", source_url: "https://github.com/JanDeDobbeleer/oh-my-posh/releases/tag/v33.4.2", source_tier: "tier1_official_primary", version_scope: "33.4.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official JanDeDobbeleer/oh-my-posh releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/JanDeDobbeleer/oh-my-posh/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Oh My Posh shell documentation instructs adding oh-my-posh init pwsh | Invoke-Expression as the last line of the PowerShell profile script."
    source_url: "https://ohmyposh.dev/docs/installation/shell"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Oh My Posh shell documentation instructs adding eval $(oh-my-posh init zsh) as the last line of ~/.zshrc for Zsh."
    source_url: "https://raw.githubusercontent.com/JanDeDobbeleer/oh-my-posh/main/website/docs/installation/shell.mdx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["homebrew", "winget", "apt", "binary_release"]
  primary_workflows: ["shell_prompt_rendering", "git_status_segments", "theme_customisation"]
  config_files: ["~/oh-my-posh-theme.json", "~/.config/ohmyposh/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Oh My Posh

## Overview
Oh My Posh renders a highly customisable shell prompt from JSON theme definitions. Segments display Git branch and status, current directory, language runtimes, cloud context, execution time, and more, identically across zsh, bash, fish, PowerShell, and others through a small Go binary.

## When to use
- You want a rich, themeable prompt with Git, language-runtime, and cloud segments in zsh, bash, or PowerShell.
- Your team wants one JSON prompt theme shared across developers on different shells and OSes.

## When to avoid
- You need the absolute fastest prompt draw on huge repositories where segment queries add latency.
- You are happy with a text-only prompt and do not want a prompt daemon binary in dotfiles.

## Installation and setup
Install Oh My Posh and print its version:
```bash
brew install oh-my-posh
oh-my-posh version
```

## Configuration and usage
Initialise it from your shell rc with a theme config; for zsh:
```bash
eval "$(oh-my-posh init zsh --config ~/oh-my-posh-theme.json)"
# for bash: eval "$(oh-my-posh init bash --config ~/oh-my-posh-theme.json)"
```

## Limitations and trade-offs
- Every prompt draw spawns the binary and segment queries; enormous repos can feel slower.
- Theme JSON for many segments becomes a maintenance surface of its own.
- Powerline glyphs need a patched Nerd Font in the terminal for best rendering.

## Security and trust
- Segments run Git and tool commands on every prompt; avoid themes that execute arbitrary shell from shared dotfiles.
- Keep execution-time and network segments scoped so prompts do not leak sensitive context in recordings.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Theme schema evolves; pin the binary version alongside a committed theme file.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Oh My Posh repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Oh My Posh documentation | ohmyposh.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
