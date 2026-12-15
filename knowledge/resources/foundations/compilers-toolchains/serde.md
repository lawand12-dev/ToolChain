---
schema_version: "2.0.0"
id: "tech:serde"
record_revision: 2
kind: "library"
name: "Serde"
aliases: []
summary: "Rust framework for efficiently serializing and deserializing data structures generically across data formats, via Serialize and Deserialize traits and derive macros."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "rust", "typed", "systems-programming", "cross-platform", "performance"]
maintainer: {"name": "Serde Contributors", "type": "community", "url": "https://serde.rs"}
external_ids: {context7_id: "/serde-rs/serde", "github_repo": "serde-rs/serde", "crates_crate": "serde"}
links:
  official_site: "https://serde.rs/"
  documentation: "https://serde.rs/derive.html"
  repository: "https://github.com/serde-rs/serde"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT OR Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual-licensed MIT OR Apache-2.0 open-source Rust serialization framework.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "The standard Rust serialization framework; data-format crates such as serde_json implement Serde traits."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.0.230", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2014-12-05"}, {major: "1", status: "current", released_at: "2017-04-20"}]}
fit:
  use_when:
    - statement: "You need Rust types to convert to and from JSON, YAML, TOML, or another data format without handwritten reflection-based serializers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a fixed wire schema owned by other languages, or a schema-first contract with code generation; Serde is a Rust-DATA-format bridge, not an IDL."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Trait-and-derive genericity with near-handwritten performance versus a format crate plus Serde version coupling for every supported format."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Serde is a Rust framework built on Rust's trait system; types derive Serialize and Deserialize in Rust crates.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cargo", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Serde is added to a Cargo project as the serde crate, with the derive feature enabled in Cargo.toml.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:toml"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Serde supports TOML as one of its serialization formats via a TOML format implementation."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": [], "trust_notes": "Serde formats parse data in-process; treat deserialized input as untrusted, bound sizes/recursion in your format crate, and keep serde and format crates patched via Cargo.lock."}
evidence:
  - {"id": "ev-001", "claim": "The serde-rs/serde repository contains LICENSE-MIT and LICENSE-APACHE files, and states Serde is licensed under either the Apache License 2.0 or the MIT license at your option.", "source_url": "https://github.com/serde-rs/serde/blob/master/LICENSE-MIT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Serde docs describe serializing/deserializing Rust data structures via Serialize/Deserialize traits or derive, for any supported data format.", "source_url": "https://serde.rs/derive.html", "source_tier": "tier1_official_primary", "version_scope": "1.x", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official serde-rs/serde release v1.0.230 confirms latest stable version 1.0.230 (accessed 2026-12-12).", source_url: "https://github.com/serde-rs/serde/releases/tag/v1.0.230", source_tier: "tier1_official_primary", version_scope: "1.0.230", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official serde-rs/serde releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/serde-rs/serde/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Serde documentation lists TOML among the formats supported for serializing and deserializing Rust data structures."
    source_url: "https://serde.rs/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable serde 1.x minor was not recorded; pin the serde crate version and features in Cargo.lock before production."
  - "Which concrete data-format crates (serde_json, YAML, TOML) a project needs was not recorded; each format is a separate crate."
spec:
  package_ecosystem: "crates.io"
  package_name: "serde"
  install_command: "cargo add serde"
  module_formats: ["rlib"]
  runtime_requirements: "Rust crate; enable the derive feature for #[derive(Serialize, Deserialize)]"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# Serde

## Overview
Serde is a framework for serializing and deserializing Rust data structures efficiently and generically. A type knows how to serialize and deserialize itself by implementing Serde's `Serialize` and `Deserialize` traits, or by using Serde's derive macros to generate those implementations at compile time. Serde then provides the layer between data structures and data formats, so any supported structure works with any supported format — there is no runtime reflection involved.

## When to use
- You need Rust types to convert to and from JSON, YAML, TOML, or another data format without handwritten reflection-based serializers.
- Configuration files, API payloads, and persisted state in Rust programs that should follow one derive-based pattern.

## When to avoid
- You only need a fixed wire schema owned by other languages, or a schema-first contract with code generation; Serde is a Rust-to-data-format bridge, not an IDL.
- Formats with no Serde implementation, where you would end up maintaining the format parser yourself.

## Installation and setup
Add Serde to a Cargo project (the `derive` feature is needed for the derive macros shown below):
```bash
cargo add serde --features derive
```

## Configuration and usage
Enable derive in `Cargo.toml` and pair Serde with a separate format crate such as `serde_json`:
```toml
[dependencies]
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
```
```rust
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug)]
struct Config { host: String, port: u16 }
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let cfg = Config { host: "127.0.0.1".into(), port: 8080 };
    let text = serde_json::to_string(&cfg)?;
    let back: Config = serde_json::from_str(&text)?;
    println!("{}:{}", back.host, back.port);
    Ok(())
}
```

## Limitations and trade-offs
- Trait-and-derive genericity with near-handwritten performance versus a format crate plus Serde version coupling for every supported format.
- Serde alone does nothing useful: each data format (`serde_json`, TOML, YAML) is a separate crate to select, pin, and secure.
- Derive-generated code only covers the shapes expressible with Serde attributes; unusual encodings need manual trait implementations.

## Security and trust
- Deserialization parses in-process with your privileges; treat input as untrusted and bound payload size and nesting in the format crate you choose.
- Keep `serde`, `serde_derive`, and your format crates patched via `Cargo.lock`; no credentials or network access are required by Serde itself.

## Version notes
- Serde follows semver on the 1.x line; the exact latest stable minor was not recorded (see unknowns). Keep Serde and format crates on compatible 1.x versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Serde dual-licensed MIT OR Apache-2.0 (LICENSE-MIT and LICENSE-APACHE) | serde-rs/serde LICENSE-MIT | 2026-12-11 |
| `ev-002` | Serialize/Deserialize traits and derive generate implementations for any format | serde.rs derive docs | 2026-12-11 |

**Unknowns:** The exact latest stable serde 1.x minor was not recorded; pin the serde crate version and features in Cargo.lock before production. Which concrete data-format crates (serde_json, YAML, TOML) a project needs was not recorded; each format is a separate crate.
