---
schema_version: "2.0.0"
id: "tech:glommio"
record_revision: 2
kind: "runtime_toolchain"
name: "Glommio"
aliases: []
summary: "Thread-per-core Rust async runtime using io_uring for low-latency networking and storage, built for high-throughput Linux services by DataDog."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "rust", "runtime", "performance", "systems-programming", "cross-platform"]
maintainer: {"name": "DataDog", "type": "company", "url": "https://www.datadoghq.com"}
external_ids: {"github_repo": "DataDog/glommio"}
links:
  official_site: null
  documentation: "https://docs.rs/glommio/latest/glommio/"
  repository: "https://github.com/DataDog/glommio"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Rust runtime per the DataDog/glommio LICENSE file.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Thread-per-core design on io_uring; Linux-only benefit must be measured against Tokio before adoption."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.7.0", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2021-07-15"}]}
fit:
  use_when:
    - statement: "You run latency-sensitive Linux services where io_uring and thread-per-core execution measurably beat a shared-thread runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You deploy on macOS or Windows or need portable semantics; glommio's io_uring advantage is Linux-specific."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Low-latency io_uring throughput versus Linux-only scope, thread-per-core resource model, and smaller ecosystem than Tokio."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Glommio is an async runtime library for Rust programs built on io_uring.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:tokio"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Rust async runtimes; Glommio is thread-per-core on io_uring (Linux) while Tokio uses thread pools."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Glommio thread-per-core apps run on Kubernetes when pods are matched to physical cores and not oversubscribed."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": ["network_outbound", "filesystem_read_write"], "trust_notes": "io_uring submissions run with process privileges; validate untrusted input, keep glommio patched, and confirm kernel and io_uring availability on target hosts."}
evidence:
  - {"id": "ev-001", "claim": "The DataDog/glommio repository LICENSE states Glommio is distributed under the MIT License.", "source_url": "https://github.com/DataDog/glommio/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Glommio documentation describes a thread-per-core Rust async runtime built on io_uring for networking and storage.", "source_url": "https://docs.rs/glommio/latest/glommio/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official DataDog/glommio release v0.7.0 publishes version 0.7.0."
    source_url: "https://github.com/DataDog/glommio/releases/tag/v0.7.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.7.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official DataDog/glommio releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/DataDog/glommio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "DataDog's Glommio announcement contrasts Glommio per-thread io_uring rings with Tokio thread pools for file I/O."
    source_url: "https://www.datadoghq.com/blog/engineering/introducing-glommio/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "DataDog's Glommio announcement states thread-per-core applications will run on any Kubernetes infrastructure when matched to physical cores."
    source_url: "https://www.datadoghq.com/blog/engineering/introducing-glommio/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable glommio minor and release cadence were not recorded; benchmark on target kernels before adopting for production services."
spec:
  role: "runtime"
  target_languages: ["Rust"]
  install_methods: ["cargo_add"]
  supported_specs: ["io_uring", "Rust async/await"]
  native_targets: ["linux-x64", "linux-arm64"]
---

# Glommio

## Overview
Glommio is DataDog's thread-per-core async runtime for Rust, built on Linux `io_uring` for low-latency networking and storage. Instead of a shared thread pool, each core runs its own executor and reactor, avoiding lock contention and making data locality explicit — the model used by high-throughput systems such as ScyllaDB-style executors adapted to Rust async. It is MIT-licensed.

## When to use
- You run latency-sensitive Linux services where io_uring and thread-per-core execution measurably beat a shared-thread runtime.
- Storage and networking hot paths designed around per-core queues.

## When to avoid
- You deploy on macOS or Windows or need portable semantics; glommio's io_uring advantage is Linux-specific.
- General services whose dependencies expect a Tokio runtime context.

## Installation and setup
Add Glommio to a Cargo project (Linux target):
```bash
cargo add glommio
```

## Configuration and usage
Run work on a Glommio executor:
```rust
fn main() {
    glommio::LocalExecutor::default().run(async {
        println!("Hello from Glommio");
    });
}
```
Run it with `cargo run` on Linux.

## Limitations and trade-offs
- Linux and io_uring only: kernel version and host configuration gate performance and availability.
- Thread-per-core programming model forces explicit sharding decisions for shared state.
- Low-latency io_uring throughput versus Linux-only scope, thread-per-core resource model, and smaller ecosystem than Tokio.

## Security and trust
- io_uring operations execute with process privileges; validate network and file input before acting on it.
- Confirm `io_uring` is enabled on target hosts (some sandboxes restrict it) and keep glommio patched.

## Version notes
- Glommio follows semver; the exact latest stable minor was not recorded (see unknowns).
- Benchmark against Tokio on your kernel before converting a service; gains are workload-specific.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Glommio distributed under MIT License | DataDog/glommio LICENSE | 2026-12-11 |
| `ev-002` | Thread-per-core io_uring Rust async runtime | docs.rs/glommio | 2026-12-11 |

**Unknowns:** The exact latest stable glommio minor and release cadence were not recorded; benchmark on target kernels before adopting for production services.
