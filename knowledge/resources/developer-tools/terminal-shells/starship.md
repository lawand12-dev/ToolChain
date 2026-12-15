---
schema_version: "2.0.0"
id: "tech:starship"
record_revision: 2
kind: "developer_tool"
name: "Starship"
aliases: ["starship prompt"]
summary: "Cross-shell prompt written in Rust that shows version-control, runtime, toolchain, and cloud context with a single TOML configuration."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "rust"]
maintainer:
  name: "Starship contributors"
  type: "community"
  url: "https://starship.rs"
external_ids:
  github_repo: "starship/starship"
links:
  official_site: "https://starship.rs"
  documentation: "https://starship.rs/config/"
  repository: "https://github.com/starship/starship"
  changelog: "https://github.com/starship/starship/releases"
license:
  spdx: "ISC"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ISC-licensed open-source prompt."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "One prompt configuration for bash, zsh, fish, Nushell, PowerShell, and more; rendered by a single Rust binary."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.28.0"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-07-15"
    - major: '1'
      status: current
      released_at: "2021-11-09"
fit:
  use_when:
    - {statement: "You work across several shells/login hosts and want the same informative prompt everywhere from one config.", evidence_ids: ["ev-002"]}
    - {statement: "You want directory, Git branch/status, and language-version modules without hand-written shell prompt code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a prompt fully written in your shell's own scripting with bespoke logic Starship modules cannot express.", evidence_ids: ["ev-002"]}
    - {statement: "Your terminal is extremely constrained (tiny containers) and an extra binary per prompt render matters.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Consistent, module-rich prompt across shells from one TOML file, traded against an external binary in every prompt draw.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nushell", relation: "works_with", conditions: "Starship provides a Nushell prompt integration (`starship init nu`), alongside zsh, bash, and fish integrations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ghostty", relation: "works_with", conditions: "Starship renders as the shell prompt inside terminal emulators such as Ghostty.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:bash"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Initialize Starship in Bash via the starship init bash snippet in ~/.bashrc."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["shell_startup", "filesystem_read"]
  trust_notes: "The prompt binary runs on every prompt draw and reads repo state; keep the binary updated and review config from untrusted dotfiles."
evidence:
  - {id: "ev-001", claim: "The official starship/starship repository publishes Starship under the ISC licence.", source_url: "https://github.com/starship/starship", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Starship documentation covers init commands per shell and the TOML module configuration format.", source_url: "https://starship.rs/config/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official starship/starship release v1.28.0 corresponds to recorded latest stable version 1.28.0.", source_url: "https://github.com/starship/starship/releases/tag/v1.28.0", source_tier: "tier1_official_primary", version_scope: "1.28.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official starship/starship releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/starship/starship/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Starship guide Bash section instructs adding eval \"$(starship init bash)\" to ~/.bashrc to initialize the Starship prompt in Bash."
    source_url: "https://starship.rs/guide/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "winget", "cargo", "install_script"]
  primary_workflows: ["shell_prompt", "version_control_context", "runtime_version_display"]
  config_files: ["~/.config/starship.toml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Starship

## Overview

Starship is a cross-shell prompt written in Rust. It assembles modules for directory, Git branch and status, language runtimes (Node, Python, Go, Rust...), package versions, and cloud contexts, all configured in one TOML file. Each supported shell calls `starship init <shell>` once; rendering is then identical across shells.

## When to use

- You work across several shells/login hosts and want the same informative prompt everywhere from one config.
- You want directory, Git branch/status, and language-version modules without hand-written shell prompt code.

## When to avoid

- You need a prompt fully written in your shell's own scripting with bespoke logic Starship modules cannot express.
- Your terminal is extremely constrained (tiny containers) and an extra binary per prompt render matters.

## Installation and setup

Install Starship and hook it into your shell:

```bash
brew install starship
echo 'eval "$(starship init zsh)"' >> ~/.zshrc
```

## Configuration and usage

Configuration is `~/.config/starship.toml`:

```bash
format = "$directory$git_branch$git_status$character"

[directory]
truncation_length = 3

[character]
success_symbol = "›"
```

For Nushell use `starship init nu`; for fish `starship init fish`. Modules can be disabled per machine in the same file.

## Limitations and trade-offs

- A subprocess renders every prompt; on very slow filesystems Git modules may need timeouts tuned.
- Highly bespoke prompt logic still needs shell functions alongside Starship.
- Powerline glyphs need a Nerd Font-configured terminal to avoid tofu characters.

## Security and trust

- Starship executes from your shell rc file and inspects repositories; only initialise it from your own dotfiles.
- Prompt modules display branch names and paths from cloned repos; avoid copying prompt strings into logs with secrets.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (ISC).
- Module names in TOML are stable across shells, so one config file serves mixed-shell teams.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Starship repository and ISC licence | github.com | 2026-12-11 |
| `ev-002` | Official Starship configuration | starship.rs | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
