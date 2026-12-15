---
schema_version: "2.0.0"
id: "tech:eza"
record_revision: 2
kind: "developer_tool"
name: "eza"
aliases: ["eza ls"]
summary: "Modern Rust replacement for ls with colourised listings, tree views, Git status integration, and file metadata icons for interactive terminal use."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "cross-platform", "rust", "local-first"]
maintainer:
  name: "eza community"
  type: "community"
  url: "https://github.com/eza-community"
external_ids:
  github_repo: "eza-community/eza"
links:
  official_site: "https://eza.rocks/"
  documentation: "https://github.com/eza-community/eza/blob/HEAD/README.md"
  repository: "https://github.com/eza-community/eza"
license:
  spdx: "EUPL-1.2"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "EUPL-1.2-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Actively developed maintained successor to the archived exa project, with Git integration and theme support."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.23.5"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-07-31"
fit:
  use_when:
    - {statement: "You live in the terminal and want ls output with icons, Git status, tree views, and human-readable sizes by default.", evidence_ids: ["ev-002"]}
    - {statement: "You are replacing exa in scripts or dotfiles and want its maintained community successor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need exact POSIX ls output for scripts; eza colours and icons change formats, so alias carefully per context.", evidence_ids: ["ev-002"]}
    - {statement: "You require a tool with no colour or theme configuration surface at all.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Far richer interactive listings than ls, traded against output that scripts must not parse naively and a larger configuration surface.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bat", relation: "alternative_to", conditions: "Both are Rust terminal display tools; eza enhances directory listings (ls), bat enhances file contents (cat).", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:git", relation: "works_with", conditions: "eza can show per-file Git status when run inside a Git repository, integrating listings with version-control state.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fzf", relation: "works_with", conditions: "eza tree and Git-aware listings pair with fzf fuzzy selection in terminal file-browsing workflows.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "eza only reads directory metadata and Git status; the risk surface is shell aliases and themes sourced from dotfiles, which execute shell code like any config."
evidence:
  - {id: "ev-001", claim: "The official eza-community/eza repository publishes eza under the European Union Public Licence 1.2 terms.", source_url: "https://github.com/eza-community/eza", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "eza's official site describes it as a modern replacement for ls with tree views, Git integration, and colourised output.", source_url: "https://eza.rocks/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official eza-community/eza release v0.23.5 confirms latest stable version 0.23.5.","source_url":"https://github.com/eza-community/eza/releases/tag/v0.23.5","source_tier":"tier1_official_primary","version_scope":"0.23.5","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official eza-community/eza releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/eza-community/eza/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "exa is the archived predecessor; distributions may still ship exa, so verify you installed eza itself."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "apt", "winget", "binary_release"]
  primary_workflows: ["directory_listing", "tree_viewing", "git_status_listing", "file_metadata_inspection"]
  config_files: ["~/.config/eza/theme.yml", "EZA_CONFIG_DIR"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# eza

## Overview
eza is a modern replacement for `ls` written in Rust: colourised listings with icons, a `--tree` view, Git status per file when inside a repository, and sensible human-readable sizes and dates. It is the maintained community successor to the archived exa project and is aimed squarely at interactive terminal use rather than scriptable POSIX output.

## When to use
- You live in the terminal and want ls output with icons, Git status, tree views, and human-readable sizes by default.
- You are replacing exa in scripts or dotfiles and want its maintained community successor.

## When to avoid
- You need exact POSIX ls output for scripts; eza colours and icons change formats, so alias carefully per context.
- You require a tool with no colour or theme configuration surface at all.

## Installation and setup
Install eza with the package manager for your platform:
```bash
brew install eza
eza --version
```

## Configuration and usage
Colours and icons come from theme files under the eza config directory; the everyday win is simply aliasing or invoking the richer default listing:
```bash
eza --tree --long --git ~/project | head -20
# scripts should call ls or eza --color=never with explicit flags, not parse interactive output
```

## Limitations and trade-offs
- Decorated output is for humans; scripts should use explicit flags (`--oneline`, `--json` where available) or plain ls.
- Distro packages named exa still exist and are unmaintained; ensure the binary is actually eza.
- Icons and themes are cosmetic coupling: shared dotfiles render differently on machines missing Nerd Font glyphs.

## Security and trust
- eza reads filenames and Git metadata only; treat themed dotfiles and shell aliases as code when copying them between machines.
- Filenames from untrusted archives can contain terminal escapes; eza escapes control characters, but keep that behaviour on.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of eza-community/eza for the current release.
- eza is EUPL-1.2 licensed; the predecessor exa project is archived, so pin the eza-community binary explicitly.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | eza repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official eza documentation | eza.rocks | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. exa is the archived predecessor; distributions may still ship exa, so verify you installed eza itself.
