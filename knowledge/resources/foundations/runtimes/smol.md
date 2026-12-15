---
schema_version: "2.0.0"
id: "tech:smol"
record_revision: 2
kind: "runtime_toolchain"
name: "smol"
aliases: ["smol runtime"]
summary: "Small composable Rust async runtime built from async-io, async-task, and async-executor blocks, usable standalone or inside larger executors."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "rust", "runtime", "cross-platform", "embedded"]
maintainer: {"name": "smol Contributors", "type": "community", "url": "https://github.com/smol-rs/smol"}
external_ids: {"github_repo": "smol-rs/smol"}
links:
  official_site: null
  documentation: "https://docs.rs/smol/latest/smol/"
  repository: "https://github.com/smol-rs/smol"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT OR Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual-licensed under MIT or Apache-2.0 per the smol-rs/smol LICENSE-MIT and LICENSE-APACHE files.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Minimal building-block runtime from the smol-rs collective; complement to async-io and async-executor crates."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2.0.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2022-11-29"},{"major":"2","status":"current","released_at":"2023-12-31"}]}
fit:
  use_when:
    - statement: "You want a small Rust async runtime assembled from composable blocks, or only an executor wrapper around async-io."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your dependencies require a Tokio runtime context; smol does not provide Tokio compatibility shims by itself."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny, flexible runtime surface versus a smaller ecosystem than Tokio-first crates and no batteries-included scheduler."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "smol is an async runtime library for Rust programs using async-io and async-task building blocks.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:tokio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tokio-based libraries can be used with smol through the async-compat adapter."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Add smol as a Cargo crate dependency from crates.io in Rust projects."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": ["network_outbound", "filesystem_read_write"], "trust_notes": "smol tasks run in-process; validate untrusted network input in handlers and keep smol, async-io, and async-task patched via Cargo.lock."}
evidence:
  - {"id": "ev-001", "claim": "The smol-rs/smol repository distributes smol under the MIT License or Apache License 2.0 as shown in its LICENSE-MIT and LICENSE-APACHE files.", "source_url": "https://github.com/smol-rs/smol/blob/master/LICENSE-MIT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official smol documentation describes smol as a small fast async runtime composed of smaller async-io, async-task, and async-executor crates.", "source_url": "https://docs.rs/smol/latest/smol/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.0.2 confirmed via GitHub releases/latest redirects to tag v2.0.2 in official smol-rs/smol repo (crates.io max_stable_version agrees). (accessed 2026-12-12).", "source_url": "https://github.com/smol-rs/smol/releases/tag/v2.0.2", "source_tier": "tier1_official_primary", "version_scope": "2.0.2", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official smol-rs/smol releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/smol-rs/smol/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official smol-rs/smol releases page lists versioned releases with publication dates."
    source_url: "https://github.com/smol-rs/smol/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official smol README states: To use tokio-based libraries with smol, apply the async-compat adapter to futures and I/O types."
    source_url: "https://raw.githubusercontent.com/smol-rs/smol/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official smol README displays a Cargo badge linking to crates.io/crates/smol, showing smol is distributed as a Cargo crate through crates.io."
    source_url: "https://raw.githubusercontent.com/smol-rs/smol/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable smol minor was not recorded; pin smol together with async-io and async-executor versions in Cargo.lock."
spec:
  role: "runtime"
  target_languages: ["Rust"]
  install_methods: ["cargo_add"]
  supported_specs: ["Rust async/await", "async-io reactor"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# smol

## Overview
smol is a small, fast Rust async runtime that intentionally does very little: it wires together `async-io` (reactor), `async-task` (task allocation), and `async-executor` (scheduler) into a minimal `block_on` and global executor. Because the pieces are separate crates, you can use smol's executor alone, drive async-io from your own executor, or embed the blocks in a larger system. It is dual-licensed MIT or Apache-2.0.

## When to use
- You want a small Rust async runtime assembled from composable blocks, or only an executor wrapper around async-io.
- Embedding a lean executor in tools and libraries that should not impose Tokio.

## When to avoid
- Your dependencies require a Tokio runtime context; smol does not provide Tokio compatibility shims by itself.
- Workloads needing Tokio-specific ecosystem crates, tracing integrations, or a bundled multi-threaded scheduler policy.

## Installation and setup
Add smol to a Cargo project:
```bash
cargo add smol
```

## Configuration and usage
Run async code with `smol::block_on`:
```rust
fn main() {
    smol::block_on(async {
        println!("Hello from smol");
    });
}
```
Run it with `cargo run`.

## Limitations and trade-offs
- No Tokio compatibility layer: Tokio-only crates will not run unchanged on smol.
- You assemble timers, signals, and executors yourself from sibling crates.
- Tiny, flexible runtime surface versus a smaller ecosystem than Tokio-first crates and no batteries-included scheduler.

## Security and trust
- Tasks run with full in-process privileges; validate input before acting on network or file data.
- Pin `smol`, `async-io`, `async-task`, and `async-executor` together; reactor changes affect behaviour.

## Version notes
- smol follows semver; the exact latest stable minor was not recorded (see unknowns).
- Pin the whole smol-rs block set, since async-io and async-executor version independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | smol dual-licensed MIT OR Apache-2.0 | smol-rs/smol LICENSE-MIT | 2026-12-11 |
| `ev-002` | Small fast runtime from async-io/async-task blocks | docs.rs/smol | 2026-12-11 |

**Unknowns:** The exact latest stable smol minor was not recorded; pin smol together with async-io and async-executor versions in Cargo.lock.
