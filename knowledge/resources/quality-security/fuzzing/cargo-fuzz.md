---
schema_version: "2.0.0"
id: tech:cargo-fuzz
record_revision: 2
kind: developer_tool
name: cargo-fuzz
aliases: [cargo_fuzz]
summary: "Cargo subcommand that scaffolds, runs, and minimises libFuzzer-based fuzz targets for Rust crates on Unix-like x86-64 and Aarch64 targets."
primary_category: quality-security
subcategory: fuzzing
tags: [open-source, rust, security, testing, cli-first, ci-cd]
maintainer:
  name: rust-fuzz
  type: community
  url: https://github.com/rust-fuzz
external_ids:
  github_repo: rust-fuzz/cargo-fuzz
  crates_crate: cargo-fuzz
links:
  official_site: https://rust-fuzz.github.io/book/cargo-fuzz.html
  documentation: https://rust-fuzz.github.io/book/
  repository: https://github.com/rust-fuzz/cargo-fuzz
  changelog: https://github.com/rust-fuzz/cargo-fuzz/blob/main/CHANGELOG.md
  pricing: null
  security_advisories: null
license:
  spdx: "MIT OR Apache-2.0"
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: open_source_free
  summary: "Dual-licensed MIT OR Apache-2.0 open-source Cargo plugin."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: [linux, macos]
languages: [Rust]
software_status:
  state: active
  replaced_by: null
  note: "Installed with cargo install cargo-fuzz; README requires a nightly compiler, LLVM sanitizer support, and a C++11 compiler."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.13.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2017-02-21"
fit:
  use_when:
  - statement: A Rust crate needs libFuzzer coverage-guided fuzzing with cargo fuzz init/add/run workflows and corpus minimisation.
    evidence_ids: ["ev-002"]
  - statement: You run on Unix-like x86-64 or Aarch64 with a nightly compiler and want fuzz targets as a Cargo subcommand.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You build on Windows or a stable-only toolchain; the README limits cargo-fuzz to Unix-like x86-64/Aarch64 with nightly flags.
    evidence_ids: ["ev-002"]
  - statement: Your targets are C/C++ binaries rather than Rust crates; use a native C/C++ fuzzing engine instead.
    evidence_ids: ["ev-003"]
  tradeoffs:
  - statement: First-class Cargo scaffolding, running, and minimisation around libFuzzer, at the cost of nightly-compiler and platform constraints.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:libfuzzer
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: cargo-fuzz builds and runs fuzz targets with libFuzzer as the coverage-guided in-process engine.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:cargo"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "cargo-fuzz runs as a Cargo subcommand through cargo fuzz."
  status: "verified"
  evidence_ids: ["ev-002"]
- target_id: "tech:rust"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "cargo-fuzz builds and fuzzes Rust crates with the Rust toolchain."
  status: "verified"
  evidence_ids: ["ev-003"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [filesystem_read_write, local_code_execution]
  trust_notes: "Fuzz only your own Rust code on test builds: crashes are the expected output, so run in a sandbox or CI and triage findings before disclosure."
evidence:
- id: ev-001
  claim: rust-fuzz/cargo-fuzz LICENSE-APACHE file is the Apache License version 2.0 matching the project's dual licensing.
  source_url: https://raw.githubusercontent.com/rust-fuzz/cargo-fuzz/main/LICENSE-APACHE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: cargo-fuzz README describes a cargo subcommand for fuzzing with libFuzzer, installed via cargo install cargo-fuzz, distributed under both MIT and Apache-2.0.
  source_url: https://github.com/rust-fuzz/cargo-fuzz/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: The Rust Fuzz Book page "Fuzzing with cargo-fuzz" guides fuzzing Rust software with this Cargo subcommand.
  source_url: https://rust-fuzz.github.io/book/cargo-fuzz.html
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "Official rust-fuzz/cargo-fuzz release 0.13.2 publishes cargo-fuzz version 0.13.2."
  source_url: "https://github.com/rust-fuzz/cargo-fuzz/releases/tag/0.13.2"
  source_tier: "tier1_official_primary"
  version_scope: "0.13.2"
  observed_at: "2026-12-15"
unknowns:
- Exact nightly compiler and LLVM versions that pair with a given cargo-fuzz release were not pinned here; check the Rust Fuzz Book before CI rollout.
spec:
  interface: cli
  install_methods: ["cargo install cargo-fuzz"]
  primary_workflows: ["fuzz_target_scaffolding", "coverage_guided_fuzzing", "crash_minimisation", "corpus_minimisation", "coverage_reporting"]
  config_files: []
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# cargo-fuzz

## Overview
cargo-fuzz is a Cargo subcommand for fuzzing Rust code with libFuzzer. It scaffolds a `fuzz/` workspace in your crate, adds fuzz targets, runs them with coverage-guided mutation, and provides minimisation (`tmin`, `cmin`), formatting, and coverage commands. It works only on Unix-like x86-64 and Aarch64 systems with a nightly compiler and a C++ compiler.

## When to use
- A Rust crate needs libFuzzer coverage-guided fuzzing with cargo fuzz init/add/run workflows and corpus minimisation.
- You run on Unix-like x86-64 or Aarch64 with a nightly compiler and want fuzz targets as a Cargo subcommand.

## When to avoid
- You build on Windows or a stable-only toolchain; the README limits cargo-fuzz to Unix-like x86-64/Aarch64 with nightly flags.
- Your targets are C/C++ binaries rather than Rust crates; use a native C/C++ fuzzing engine instead.

## Installation and setup
Install the Cargo plugin, then initialise fuzzing in your crate:

```bash
cargo install cargo-fuzz
cargo fuzz init
```

## Configuration and usage
Add a target and run it against bugs:

```bash
cargo fuzz add my_target
cargo fuzz run my_target
cargo fuzz tmin my_target fuzz/corpus/my_target/crash-input
```

## Limitations and trade-offs
- First-class Cargo scaffolding, running, and minimisation around libFuzzer, at the cost of nightly-compiler and platform constraints.
- Corpus and dictionary quality drive depth; shallow seeds find only shallow crashes.

## Security and trust
- Fuzz only your own Rust code on test builds: crashes are the expected output, so run in a sandbox or CI.
- Triage and minimise crashes before filing or disclosing them.

## Version notes
- Latest stable recorded as `0.13.2` from the GitHub releases page on 2026-12-12; pair it with a compatible nightly compiler per the Rust Fuzz Book.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | rust-fuzz/cargo-fuzz LICENSE-APACHE file is the Apache License version 2.0 matching the project's dual licensing. | https://raw.githubusercontent.com/rust-fuzz/cargo-fuzz/main/LICENSE-APACHE | 2026-12-12 |
| `ev-002` | cargo-fuzz README describes a cargo subcommand for fuzzing with libFuzzer, installed via cargo install cargo-fuzz, distributed under both MIT and Apache-2.0. | https://github.com/rust-fuzz/cargo-fuzz/blob/main/README.md | 2026-12-12 |
| `ev-003` | The Rust Fuzz Book page "Fuzzing with cargo-fuzz" guides fuzzing Rust software with this Cargo subcommand. | https://rust-fuzz.github.io/book/cargo-fuzz.html | 2026-12-12 |
| `ev-004` | GitHub latest release confirms rust-fuzz/cargo-fuzz latest stable version 0.13.2 (accessed 2026-12-12). | https://github.com/rust-fuzz/cargo-fuzz/releases/tag/0.13.2 | 2026-12-12 |

**Unknowns:** Exact nightly compiler and LLVM versions that pair with a given cargo-fuzz release were not pinned here; check the Rust Fuzz Book before CI rollout.
