---
schema_version: "2.0.0"
id: "tech:anyhow"
record_revision: 2
kind: "library"
name: "anyhow"
aliases: []
summary: "Flexible concrete error type for Rust applications, propagating any std::error::Error with context via anyhow::Result and the ? operator."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "rust", "error-tracking", "systems-programming", "cross-platform", "embedded"]
maintainer: {"name": "anyhow Contributors", "type": "community", "url": "https://github.com/dtolnay/anyhow"}
external_ids: {"github_repo": "dtolnay/anyhow", "crates_crate": "anyhow"}
links:
  official_site: null
  documentation: "https://github.com/dtolnay/anyhow/blob/master/README.md"
  repository: "https://github.com/dtolnay/anyhow"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT OR Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual-licensed MIT OR Apache-2.0 open-source Rust error-handling library.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Application-level error handling crate; libraries that expose their own error types typically use a derive-based crate instead."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.0.105", "lts": null, "tracked_majors": [{major: "1", status: "current", released_at: "2019-10-07"}]}
fit:
  use_when:
    - statement: "You write a Rust application or binary and want any fallible call to propagate with ? into one Result type, attaching context as errors bubble up."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You publish a library whose callers need to match on your error variants; anyhow erases the concrete type behind anyhow::Error."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal boilerplate and rich context chains in applications versus loss of typed error matching at API boundaries."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "anyhow builds on std::error::Error and the ? operator in Rust functions returning anyhow::Result.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:tokio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Async Rust applications such as Tokio services commonly return anyhow::Result from main and fallible helpers so errors from many crates propagate with ?.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "anyhow is consumed as a Cargo dependency per the official README dependency snippet."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": [], "trust_notes": "anyhow runs in-process and requires no credentials; error context can leak file paths and inputs, so redact context before sending errors to untrusted consumers and keep the crate patched via Cargo.lock."}
evidence:
  - {"id": "ev-001", "claim": "The dtolnay/anyhow repository contains LICENSE-MIT and LICENSE-APACHE files and states anyhow is licensed under either the Apache License 2.0 or the MIT license at your option.", "source_url": "https://github.com/dtolnay/anyhow/blob/master/LICENSE-MIT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The dtolnay/anyhow README describes anyhow::Error as a trait-object error type for Rust applications, using anyhow::Result with ? propagation, Context for attaching context, and anyhow!/bail! macros for one-off errors.", "source_url": "https://github.com/dtolnay/anyhow", "source_tier": "tier1_official_primary", "version_scope": "1.x", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.0.105 confirmed via crates.io anyhow crate: max_stable_version 1.0.105; GitHub latest release tag 1.0.105 agrees. (accessed 2026-12-12).", "source_url": "https://crates.io/crates/anyhow", "source_tier": "tier1_official_primary", "version_scope": "1.0.105", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official dtolnay/anyhow release tag 1.0.105 confirms latest stable version 1.0.105."
    source_url: "https://github.com/dtolnay/anyhow/releases/tag/1.0.105"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.105"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official anyhow README declares the crate as a Cargo dependency (dependencies anyhow = \"1.0\")."
    source_url: "https://raw.githubusercontent.com/dtolnay/anyhow/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable anyhow 1.x minor was not recorded; pin the anyhow crate version in Cargo.lock before production."
  - "Whether a given codebase should expose typed library errors instead of anyhow types was not recorded; that choice depends on the crate boundary."
spec:
  package_ecosystem: "crates.io"
  package_name: "anyhow"
  install_command: "cargo add anyhow"
  module_formats: ["rlib"]
  runtime_requirements: "Rust application code; std by default, no_std mode disables the default std feature"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: null
---

# anyhow

## Overview
anyhow provides `anyhow::Error`, a concrete trait-object error type built on `std::error::Error`, for easy idiomatic error handling in Rust applications. Functions return `Result<T, anyhow::Error>` — equivalently `anyhow::Result<T>` — and use `?` to propagate any error implementing `std::error::Error`. The `Context` trait attaches a message describing the step that failed, and the `anyhow!` and `bail!` macros create one-off errors. The crate is maintained in the `dtolnay/anyhow` repository.

## When to use
- You write a Rust application or binary and want any fallible call to propagate with `?` into one `Result` type, attaching context as errors bubble up.
- `main` returning `anyhow::Result<()>` so failures print a context chain instead of a bare OS error.

## When to avoid
- You publish a library whose callers need to match on your error variants; anyhow erases the concrete type behind `anyhow::Error`.
- You need structured, typed errors carrying fields across a crate boundary — design a dedicated error enum there instead.

## Installation and setup
Add anyhow to a Cargo project:
```bash
cargo add anyhow
```

## Configuration and usage
Propagate errors with `?` and attach context where a failure occurred:
```rust
use anyhow::{Context, Result};

fn main() -> Result<()> {
    let path = "./cluster.json";
    let content = std::fs::read_to_string(path)
        .with_context(|| format!("Failed to read cluster config from {path}"))?;

    // Anyhow also works with errors from other crates, e.g.:
    // let map: ClusterMap = serde_json::from_str(&content)?;

    println!("read {} bytes", content.len());
    Ok(())
}
```
On failure the printed chain reads `Failed to read cluster config...` followed by `Caused by:` and the underlying OS error.

## Limitations and trade-offs
- Minimal boilerplate and rich context chains in applications versus loss of typed error matching at API boundaries.
- `anyhow::Error` supports downcasting to the underlying type, but callers should not design APIs around recovering concrete types.
- Backtraces are captured only when the Rust backtrace environment variables are enabled; do not rely on them as a logging system.

## Security and trust
- anyhow runs in-process with no credentials or network access; keep it patched via `Cargo.lock`.
- Context strings and error chains can include file paths, URLs, and user input — redact before exposing errors outside your process.

## Version notes
- anyhow follows semver on the 1.x line; the exact latest stable minor was not recorded (see unknowns).
- API shape (`Result`, `Context`, `bail!`) is stable enough to pin by `Cargo.lock`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | anyhow dual-licensed MIT OR Apache-2.0 (LICENSE-MIT and LICENSE-APACHE) | dtolnay/anyhow LICENSE-MIT | 2026-12-11 |
| `ev-002` | anyhow::Error trait-object type with Result, Context, anyhow!/bail! | dtolnay/anyhow README | 2026-12-11 |

**Unknowns:** The exact latest stable anyhow 1.x minor was not recorded; pin the anyhow crate version in Cargo.lock before production. Whether a given codebase should expose typed library errors instead of anyhow types was not recorded; that choice depends on the crate boundary.
