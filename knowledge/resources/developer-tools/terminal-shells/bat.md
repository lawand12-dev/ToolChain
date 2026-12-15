---
schema_version: "2.0.0"
id: "tech:bat"
record_revision: 3
kind: "developer_tool"
name: "bat"
aliases: ["bat cat"]
summary: "Rust-based `cat` replacement with syntax highlighting, Git change markers, line numbers, and paging for terminal file inspection."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first", "rust"]
maintainer:
  name: "sharkdp and contributors"
  type: "community"
  url: "https://github.com/sharkdp/bat"
external_ids:
  github_repo: "sharkdp/bat"
links:
  official_site: null
  documentation: "https://github.com/sharkdp/bat/blob/master/README.md"
  repository: "https://github.com/sharkdp/bat"
  changelog: "https://github.com/sharkdp/bat/releases"
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Dual MIT or Apache-2.0 licensed open-source tool."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Dual-licensed (MIT OR Apache-2.0) cat clone; the binary is often `batcat` on Debian/Ubuntu due to a name clash."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.27.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-04-22"
fit:
  use_when:
    - {statement: "You inspect source and config files in the terminal and want syntax highlighting plus Git gutter markers.", evidence_ids: ["ev-002"]}
    - {statement: "You use bat as the previewer inside fzf or your editor's terminal integration.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You pipe file contents into other programs where highlighting/paging would corrupt output (use `cat` or `bat -P`).", evidence_ids: ["ev-002"]}
    - {statement: "You need to print raw binaries; bat deliberately refuses or decorates binary output.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Readable, highlighted file inspection with Git context, traded against paging behaviour that scripts must disable explicitly.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:delta", relation: "alternative_to", status: "conditional", conditions: "Bat displays terminal file contents with syntax highlighting and paging as a cat replacement, while git-delta is a syntax-highlighting pager for Git diffs.", evidence_ids: ["ev-001"]}
  - target_id: "tech:fzf"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "bat README documents using bat as the previewer for fzf."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:less"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "bat automatically pages terminal output to less."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "pager_subprocess"]
  trust_notes: "bat pages through `less` and reads config files; keep `BAT_CONFIG_PATH` pointed at trusted configuration and use `-P` in scripts."
evidence:
  - {id: "ev-001", claim: "The official sharkdp/bat repository publishes bat under MIT OR Apache-2.0 dual licensing, as stated in its README and licence files.", source_url: "https://github.com/sharkdp/bat", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official bat README documents syntax highlighting themes, Git integration, paging, configuration, and the `batcat` Debian name.", source_url: "https://github.com/sharkdp/bat/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official sharkdp/bat release v0.27.0 confirms latest stable version 0.27.0.", source_url: "https://github.com/sharkdp/bat/releases/tag/v0.27.0", source_tier: "tier1_official_primary", version_scope: "0.27.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sharkdp/bat releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/sharkdp/bat/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official bat README documents using bat as a previewer for fzf with the --color=always option."
    source_url: "https://raw.githubusercontent.com/sharkdp/bat/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official bat README documents automatic paging to less when output is a terminal."
    source_url: "https://raw.githubusercontent.com/sharkdp/bat/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget", "cargo", "binary_release"]
  primary_workflows: ["file_inspection", "syntax_highlighting", "fzf_preview"]
  config_files: ["~/.config/bat/config"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# bat

## Overview

bat is a Rust `cat` clone that prints files with syntax highlighting, line numbers, Git modification markers, and automatic paging to `less`. It detects file types, handles plain text passthrough when piped, and supports themes and custom syntax definitions. It is primarily an inspection/preview tool, not a pipeline data transformer.

## When to use

- You inspect source and config files in the terminal and want syntax highlighting plus Git gutter markers.
- You use bat as the previewer inside fzf or your editor's terminal integration.

## When to avoid

- You pipe file contents into other programs where highlighting/paging would corrupt output (use `cat` or `bat -P`).
- You need to print raw binaries; bat deliberately refuses or decorates binary output.

## Installation and setup

Install bat (note the Debian/Ubuntu binary name):

```bash
brew install bat
bat --version
# Debian/Ubuntu: apt install bat  (binary may be `batcat`)
```

## Configuration and usage

Configuration lives in `~/.config/bat/config`:

```bash
--theme="Catppuccin Mocha"
--style="numbers,changes,header"
--paging=auto
```

In scripts use `bat -P file` (no paging, plain output) or alias `cat=bat` only interactively.

## Limitations and trade-offs

- Paging/highlighting must be disabled in scripts (`-P`, `--plain`) to avoid corrupting piped output.
- Binary files are detected and not dumped raw, which surprises users expecting byte-for-byte `cat`.
- Theme definitions and caches need `bat cache --build` after adding custom assets.

## Security and trust

- bat reads themes and the config file at startup; point `BAT_CONFIG_PATH` only at trusted locations.
- When used as an fzf previewer, filenames flow into shell preview commands; keep the fzf side quoted correctly.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT OR Apache-2.0).
- Debian/Ubuntu ship the binary as `batcat` because of a historic name conflict with another package.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | bat repository and dual licence | github.com | 2026-12-11 |
| `ev-002` | Official bat README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
