---
schema_version: "2.0.0"
id: "tech:delve"
record_revision: 1
kind: "developer_tool"
name: "Delve"
aliases: ["dlv", "go-delve"]
summary: "Debugger for Go programs with a terminal CLI, headless DAP server, and full goroutine, variable, and stack inspection."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "go", "cli-first", "dap"]
maintainer:
  name: "Go Delve contributors"
  type: "community"
  url: "https://github.com/go-delve/delve"
external_ids:
  purl: "pkg:golang/github.com/go-delve/delve/cmd/dlv"
  github_repo: "go-delve/delve"
links:
  official_site: "https://github.com/go-delve/delve"
  documentation: "https://github.com/go-delve/delve/blob/master/Documentation/cli/README.md"
  repository: "https://github.com/go-delve/delve"
  changelog: "https://github.com/go-delve/delve/releases"
  security_advisories: "https://github.com/go-delve/delve/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go debugger CLI and DAP server."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained Go debugger; v1.27.2 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.27.2"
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
    - statement: "You need to debug a Go program interactively with breakpoints, goroutine stacks, and variable inspection at the terminal."
      evidence_ids: ["ev-002"]
    - statement: "Your editor or IDE needs a headless Go debug adapter speaking the Debug Adapter Protocol."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need CPU or memory profiling of a running Go process, where pprof or a sampling profiler causes less overhead."
      evidence_ids: ["ev-002"]
    - statement: "You cannot grant ptrace or debugger privileges in your container or sandbox environment."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Native debugger fidelity for Go including goroutine-aware stepping, at the cost of ptrace privileges and a stopped inferior process."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: ">=1.27"
    target_version_range: null
    conditions: "Delve debugs Go binaries and needs a matching Go toolchain for source-level debugging."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vscode"
    relation: "integrates_with"
    source_version_range: ">=1.27"
    target_version_range: null
    conditions: "VS Code Go extensions launch Delve as their DAP debug adapter."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:neovim"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Delve exposes a Debug Adapter Protocol server that Neovim debugging clients can connect to."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["ptrace_attach", "workspace_read_write"]
  trust_notes: "Delve attaches to processes with ptrace privileges; run it only on processes you own and never expose its headless DAP listener beyond localhost."
evidence:
  - id: "ev-001"
    claim: "Delve v1.27.2 is released on GitHub under the MIT License."
    source_url: "https://github.com/go-delve/delve/releases/tag/v1.27.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.27.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Delve documentation covers the terminal CLI, headless mode, DAP server, and goroutine inspection."
    source_url: "https://github.com/go-delve/delve/blob/master/Documentation/cli/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Delve lists versioned releases and changes."
    source_url: "https://github.com/go-delve/delve/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Delve describes the product, its features, and intended use."
    source_url: "https://github.com/go-delve/delve"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact Go toolchain versions supported by a given Delve release should be checked in its release notes before debugging newer Go binaries."
spec:
  interface: "cli"
  install_methods: ["go_install", "homebrew", "binary_release"]
  primary_workflows: ["interactive_debugging", "dap_debug_adapter", "goroutine_inspection", "headless_debugging"]
  config_files: ["launch.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Delve

## Overview
Delve (`dlv`) is the standard debugger for Go. It runs a terminal CLI (`dlv debug`, `dlv exec`, `dlv attach`), a headless mode for scripting, and a Debug Adapter Protocol (DAP) server that editors such as VS Code use for breakpoints, stepping, and variable views. It understands goroutines natively, registers, stack frames, and Go-specific types.

## When to use
- Interactive debugging of Go services: breakpoints, conditional breakpoints, watch expressions, goroutine stacks.
- Editor debugging through the DAP server (`dlv dap`).
- Reproducing race or deadlock behavior with a stopped, inspected process.

## When to avoid
- Pure CPU/memory profiling of a healthy running process (use pprof-based profilers).
- Environments where ptrace is blocked and no alternative debug path exists.

## Installation and setup

```bash
go install github.com/go-delve/delve/cmd/dlv@v1.27.2
dlv version
```

Binary releases and Homebrew installs are also published per release.

## Configuration and usage

```bash
# Build and debug the current module package
dlv debug ./cmd/server

# Debug a prebuilt binary
dlv exec ./bin/server

# Attach to a running process
dlv attach 12345
```

Inside the CLI, useful commands are `break main.main`, `continue`, `goroutines`, `stack`, and `print <expr>`. For editor sessions, launch Delve headless over DAP:

```bash
dlv dap --listen 127.0.0.1:38697 --log-output dap
```

## Limitations and trade-offs
- Debugging stops the inferior process; inspect-and-continue is not sampling.
- Cross-compiled or stripped binaries limit source and variable fidelity.
- Kernel ptrace policy (`yama`) can block attaching to processes you do not own.

## Security and trust
- Treat `dlv` as a privileged local tool: it inherits the target process's privileges.
- Keep the DAP listener on loopback only; it grants full control of the debugged process.

## Version notes
- `v1.27.2` is the latest verified stable release as of 2026-12-11.
- Match the Delve version to the Go toolchain used to build the target binary.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.27.2`, MIT license | GitHub releases | 2026-12-11 |
| `ev-002` | CLI, headless, and DAP debugging | Official Delve docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Per-release Go version support matrix should be checked in the exact release notes.
