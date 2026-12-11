---
schema_version: "2.0.0"
id: "tech:ghostty"
record_revision: 1
kind: "developer_tool"
name: "Ghostty"
aliases: ["ghostty-terminal", "libghostty"]
summary: "GPU-accelerated, native-UI cross-platform terminal emulator written in Zig with standards-compliant VT handling, Kitty graphics protocol, and zero-config defaults."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "local-first", "systems-programming"]
maintainer:
  name: "Mitchell Hashimoto and Ghostty Contributors"
  type: "community"
  url: "https://ghostty.org"
external_ids:
  context7_id: "/ghostty-org/ghostty"
  github_repo: "ghostty-org/ghostty"
links:
  official_site: "https://ghostty.org"
  documentation: "https://ghostty.org/docs"
  repository: "https://github.com/ghostty-org/ghostty"
  changelog: "https://github.com/ghostty-org/ghostty/releases"
  security_advisories: "https://github.com/ghostty-org/ghostty/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source desktop terminal emulator and embeddable libghostty core."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos"]
languages: ["Zig", "Swift", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained native terminal emulator for macOS (AppKit/Metal) and Linux (GTK4/OpenGL); v1.4.0 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.4.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a fast GPU-accelerated terminal that uses native macOS and Linux UI chrome, tabs, and splits while supporting modern escape sequences out of the box."
      evidence_ids: ["ev-002"]
    - statement: "You need high-throughput scrollback rendering, Kitty graphics/keyboard protocols, and simple flat key-value configuration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a native Windows GUI binary right now or depend on complex Lua-scriptable terminal multiplexing across remote SSH domains (compare WezTerm or tmux)."
      evidence_ids: ["ev-002"]
    - statement: "You work in minimal headless server environments without GPU rendering support."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Delivers native OS windowing and low-latency Metal/OpenGL rendering without a scripting runtime, trading away deep Lua extensibility and detached remote sessions."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:zed"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Commonly paired with Zed on macOS and Linux for a fast native GPU-accelerated editor and terminal workflow."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ripgrep"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Renders large ripgrep search outputs and clickable OSC 8 terminal hyperlinks smoothly at high throughput."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gh-cli"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ghostty is a terminal surface for interactive CLI tools such as the GitHub CLI."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_shell_execution", "gpu_rendering", "clipboard_access"]
  trust_notes: "Review clipboard-read and OSC 52 settings before connecting to untrusted SSH hosts; Ghostty prompts or restricts unsafe clipboard reads by default."
evidence:
  - id: "ev-001"
    claim: "Ghostty v1.4.0 is published at github.com/ghostty-org/ghostty under the MIT license."
    source_url: "https://github.com/ghostty-org/ghostty/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.4.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Ghostty documentation covers Zig/libghostty architecture, native macOS/Linux UI, key-value config, and terminfo/SSH integration."
    source_url: "https://ghostty.org/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official site for Ghostty describes the product, its features, and intended use."
    source_url: "https://ghostty.org"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Ghostty contains source code, README, and project documentation."
    source_url: "https://github.com/ghostty-org/ghostty"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact timeline for an official native Windows release should be verified on ghostty.org/docs."
spec:
  interface: "gui"
  install_methods: ["homebrew", "apt", "pacman", "nix", "flatpak", "source_zig"]
  primary_workflows: ["terminal_emulation", "pane_splitting", "shell_integration", "gpu_text_rendering"]
  config_files: ["$XDG_CONFIG_HOME/ghostty/config"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Ghostty

## Overview
Ghostty is an MIT-licensed, GPU-accelerated terminal emulator written in Zig that pairs a shared cross-platform terminal core (`libghostty`) with truly native platform interfaces: Swift/AppKit and Metal on macOS, and GTK4/libadwaita with OpenGL on Linux. It aims for fast rendering, strict VT standards compliance, modern extensions such as the Kitty graphics and keyboard protocols, and sensible defaults that require minimal configuration.

## When to use
- Daily local terminal development on macOS or Linux where native OS tabs, splits, font rendering, and low input latency matter.
- Running rich TUI tools, coding agents, and terminal image previews that rely on truecolor, synchronized output, and Kitty keyboard/graphics protocols.
- Teams wanting a clean plain-text config file with hot reload and built-in theme library rather than maintaining complex dotfiles.

## When to avoid
- Windows-first workstations needing a native desktop terminal emulator today.
- Workflows that require built-in persistent session detachment across reboots or network drops (pair Ghostty with `tmux` or `zellij` for session persistence).
- Power users who rely on programmatic Lua scripting inside the terminal emulator itself.

## Installation and setup
Install Ghostty via Homebrew on macOS or your Linux distribution package manager:

```bash
# macOS (Homebrew Cask)
brew install --cask ghostty

# Arch Linux
sudo pacman -S ghostty

# Inspect active version and built-in CLI helpers
ghostty +version
ghostty +list-themes
```

## Configuration and usage
Ghostty reads a flat key-value config file at `~/.config/ghostty/config` (or `~/Library/Application Support/com.mitchellh.ghostty/config` on macOS):

```ini
font-family = JetBrains Mono
font-size = 13
theme = dark:Catppuccin Mocha,light:Catppuccin Latte
window-padding-x = 8
window-padding-y = 6
macos-option-as-alt = true
shell-integration = detect
clipboard-read = ask
clipboard-write = allow
```

Validate configuration syntax and inspect all supported options directly from the CLI:

```bash
ghostty +validate-config
ghostty +show-config --default --docs | less
```

When SSHing to older remote Linux hosts that lack the `xterm-ghostty` terminfo entry, enable `shell-integration-features = ssh-terminfo` or copy the terminfo once:

```bash
infocmp -x xterm-ghostty | ssh user@remote-host -- tic -x -
```

## Limitations and trade-offs
- Using `TERM=xterm-ghostty` can cause arrow-key or color glitches on legacy remote servers until `xterm-ghostty` terminfo is installed or `ssh-env` fallback is enabled.
- Built-in splits and tabs live inside the local GUI process and do not survive closing the application or dropping SSH links without `tmux`.
- Flat configuration keeps startup predictable and simple, but cannot express arbitrary dynamic scripting logic.

## Security and trust
- Terminal escape sequences from untrusted remote logs or SSH hosts can attempt clipboard reads (OSC 52) or title-injection tricks; keep `clipboard-read = ask` or `deny` when inspecting untrusted output.
- Ghostty warns before pasting multi-line commands when bracketed paste protections are active to prevent accidental command execution.

## Version notes
- `v1.4.0` is the latest verified stable release as of 2026-12-01.
- Ghostty ships periodic `1.x` minor releases adding rendering improvements, config options, and expanded `libghostty` C API stability.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.4.0` and `MIT` license | GitHub releases | 2026-12-01 |
| `ev-002` | Native macOS/Linux UI, Zig core, config and terminfo docs | ghostty.org/docs | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Official native Windows release schedule and public `libghostty` ABI freeze milestone should be re-checked on `ghostty.org/docs`.
