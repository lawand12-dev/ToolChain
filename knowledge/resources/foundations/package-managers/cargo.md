---
schema_version: "2.0.0"
id: "tech:cargo"
record_revision: 4
kind: "runtime_toolchain"
name: "Cargo"
aliases: []
summary: "Rust build system and package manager resolving crates.io dependencies, compiling workspaces, and producing reproducible Cargo.lock builds."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "rust", "package-manager", "cli-first", "compiler", "systems-programming"]
maintainer: {"name": "Rust Project (Rust Foundation)", "type": "foundation", "url": "https://foundation.rust-lang.org"}
external_ids:
  github_repo: "rust-lang/cargo"
links:
  official_site: "https://doc.rust-lang.org/cargo/"
  documentation: "https://github.com/rust-lang/cargo/blob/HEAD/README.md"
  repository: "https://github.com/rust-lang/cargo"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT OR Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual-licensed MIT OR Apache-2.0 open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with rustup; manages crates.io dependencies and Cargo.lock lockfiles."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.100.0", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build Rust applications or libraries and need dependency resolution, workspace builds, tests, and publishing via crates.io."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You work outside the Rust ecosystem; Cargo only manages Rust crates and the rustc toolchain it drives."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated build/package/test workflow versus compile-time cost of large dependency graphs and proc-macro heavy crates."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cargo is Rust's official build system and package manager, installed alongside rustc via rustup.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:rust-analyzer"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "rust-analyzer reads Cargo project metadata to provide IDE features."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cargo commands run as CI steps in GitHub Actions workflows."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Audit build scripts (build.rs) of dependencies: they compile and run at build time. Commit Cargo.lock for binaries."}
evidence:
  - {"id": "ev-001", "claim": "Cargo is dual-licensed under MIT OR Apache-2.0; see rust-lang/cargo LICENSE-MIT and LICENSE-APACHE files.", "source_url": "https://github.com/rust-lang/cargo/blob/master/LICENSE-MIT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Cargo book describes Cargo as Rust's build system and package manager for dependencies, workspaces, and publishing.", "source_url": "https://doc.rust-lang.org/cargo/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Rust 1.100.0 release announcement documents the Rust release that ships Cargo 1.100.0."
    source_url: "https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/"
    source_tier: "tier1_official_primary"
    version_scope: "1.100.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rust-analyzer site describes a Rust language server that works with Cargo projects."
    source_url: "https://rust-analyzer.github.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Cargo book documents continuous integration usage with cargo build, test, and clippy steps."
    source_url: "https://doc.rust-lang.org/cargo/guide/continuous-integration.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Cargo versions track the rustc release train (1.x) rather than an independent scheme; no separate latest_stable is recorded."
spec:
  role: "package_manager"
  target_languages: ["Rust"]
  install_methods: ["rustup"]
  lockfile_formats: ["Cargo.lock"]
  supported_specs: ["crates.io registry", "Cargo workspaces", "semantic version requirements"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Cargo

## Overview
Cargo is the official build system and package manager for Rust, installed with the rustup toolchain. It downloads and compiles crates.io dependencies into `target/`, records exact resolved versions in `Cargo.lock`, and unifies build, test, doc, and publish commands. Workspaces let monorepos share one lockfile across many crates.

## When to use
- You build Rust applications or libraries and need dependency resolution, workspace builds, tests, and publishing via crates.io.
- Any Rust crate, binary, or workspace; `cargo build`, `cargo test`, and `cargo publish` cover the workflow.

## When to avoid
- You work outside the Rust ecosystem; Cargo only manages Rust crates and the rustc toolchain it drives.
- Non-Rust builds; use the ecosystem's own manager (npm, pip, Maven) rather than forcing Cargo into foreign toolchains.

## Installation and setup
Install Cargo with rustup (the official Rust toolchain installer):
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
cargo --version
```

## Configuration and usage
A minimal `Cargo.toml`:
```toml
[package]
name = "hello"
version = "0.1.0"
edition = "2021"

[dependencies]
```

## Limitations and trade-offs
- Dependency `build.rs` scripts run arbitrary build-time code; a compromised crate compromises your build machine.
- Large graphs compile slowly from cold; share `target/` caches carefully in CI.
- Integrated build/package/test workflow versus compile-time cost of large dependency graphs and proc-macro heavy crates.

## Security and trust
- Run `cargo audit` (RustSec) in CI and review new dependencies' build scripts and proc macros.
- Commit `Cargo.lock` for applications; use `--locked` in CI for reproducible resolution.

## Version notes
- Cargo releases ride the 6-week rustc train; no independent latest_stable is recorded (see unknowns).
- Use `cargo update` deliberately and review lockfile diffs before committing version bumps.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cargo is dual-licensed under MIT OR Apache-2.0; see rust-lang/cargo LICENSE-MIT and LICENSE-APACHE files. | github.com/rust-lang/cargo/blob/master/LICENSE-MIT | 2026-12-11 |
| `ev-002` | The official Cargo book describes Cargo as Rust's build system and package manager for dependencies, workspaces, and publishing. | doc.rust-lang.org/cargo/ | 2026-12-11 |

**Unknowns:** Cargo versions track the rustc release train (1.x) rather than an independent scheme; no separate latest_stable is recorded.
