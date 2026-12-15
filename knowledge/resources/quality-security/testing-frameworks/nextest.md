---
schema_version: "2.0.0"
id: "tech:nextest"
record_revision: 2
kind: "developer_tool"
name: "cargo-nextest"
aliases: ["cargo nextest", "nextest"]
summary: "cargo-nextest is a next-generation Rust test runner that executes Cargo test binaries in parallel processes with faster reporting, retries, and filtering."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "rust", "testing", "unit-testing", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Nextest Contributors"
  type: "community"
  url: "https://nextest.rs"
external_ids:
  github_repo: "nextest-rs/nextest"
links:
  official_site: "https://nextest.rs"
  documentation: "https://nextest.rs/docs/getting-started/"
  repository: "https://github.com/nextest-rs/nextest"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/nextest-rs/nextest/security/advisories"
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT or Apache-2.0 open-source Rust test runner."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs each test in its own process; profiles and filters live in .config/nextest.toml."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.152"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A Rust workspace wants faster, parallel test execution and better failure/retries reporting than cargo test in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Rust projects, or builds that depend on cargo test quirks nextest intentionally does not reproduce."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Process-per-test speed and reporting, balanced against learning nextest filters/profiles and cases libtest output differs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cargo-nextest runs Rust tests compiled through Cargo."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cargo-test"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare nextest process-per-test execution and filtering with cargo test."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cargo-nextest runs as a Cargo subcommand that executes Cargo test binaries in parallel processes."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read_write"]
  trust_notes: "Nextest executes your compiled test binaries locally; treat untrusted repositories as untrusted code execution."
evidence:
  - id: "ev-001"
    claim: "cargo-nextest is released on GitHub under the MIT or Apache-2.0 license."
    source_url: "https://github.com/nextest-rs/nextest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official nextest documentation describes installing cargo-nextest and running tests with cargo nextest."
    source_url: "https://nextest.rs/docs/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 0.9.152 confirmed via GitHub releases/latest redirects to tag cargo-nextest-0.9.152 in official nextest-rs/nextest repo. (accessed 2026-12-12)."
    source_url: https://github.com/nextest-rs/nextest/releases/tag/cargo-nextest-0.9.152
    source_tier: tier1_official_primary
    version_scope: "0.9.152"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Latest stable version 0.9.152 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12)."
    source_url: https://crates.io/crates/cargo-nextest
    source_tier: tier1_official_primary
    version_scope: "0.9.152"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable cargo-nextest version was not pinned in this entry; check GitHub releases before pinning in CI."
  - "Filter expressions and profiles interact with your workspace layout; verify them against your repository before adopting."
spec:
  interface: "cli"
  install_methods: ["cargo_install", "cargo_binstall", "homebrew", "docker"]
  primary_workflows: ["test_execution", "parallel_test_running", "test_filtering", "retries"]
  config_files: [".config/nextest.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# cargo-nextest

## Overview
cargo-nextest is an alternative Rust test runner invoked as `cargo nextest`. It builds test binaries through Cargo, then runs each test in a separate process in parallel, with deterministic ordering options, retries, slow-test detection, and structured reporting.

## When to use
- Rust workspaces where `cargo test` is slow or flaky and CI needs machine-readable pass/fail signals.
- Teams wanting test filtering by expression, retries for known-flaky integration tests, and per-profile timeouts.

## When to avoid
- Projects that must mirror `cargo test` output byte-for-byte in bespoke log parsers.
- Non-Rust codebases; nextest understands Cargo test binaries only.

## Installation and setup
Install the `cargo-nextest` binary, for example via Cargo:

```bash
cargo install cargo-nextest --locked
cargo nextest --version
```

## Configuration and usage
Run the workspace test suite through nextest:

```
cargo nextest run
# Run only tests whose names match an expression:
cargo nextest run -E 'test(add)'
```

Use `cargo nextest list` to preview discovered tests before running them.

## Limitations and trade-offs
- Some tests rely on shared process state within a binary; process-per-test isolation can change their behaviour.
- Nextest does not replace `cargo test` for doc tests or benchmarking workflows; check coverage per target type.

## Security and trust
- Nextest runs your test binaries, so treat untrusted pull requests as untrusted code execution.
- Write profiles (`.config/nextest.toml`) as reviewed configuration, not generated files.

## Version notes
- cargo-nextest releases frequently alongside Rust editions; pin a version and re-check filters after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: "0.9.152"`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | cargo-nextest is released on GitHub under the MIT or Apache-2.0 license. | https://github.com/nextest-rs/nextest | 2026-12-11 |
| `ev-002` | Official nextest documentation describes installing cargo-nextest and running tests with cargo nextest. | https://nextest.rs/docs/getting-started/ | 2026-12-11 |

**Unknowns:** Exact latest stable cargo-nextest version was not pinned in this entry; check GitHub releases before pinning in CI. Filter expressions and profiles interact with your workspace layout; verify them against your repository before adopting.
