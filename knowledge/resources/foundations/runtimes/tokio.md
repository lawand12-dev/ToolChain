---
schema_version: "2.0.0"
id: "tech:tokio"
record_revision: 2
kind: "runtime_toolchain"
name: "Tokio"
aliases: []
summary: "Async Rust runtime providing a multi-threaded task scheduler, non-blocking IO, timers, and synchronisation primitives for network services."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "rust", "runtime", "performance", "systems-programming", "cross-platform"]
maintainer: {"name": "Tokio Contributors", "type": "community", "url": "https://tokio.rs"}
external_ids: {"github_repo": "tokio-rs/tokio"}
links:
  official_site: "https://tokio.rs"
  documentation: "https://tokio.rs/tokio/tutorial"
  repository: "https://github.com/tokio-rs/tokio"
  changelog: "https://github.com/tokio-rs/tokio/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Rust runtime per the tokio-rs/tokio LICENSE.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Dominant Rust async runtime; most async Rust networking crates target Tokio first."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.54.2", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build async Rust network services, clients, or servers and want the ecosystem-default runtime with scheduler, IO driver, and timers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a minimal embeddable executor only; Tokio's full runtime and feature flags are heavier than smol-style building blocks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Ecosystem compatibility and production maturity versus runtime size, feature-flag complexity, and blocking-task pitfalls."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tokio is a runtime library for Rust async/await programs, selected via Cargo features.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:axum", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Axum is built on Tokio and Tower for async HTTP services.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:cargo", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "The Tokio tutorial creates the project with cargo new and adds tokio as a Cargo dependency.", status: "verified", evidence_ids: ["ev-004"]}
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": ["network_outbound", "filesystem_read_write"], "trust_notes": "Tokio tasks run in-process with full process privileges; bound blocking work with spawn_blocking and keep tokio and its IO crates patched via Cargo.lock."}
evidence:
  - {"id": "ev-001", "claim": "The tokio-rs/tokio repository LICENSE states Tokio is distributed under the MIT License.", "source_url": "https://github.com/tokio-rs/tokio/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Tokio documentation describes Tokio as an async runtime with a multi-threaded scheduler, asynchronous IO, timers, and synchronisation primitives.", "source_url": "https://tokio.rs/tokio/tutorial", "source_tier": "tier1_official_primary", "version_scope": "1.x", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.54.2 confirmed via crates.io tokio crate page: Install section tokio = \"1.54.2\"; supported-Rust table lists 1.54 to now. (accessed 2026-12-12).", "source_url": "https://crates.io/crates/tokio", "source_tier": "tier1_official_primary", "version_scope": "1.54.2", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official Tokio Hello Tokio tutorial starts by generating a new crate with cargo new and adding tokio as a Cargo dependency.", source_url: "https://tokio.rs/tokio/tutorial/hello-tokio", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The exact latest stable Tokio 1.x minor was not recorded; pin the tokio crate version and features in Cargo.lock before production."
spec:
  role: "runtime"
  target_languages: ["Rust"]
  install_methods: ["cargo_add"]
  supported_specs: ["Rust async/await", "mio non-blocking IO"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Tokio

## Overview
Tokio is a runtime for writing reliable network applications with Rust's async/await. It provides a multi-threaded task scheduler, non-blocking IO drivers, timers, and synchronisation primitives, and it is the runtime most async Rust crates and frameworks (Axum, Tonic, Diesel async) target first. Programs opt into feature flags such as `full` for scheduler, process, sync, and time modules.

## When to use
- You build async Rust network services, clients, or servers and want the ecosystem-default runtime with scheduler, IO driver, and timers.
- Any new Rust service whose dependencies expect a Tokio runtime context.

## When to avoid
- You need a minimal embeddable executor only; Tokio's full runtime and feature flags are heavier than smol-style building blocks.
- CPU-bound pipelines that belong on dedicated threads rather than async worker threads.

## Installation and setup
Add Tokio to a Cargo project:
```bash
cargo add tokio --features full
```

## Configuration and usage
A minimal Tokio server task:
```rust
#[tokio::main]
async fn main() {
    println!("Hello from Tokio");
}
```
Run it with `cargo run`.

## Limitations and trade-offs
- Blocking calls on worker threads stall the scheduler; offload them with `spawn_blocking`.
- Feature selection matters: `full` is convenient but pulls every subsystem into the build.
- Ecosystem compatibility and production maturity versus runtime size, feature-flag complexity, and blocking-task pitfalls.

## Security and trust
- Tasks execute with full process privileges; validate network input before acting on it.
- Keep `tokio`, `mio`, and dependent IO crates patched; pin versions in `Cargo.lock`.

## Version notes
- Tokio follows semver on the 1.x line; the exact latest stable minor was not recorded (see unknowns).
- Major-version-era APIs (runtime builders, IO traits) are stable enough to pin by Cargo.lock.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Tokio distributed under MIT License | tokio-rs/tokio LICENSE | 2026-12-11 |
| `ev-002` | Async runtime: scheduler, IO, timers, sync primitives | tokio.rs tutorial | 2026-12-11 |

**Unknowns:** The exact latest stable Tokio 1.x minor was not recorded; pin the tokio crate version and features in Cargo.lock before production.
