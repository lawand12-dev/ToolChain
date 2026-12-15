---
schema_version: "2.0.0"
id: "tech:cargo-test"
record_revision: 2
kind: "developer_tool"
name: "Cargo Test"
aliases: ["cargo test", "rust test"]
summary: "Cargo's built-in test runner that compiles unit/integration tests and doc tests, runs them in parallel by default, and reports failures with backtraces."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "rust", "testing", "unit-testing", "cli-first", "local-first", "memory-safe"]
maintainer:
  name: "Rust Project"
  type: "community"
  url: "https://www.rust-lang.org"
external_ids:
  github_repo: "rust-lang/cargo"
links:
  official_site: "https://www.rust-lang.org"
  documentation: "https://doc.rust-lang.org/book/ch11-01-running-tests.html"
  repository: https://github.com/rust-lang/cargo
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Part of Rust/Cargo, MIT or Apache-2.0 licensed."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with Cargo; also runs doc-tests compiled from code examples in documentation."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.100.0
  lts: null
  tracked_majors:
  - major: "1"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "A Rust crate or workspace needs unit tests, integration tests under tests/, and doc-tests run by one command."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need browser or UI end-to-end tests; Rust unit/integration tests do not drive a browser."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated with the build graph and parallel by default, but test binaries can be slow to compile for large dependency trees."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cargo test is the standard test command for Rust crates and workspaces."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cargo test is a Cargo subcommand run through the Cargo tool included with Rust."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:clippy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both cargo test and cargo clippy are Cargo subcommands commonly run on Rust projects in local and CI workflows."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Build scripts and tests execute locally during cargo test; sandbox untrusted crates in CI."
evidence:
  - id: "ev-001"
    claim: "Cargo, part of the Rust project, is licensed under MIT or Apache-2.0."
    source_url: "https://github.com/rust-lang/cargo/blob/master/LICENSE-APACHE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Rust Book explains writing tests with #[test] and running them with cargo test."
    source_url: "https://doc.rust-lang.org/book/ch11-01-running-tests.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official rust-lang/cargo repository contains the Cargo package manager source that provides the cargo test command."
    source_url: "https://github.com/rust-lang/cargo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Rust blog announcement for Rust 1.100.0 documents the release shipping Cargo 1.100.0."
    source_url: "https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/"
    source_tier: "tier1_official_primary"
    version_scope: "1.100.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Rust/Cargo version was not pinned in this entry; check rustup release channels before pinning."
  - "Nextest and other external runners evolve separately from cargo test and were not evaluated here."
spec:
  interface: "cli"
  install_methods: ["ships with Rust via rustup"]
  primary_workflows: ["unit_testing", "integration_testing", "doc_testing", "benchmarking"]
  config_files: ["Cargo.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Cargo Test

## Overview
Cargo Test is the built-in test runner for Rust: it compiles `#[test]` functions, integration tests in `tests/`, and documentation examples, then runs them (in parallel by default) with concise failure output.

## When to use
- Rust libraries, CLIs, and workspaces that want unit, integration, and doc tests from a single standard command.
- CI gates that run `cargo test` alongside clippy and fmt checks.

## When to avoid
- Web UI end-to-end testing, which needs a browser driver outside the Rust test harness.
- Cases needing specialised runners (nextest, criterion benchmarks) without evaluating them separately.

## Installation and setup
Cargo Test ships with Rust via rustup; there is no separate package to install:

```bash
cargo --version
rustc --version
```

## Configuration and usage
Add an inline test module, then run the suite:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds_numbers() {
        assert_eq!(add(2, 3), 5);
    }
}
```

```bash
cargo test
```

## Limitations and trade-offs
- First builds compile the full dependency graph, so cold CI runs are slower than interpreted-language suites.
- Tests run in threads by default; shared global state needs explicit synchronisation.

## Security and trust
- Build scripts (`build.rs`) and tests run local code; only run cargo test on trusted sources or in sandboxes.
- Pin dependencies with Cargo.lock in applications and audit new crates.

## Version notes
- Cargo Test versions track Rust releases; not pinned here, so follow the Rust release channels.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cargo, part of the Rust project, is licensed under MIT or Apache-2.0. | https://github.com/rust-lang/cargo/blob/master/LICENSE-APACHE | 2026-12-11 |
| `ev-002` | The Rust Book explains writing tests with #[test] and running them with cargo test. | https://doc.rust-lang.org/book/ch11-01-running-tests.html | 2026-12-11 |

**Unknowns:** Exact latest stable Rust/Cargo version was not pinned in this entry; check rustup release channels before pinning. Nextest and other external runners evolve separately from cargo test and were not evaluated here.
