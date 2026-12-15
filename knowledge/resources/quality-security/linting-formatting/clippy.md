---
schema_version: "2.0.0"
id: "tech:clippy"
record_revision: 2
kind: "developer_tool"
name: "Clippy"
aliases: ["rust-clippy", "cargo clippy"]
summary: "Rust's official linter (Clippy) that catches idiomatic mistakes, perf issues, and style problems beyond rustc warnings, with machine-applicable fix suggestions."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "rust", "linting", "cli-first", "ci-cd", "local-first", "memory-safe"]
maintainer:
  name: "Rust Clippy Team"
  type: "community"
  url: "https://rust-lang.github.io"
external_ids:
  github_repo: "rust-lang/rust-clippy"
links:
  official_site: "https://rust-lang.github.io/rust-clippy/"
  documentation: "https://doc.rust-lang.org/clippy/"
  repository: "https://github.com/rust-lang/rust-clippy"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/rust-lang/rust-clippy/security/advisories"
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Part of Rust, MIT or Apache-2.0 licensed."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships as a rustup component matched to your toolchain channel; lint levels configure in Cargo.toml."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.100.0
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A Rust codebase wants `cargo clippy -- -D warnings` enforced in CI and idiomatic suggestions during review."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Rust codebases, or projects that cannot tolerate Clippy's toolchain-channel pinning during upgrades."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hundreds of lint groups improve idiomatic quality quickly, but pedantic groups generate noise that needs allowlisting."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Clippy runs through Cargo as `cargo clippy` for Rust crates."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Clippy runs through the cargo clippy subcommand in Cargo projects."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Clippy can run as a cargo clippy step in continuous integration pipelines."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Statically analyses Rust code and can apply fixes; review autofix diffs before committing."
evidence:
  - id: "ev-001"
    claim: "Clippy is part of the Rust project and is MIT or Apache-2.0 licensed."
    source_url: "https://github.com/rust-lang/rust-clippy/blob/master/LICENSE-APACHE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Clippy documentation lists lint groups and explains running cargo clippy with warning levels."
    source_url: "https://doc.rust-lang.org/clippy/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official rust-lang/rust release 1.100.0 ships the Clippy version distributed with that Rust toolchain."
    source_url: "https://github.com/rust-lang/rust/releases/tag/1.100.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.100.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Clippy documentation describes running Clippy in continuous integration with cargo clippy."
    source_url: "https://doc.rust-lang.org/clippy/continuous_integration/index.html"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact lint ruleset varies by rustup toolchain version."
  - "Rules promoted between warn/deny across releases can break `-D warnings` builds after toolchain upgrades."
spec:
  interface: "cli"
  install_methods: ["rustup component add clippy"]
  primary_workflows: ["linting", "autofix", "ci_lint_gate"]
  config_files: ["clippy.toml", "Cargo.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Clippy

## Overview
Clippy is the official Rust linter shipping with the toolchain as a rustup component. Beyond compiler warnings it reports hundreds of lints about idioms, complexity, perf, and style, many with `cargo clippy --fix`-applicable suggestions.

## When to use
- Rust services/libraries enforcing `cargo clippy -- -D warnings` in CI.
- Teams adopting pedantic/nursery lint groups selectively via Cargo.toml `[lints.clippy]` tables.

## When to avoid
- Codebases pinned to old toolchains that cannot update the Clippy component in lockstep.
- Expecting Clippy to format code; pair it with rustfmt.

## Installation and setup
Clippy installs as a rustup component alongside your toolchain:

```bash
rustup component add clippy
cargo clippy --version
```

## Configuration and usage
Run lints and optionally apply safe fixes:

```
cargo clippy --all-targets -- -D warnings
# Apply machine-applicable suggestions interactively:
cargo clippy --fix --allow-dirty
```

```bash
cargo clippy
```

## Limitations and trade-offs
- Component version is tied to the toolchain channel; nightly-only lints need a nightly toolchain.
- Pedantic/nursery groups create many stylistic warnings; enable them incrementally per crate.

## Security and trust
- Clippy parses code via the compiler driver without executing target logic (build scripts excepted via Cargo).
- Review `cargo clippy --fix` diffs; apply fixes in reviewed commits.

## Version notes
- Clippy versions track rustc releases; upgrade the toolchain and Clippy together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Clippy is part of the Rust project and is MIT or Apache-2.0 licensed. | https://github.com/rust-lang/rust-clippy/blob/master/LICENSE-APACHE | 2026-12-11 |
| `ev-002` | Official Clippy documentation lists lint groups and explains running cargo clippy with warning levels. | https://doc.rust-lang.org/clippy/ | 2026-12-11 |

**Unknowns:** Exact lint ruleset varies by rustup toolchain version. Rules promoted between warn/deny across releases can break `-D warnings` builds after toolchain upgrades.
