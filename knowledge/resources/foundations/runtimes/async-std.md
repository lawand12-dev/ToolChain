---
schema_version: "2.0.0"
id: "tech:async-std"
record_revision: 2
kind: "runtime_toolchain"
name: "async-std"
aliases: []
summary: "Std-mirroring Rust async runtime and networking library providing async filesystem, networking, and task APIs closely matching the standard library."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "rust", "runtime", "cross-platform", "memory-safe"]
maintainer: {"name": "async-std Contributors", "type": "community", "url": "https://github.com/async-std/async-std"}
external_ids: {"github_repo": "async-std/async-std"}
links:
  official_site: null
  documentation: "https://docs.rs/async-std/latest/async_std/"
  repository: "https://github.com/async-std/async-std"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT OR Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual-licensed under MIT or Apache-2.0 per the async-std/async-std LICENSE-MIT and LICENSE-APACHE files.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Maintenance mode: upstream discontinuation was reported in 2025; prefer smol or Tokio for new projects."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.13.2", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2019-09-12"}, {major: "1", status: "current", released_at: "2019-11-11"}]}
fit:
  use_when:
    - statement: "You maintain existing async-std services and want std-like async filesystem, networking, and task APIs with minimal code churn."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a new Rust service; async-std is in maintenance mode and its maintainers point users toward smol or Tokio."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Familiar std-mirroring APIs versus unmaintained upstream risk and divergence from the Tokio-centred ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "async-std mirrors the Rust standard library with async counterparts for networking, filesystem, and tasks.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:tide", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tide is a minimal web framework built on async-std for routing and middleware.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:smol"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "async-std README states the project has been discontinued and directs users to smol instead."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": ["network_outbound", "filesystem_read_write"], "trust_notes": "With upstream maintenance mode, audit async-std dependencies yourself, pin versions in Cargo.lock, and plan migration before unpatched flaws accumulate."}
evidence:
  - {"id": "ev-001", "claim": "The async-std/async-std repository distributes async-std under the MIT License or Apache License 2.0 as shown in its LICENSE-MIT file.", "source_url": "https://github.com/async-std/async-std/blob/main/LICENSE-MIT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official async-std documentation describes async-std as an asynchronous version of the Rust standard library with async networking, filesystem, and task APIs.", "source_url": "https://docs.rs/async-std/latest/async_std/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.13.2 confirmed via crates.io async-std crate: max_stable_version 1.13.2 (GitHub releases top out at v1.13.1, so crates.io is the newest published stable). (accessed 2026-12-12).", "source_url": "https://crates.io/crates/async-std", "source_tier": "tier1_official_primary", "version_scope": "1.13.2", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official async-std/async-std releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/async-std/async-std/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official async-std README states async-std has been discontinued and directs users to use smol instead."
    source_url: "https://raw.githubusercontent.com/async-std/async-std/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Upstream maintenance state beyond reported 2025 discontinuation was not verified against the GitHub archive flag; this record uses maintenance state."
  - "The exact latest stable async-std minor was not recorded; existing deployments should pin the current crate versions and plan migration."
spec:
  role: "runtime"
  target_languages: ["Rust"]
  install_methods: ["cargo_add"]
  supported_specs: ["Rust async/await", "async-std networking and filesystem APIs"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# async-std

## Overview
async-std is an async version of the Rust standard library: it mirrors `std::fs`, `std::net`, and task APIs with async counterparts, so code reads much like synchronous Rust. It powered frameworks such as Tide, but upstream development has wound down — discontinuation was reported in 2025 and its maintainers point users to smol (same team's smaller runtime blocks) or Tokio. Existing services can keep running; new work should not start here.

## When to use
- You maintain existing async-std services and want std-like async filesystem, networking, and task APIs with minimal code churn.
- Legacy Tide applications that already run acceptably on async-std and have a migration plan.

## When to avoid
- You start a new Rust service; async-std is in maintenance mode and its maintainers point users toward smol or Tokio.
- Workloads needing active security fixes or Tokio-ecosystem crates.

## Installation and setup
For existing projects only, add async-std via Cargo:
```bash
cargo add async-std
```

## Configuration and usage
Entry point with `#[async_std::main]`:
```rust
#[async_std::main]
async fn main() {
    println!("Hello from async-std");
}
```
Run it with `cargo run`.

## Limitations and trade-offs
- Maintenance mode: bug and security fixes may not arrive; you carry patch risk yourself.
- Ecosystem gravity has moved to Tokio; many crates assume a Tokio runtime.
- Familiar std-mirroring APIs versus unmaintained upstream risk and divergence from the Tokio-centred ecosystem.

## Security and trust
- Pin async-std and transitive crates in `Cargo.lock` and audit RustSec advisories yourself.
- Schedule migration to smol or Tokio before unpatched vulnerabilities accumulate in production services.

## Version notes
- async-std follows semver; the exact latest stable minor was not recorded (see unknowns).
- Treat any new adoption as legacy support: freeze versions and document the exit path.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | async-std dual-licensed MIT OR Apache-2.0 | async-std LICENSE-MIT | 2026-12-11 |
| `ev-002` | Async version of the Rust standard library | docs.rs/async-std | 2026-12-11 |

**Unknowns:** Upstream maintenance state beyond reported 2025 discontinuation was not verified against the GitHub archive flag; this record uses maintenance state. The exact latest stable async-std minor was not recorded; existing deployments should pin the current crate versions and plan migration.
