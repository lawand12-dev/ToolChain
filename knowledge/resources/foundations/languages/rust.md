---
schema_version: 2.0.0
id: tech:rust
record_revision: 3
kind: language
name: Rust
aliases:
  - rust-lang
summary: Compiled systems programming language enforcing compile-time memory safety and thread safety via ownership and borrowing without a garbage collector.
primary_category: foundations
subcategory: languages
tags:
  - open-source
  - rust
  - memory-safe
  - systems-programming
  - webassembly
maintainer:
  name: Rust Foundation
  type: foundation
  url: https://foundation.rust-lang.org
external_ids:
  github_repo: rust-lang/rust
  wikidata_qid: Q575650
  context7_id: /rust-lang/rust
links:
  official_site: https://www.rust-lang.org
  documentation: https://doc.rust-lang.org
  repository: https://github.com/rust-lang/rust
  changelog: https://releases.rs
  security_advisories: https://rustsec.org
license:
  spdx: MIT OR Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Dual-licensed under MIT and Apache-2.0.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - wasm
  - cross-platform
languages:
  - Rust
software_status:
  state: active
  replaced_by: null
  note: 6-week release train with backward-compatible editions (2021, 2024).
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 1.100.1
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-09-10"
    - major: '1'
      status: current
      released_at: "2020-09-10"
fit:
  use_when:
    - statement: You need predictable low-latency native performance, small static binaries, and compile-time memory safety without GC pauses.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your team optimizes for rapid web CRUD prototyping where compile times and borrow-checker onboarding slow iteration.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Longer release build compile times and steeper initial learning curve around lifetimes and async traits.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:go
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Rust and Go are both compiled native languages used for systems and infrastructure software.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:tauri
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Tauri desktop applications are written in Rust for the native backend.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:zed
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The Zed editor is implemented in Rust.
    status: verified
    evidence_ids:
      - ev-002

security:
  execution_model: local_code
  osv_ecosystem: crates.io
  openssf_scorecard: 7.1
  permissions_required:
    - native_compiler_toolchain
  trust_notes: Safe Rust eliminates spatial/temporal memory bugs; audit any unsafe blocks and track RustSec advisories.
evidence:
  - id: ev-001
    claim: Rust compiler and standard library are dual-licensed MIT OR Apache-2.0.
    source_url: https://github.com/rust-lang/rust/blob/master/COPYRIGHT
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Official Rust docs confirm ownership-based memory safety, Cargo toolchain, and WebAssembly target support.
    source_url: https://doc.rust-lang.org/book/
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Official Rust site documents installing the Rust toolchain with rustup for the host platform.
    source_url: https://www.rust-lang.org/tools/install
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official Cargo documentation describes Cargo as Rust build system and package manager for dependencies and workspaces.
    source_url: https://doc.rust-lang.org/cargo/
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:rust: versions.tracked_majors (source: https://github.com/rust-lang/rust/releases).'
    source_url: https://github.com/rust-lang/rust/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Specific latest minor release number beyond the 1.x rolling release train is updated dynamically.
spec:
  paradigms:
    - systems
    - functional
    - imperative
    - concurrent
  typing_discipline: static, strong, inferred, algebraic data types
  memory_model: ownership and RAII borrowing without garbage collection
  execution_modes:
    - ahead_of_time_native
    - webassembly
  standard_body: Rust Project
  package_ecosystems:
    - crates.io
  interop_targets:
    - C ABI
    - WebAssembly
    - Python (PyO3)
    - Node.js (napi-rs)
  edition_or_spec: Rust 2024 Edition
---

# Rust

## Overview
Rust is a statically typed, ahead-of-time compiled systems language that enforces memory safety and data-race freedom at compile time through ownership and borrowing rules, without a runtime garbage collector.

## When to use
- High-throughput infrastructure services, CLIs, linters/bundlers, WebAssembly modules, and security-sensitive native libraries.

## When to avoid
- Early-stage business CRUD applications where team velocity in TypeScript or Python outweighs native binary efficiency.

## Installation and setup
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

## Configuration and usage
```rust
fn main() {
    println!("Hello from Rust");
}
```

## Limitations and trade-offs
- Cold release builds and heavy proc-macro dependency trees compile slower than Go or TypeScript.
- Async ecosystem fragmentation across runtimes requires choosing a primary runtime such as Tokio.

## Security and trust
- Safe Rust eliminates null-pointer dereferences and use-after-free vulnerabilities; audit `unsafe` blocks and monitor `https://rustsec.org`.

## Version notes
- Ships on a 6-week stable release train with opt-in backward-compatible Editions (`2021`, `2024`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT OR Apache-2.0 dual license | Rust COPYRIGHT | 2026-12-01 |
| `ev-002` | Ownership safety, Cargo, Wasm | The Rust Book | 2026-12-01 |
| `ev-003` | rustup installation instructions | rust-lang.org install | 2026-12-11 |
| `ev-004` | Cargo build and package manager | Cargo book | 2026-12-11 |

**Unknowns:** Exact latest `1.xx.x` minor version number rolls every 6 weeks.
