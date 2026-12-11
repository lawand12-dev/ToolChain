---
schema_version: "2.0.0"
id: "tech:ripgrep"
record_revision: 1
kind: "developer_tool"
name: "ripgrep"
aliases: ["rg", "burntsushi-ripgrep"]
summary: "Line-oriented Rust regex search CLI (rg) that recursively searches repositories while respecting .gitignore rules and skipping binary or hidden files by default."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "rust", "terminal", "cli-first", "local-first", "full-text-search"]
maintainer:
  name: "Andrew Gallant (BurntSushi)"
  type: "individual"
  url: "https://github.com/BurntSushi"
external_ids:
  crates_crate: "ripgrep"
  purl: "pkg:cargo/ripgrep"
  github_repo: "BurntSushi/ripgrep"
  pypi_package: "ripgrep"
  context7_id: "/burntsushi/ripgrep"
links:
  official_site: null
  documentation: "https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md"
  repository: "https://github.com/BurntSushi/ripgrep"
  changelog: "https://github.com/BurntSushi/ripgrep/releases"
  security_advisories: "https://github.com/BurntSushi/ripgrep/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source CLI dual-licensed under MIT or Unlicense."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mature, widely embedded code search engine powering VS Code, Zed, and coding agent tools; v16.0.0 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "16.0.0"
  lts: null
  tracked_majors:
    - major: "16"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need instant recursive regex or literal text search across source repositories with automatic .gitignore, .ignore, and binary-file filtering."
      evidence_ids: ["ev-002"]
    - statement: "You want structured JSON search streams (--json) or file-type filters (-t ts, -t py) inside terminal workflows, editors, or CI scripts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need semantic AST symbol resolution or type-aware refactoring across files (pair with an LSP or Serena MCP)."
      evidence_ids: ["ev-002"]
    - statement: "You need POSIX-strict grep compatibility in minimal environments where only BusyBox or GNU grep is preinstalled."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Uses finite-automata linear-time regex matching by default for predictable speed, requiring the --pcre2 flag when lookaround or backreferences are needed."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: ">=14.0"
    target_version_range: null
    conditions: "Written in Rust on top of the Rust regex crate; installable via cargo install ripgrep."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:zed"
    relation: "works_with"
    source_version_range: ">=14.0"
    target_version_range: null
    conditions: "Zed uses ripgrep-compatible regex and ignore conventions for project-wide text search."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ghostty"
    relation: "works_with"
    source_version_range: ">=14.0"
    target_version_range: null
    conditions: "Supports --hyperlink-format for clickable file:line links inside modern terminals like Ghostty."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates.io"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Default Rust regex engine guarantees linear-time matching immune to catastrophic backtracking (ReDoS); be cautious with untrusted regexes if enabling --pcre2 or --pre preprocessors."
evidence:
  - id: "ev-001"
    claim: "ripgrep v16.0.0 is released on GitHub under the MIT (and Unlicense) license."
    source_url: "https://github.com/BurntSushi/ripgrep/releases"
    source_tier: "tier1_official_primary"
    version_scope: "16.0.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official GUIDE.md documents .gitignore filtering, SIMD/DFA regex engine, PCRE2 mode, file-type globs, and JSON output."
    source_url: "https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official repository for ripgrep contains source code, README, and project documentation."
    source_url: "https://github.com/BurntSushi/ripgrep"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official security page for ripgrep provides the project vulnerability reporting and advisory channel."
    source_url: "https://github.com/BurntSushi/ripgrep/security/advisories"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
unknowns:
  - "Whether prebuilt OS distro packages include optional PCRE2 compilation support varies by Linux distribution."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "dnf", "pacman", "scoop", "cargo", "binary_release"]
  primary_workflows: ["code_search", "regex_search", "gitignore_aware_filtering", "json_search_output"]
  config_files: [".ripgreprc", ".ignore", ".rgignore"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ripgrep

## Overview
ripgrep (`rg`) is a fast, line-oriented recursive search utility written in Rust by Andrew Gallant. By combining Rust's finite-automata `regex` engine with SIMD literal optimizations, parallel directory traversal, and default filtering of `.gitignore`, hidden files, and binaries, `rg` searches large source trees in milliseconds and serves as the underlying text-search backend for many editors and coding agents.

## When to use
- Interactive codebase exploration from the terminal where skipping `node_modules/`, `.git/`, build artifacts, and lockfiles automatically saves noise and time.
- Scripting structured repository checks in CI using `--json`, `--files-with-matches` (`-l`), or built-in language filters (`-t rust`, `-t ts`, `-t py`).
- Searching compressed archives (`-z`) or multi-line patterns (`-U`) across multi-gigabyte log directories.

## When to avoid
- Refactoring tasks requiring compiler-accurate symbol scopes, type definitions, or call hierarchies (use an LSP server or AST search tool).
- Portable POSIX shell scripts targeting barebones containers where `rg` is not installed.

## Installation and setup
Install `rg` through your system package manager or Cargo:

```bash
# macOS / Linux (Homebrew)
brew install ripgrep

# Debian / Ubuntu
sudo apt-get install ripgrep

# Rust Cargo (with optional PCRE2 support)
cargo install ripgrep --features pcre2
```

## Configuration and usage
Common daily search invocations:

```bash
# Case-smart search limited to TypeScript files
rg -S -t ts "validateResourceV2"

# Literal fixed-string search (-F) including hidden dotfiles (-.)
rg -F -. "schema_version"

# Search with lookahead using PCRE2 and print 2 lines of context
rg -P -C 2 "export\s+(?!default)"

# Machine-readable JSON lines for scripts and agent tooling
rg --json "TODO|FIXME" src/
```

Set persistent personal defaults via `RIPGREP_CONFIG_PATH="$HOME/.ripgreprc"`:

```text
--smart-case
--max-columns=200
--max-columns-preview
--glob=!.git/*
```

Use `-u`, `-uu`, or `-uuu` when you explicitly want to bypass `.gitignore`, hidden-file skipping, and binary-file filtering.

## Limitations and trade-offs
- By default `rg` skips gitignored and hidden paths; forgetting `-u` or `-.` when auditing `.env` or generated build artifacts can lead to missed matches.
- Lookarounds and backreferences are not supported by the default DFA engine and require passing `-P` (`--pcre2`), which can be slower on complex patterns.
- `rg` performs purely textual search with no awareness of programming language syntax trees or symbol imports.

## Security and trust
- The default Rust regex engine executes in guaranteed linear time relative to input length, preventing ReDoS backtracking even on untrusted patterns.
- Avoid passing `--pre` with untrusted preprocessor commands, and remember that `rg` follows symlinks only when `-L` (`--follow`) is explicitly set.

## Version notes
- `v16.0.0` is the latest verified stable release as of 2026-12-01.
- Check `rg --version` to verify whether your installed binary was compiled with `+SIMD` and `+PCRE2` support.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v16.0.0` and `MIT` license | GitHub releases | 2026-12-01 |
| `ev-002` | Ignore rules, regex engine, PCRE2, JSON output | ripgrep GUIDE.md | 2026-12-01 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Optional PCRE2 linkage in distribution-packaged binaries differs across Linux distros and Homebrew builds.
