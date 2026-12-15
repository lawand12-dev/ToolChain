---
schema_version: "2.0.0"
id: tech:honggfuzz
record_revision: 2
kind: developer_tool
name: Honggfuzz
aliases: []
summary: "Security-oriented feedback-driven fuzzer that mutates targets using software and hardware coverage feedback across Linux, macOS, Android, and BSD systems."
primary_category: quality-security
subcategory: fuzzing
tags: [open-source, security, testing, cli-first, systems-programming]
maintainer:
  name: Honggfuzz project
  type: community
  url: https://honggfuzz.dev
external_ids:
  github_repo: google/honggfuzz
links:
  official_site: https://honggfuzz.dev
  documentation: https://github.com/google/honggfuzz/blob/master/docs/USAGE.md
  repository: https://github.com/google/honggfuzz
  changelog: https://github.com/google/honggfuzz/blob/master/CHANGELOG
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache-2.0 open-source fuzzer built from source; no hosted service pricing applies."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: [linux, macos, android, windows]
languages: [C, C++]
software_status:
  state: active
  replaced_by: null
  note: "Build from source with make per the README, producing the honggfuzz binary and hfuzz_cc compiler wrappers; the README states this is not an official Google product."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: '2.6'
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-08-14'
    - major: '1'
      status: unknown
      released_at: '2017-05-23'
    - major: '2'
      status: current
      released_at: '2019-12-07'
fit:
  use_when:
  - statement: A security team needs feedback-driven fuzzing of existing binaries or APIs with software/hardware coverage and persistent mode.
    evidence_ids: ["ev-002"]
  - statement: You target Linux, macOS, Android, or BSD programs and can build Honggfuzz and your targets from source.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You want a Cargo-native Rust workflow; cargo-fuzz wraps libFuzzer for Rust crates instead.
    evidence_ids: ["ev-002"]
  - statement: You need a prebuilt package-manager install on every platform; the README documents building from source with make.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Multi-process, multi-threaded feedback fuzzing with deep ptrace monitoring, at the cost of a source build and platform-specific coverage mechanisms.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:cargo-fuzz
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Compare Honggfuzz's standalone source-built fuzzer for C/C++ and binaries with cargo-fuzz's Cargo/libFuzzer workflow for Rust crates.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:aflplusplus
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are coverage-guided fuzzers for native targets; Honggfuzz emphasises multi-process feedback with hardware coverage and persistent mode.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:clang"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Building Honggfuzz on Linux requires clang (listed dependency; hfuzz_cc wrappers are clang-based)."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [filesystem_read_write, process_execution, platform_instrumentation]
  trust_notes: "Honggfuzz runs targets under ptrace-style monitoring and finds crashes by design: fuzz only code you own in a sandbox or CI and triage crashes before disclosure."
evidence:
- id: ev-001
  claim: google/honggfuzz COPYING file is the Apache License version 2.0.
  source_url: https://raw.githubusercontent.com/google/honggfuzz/master/COPYING
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Honggfuzz README describes a security-oriented, feedback-driven, evolutionary fuzzer built with make, using hfuzz_cc wrappers and ./honggfuzz -i input_dir/ -- ./target runs.
  source_url: https://github.com/google/honggfuzz/blob/master/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official Honggfuzz site at honggfuzz.dev presents the Honggfuzz fuzzer project.
  source_url: https://honggfuzz.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "Official google/honggfuzz releases page publishes the tagged Honggfuzz releases listed on GitHub."
  source_url: "https://github.com/google/honggfuzz/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Honggfuzz README lists clang among Linux dependencies and compilation wrappers hfuzz_cc/hfuzz-clang for building targets."
  source_url: "https://github.com/google/honggfuzz/blob/master/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable Honggfuzz version was not pinned; the latest GitHub release tag seen was oss-fuzz, not a version number, so latest_stable is null.
- Windows support is via Cygwin per the README; native Windows build steps were not pinned here.
spec:
  interface: cli
  install_methods: ["build_from_source: clone the repository and run make (creates hfuzz_cc/ compiler wrappers)"]
  primary_workflows: ["coverage_guided_fuzzing", "persistent_fuzzing", "crash_reproduction"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Honggfuzz

## Overview
Honggfuzz is a security-oriented, feedback-driven evolutionary fuzzer. It is multi-process and multi-threaded, uses software and hardware (Intel BTS/PT) code coverage to evolve inputs, supports persistent in-process fuzzing, and monitors targets with low-level APIs such as ptrace. It runs on Linux, macOS, Android, NetBSD, FreeBSD, and Windows via Cygwin, and targets are typically built with the bundled `hfuzz_cc` compiler wrappers.

## When to use
- A security team needs feedback-driven fuzzing of existing binaries or APIs with software/hardware coverage and persistent mode.
- You target Linux, macOS, Android, or BSD programs and can build Honggfuzz and your targets from source.

## When to avoid
- You want a Cargo-native Rust workflow; cargo-fuzz wraps libFuzzer for Rust crates instead.
- You need a prebuilt package-manager install on every platform; the README documents building from source with make.

## Installation and setup
Install the documented dependencies (for example `binutils-dev libunwind-dev libblocksruntime-dev clang` on Debian/Ubuntu), then build from source:

```bash
git clone https://github.com/google/honggfuzz
cd honggfuzz && make
```

## Configuration and usage
Build a target with the compiler wrappers, then fuzz a corpus directory:

```bash
./hfuzz_cc/hfuzz-clang -o my_target my_target.c
./honggfuzz -i input_dir/ -- ./my_target ___FILE___
# faster persistent mode: ./honggfuzz -P -i input_dir/ -- ./my_target
```

## Limitations and trade-offs
- Multi-process, multi-threaded feedback fuzzing with deep ptrace monitoring, at the cost of a source build and platform-specific coverage mechanisms.
- Hardware coverage depends on CPU/platform support; software coverage and corpus quality determine how deep runs explore.

## Security and trust
- Honggfuzz runs targets under ptrace-style monitoring and finds crashes by design: fuzz only code you own in a sandbox or CI.
- Triage and minimise crashes before filing or disclosing them; keep corpora and outputs on controlled machines.

## Version notes
Recorded with `latest_stable: null`: the latest GitHub release tag seen was `oss-fuzz`, not a semantic version, so no version is pinned here. Check the repository CHANGELOG and releases before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | google/honggfuzz COPYING file is the Apache License version 2.0. | https://raw.githubusercontent.com/google/honggfuzz/master/COPYING | 2026-12-12 |
| `ev-002` | Honggfuzz README describes a security-oriented, feedback-driven, evolutionary fuzzer built with make, using hfuzz_cc wrappers and ./honggfuzz -i input_dir/ -- ./target runs. | https://github.com/google/honggfuzz/blob/master/README.md | 2026-12-12 |
| `ev-003` | Official Honggfuzz site at honggfuzz.dev presents the Honggfuzz fuzzer project. | https://honggfuzz.dev | 2026-12-12 |

**Unknowns:** Exact latest stable Honggfuzz version was not pinned; the latest GitHub release tag seen was oss-fuzz, not a version number, so latest_stable is null. Windows support is via Cygwin per the README; native Windows build steps were not pinned here.
