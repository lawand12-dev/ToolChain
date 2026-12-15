---
schema_version: "2.0.0"
id: "tech:axum"
record_revision: 2
kind: "framework"
name: "Axum"
aliases: ["Axum Web Framework"]
summary: "Rust web application framework built on Tokio and Tower that brings ergonomic routing, extractors, and composable middleware to HTTP services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "http-framework", "api-first", "typed", "memory-safe", "performance"]
maintainer:
  name: "Tokio Contributors"
  type: "community"
  url: "https://docs.rs/axum"
external_ids:
  crates_crate: "axum"
  purl: "pkg:cargo/axum"
  github_repo: "tokio-rs/axum"
  context7_id: "/tokio-rs/axum"
links:
  official_site: "https://docs.rs/axum"
  documentation: "https://docs.rs/axum/latest/axum/"
  repository: "https://github.com/tokio-rs/axum"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.8.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-07-22"
fit:
  use_when:
    - {statement: "You are building Rust HTTP APIs on Tokio and want Tower middleware composability with type-safe extractors.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs high-performance services where Rust memory safety and compile-time guarantees matter.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team is not working in Rust; the surrounding Tokio error-handling model is part of the commitment.", evidence_ids: ["ev-002"]}
    - {statement: "You want a batteries-included full-stack framework with ORM, auth, and admin scaffolding bundled.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Axum's extractor and Tower-service composition is powerful Rust, with a correspondingly steep framework learning curve.", evidence_ids: ["ev-002"]}
    - {statement: "The framework stays transport-focused, leaving persistence, auth, and jobs to crates you integrate.", evidence_ids: ["ev-002"]}
relationships:
  - {"target_id": "tech:tokio", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Axum is designed to work with Tokio and its required-dependencies example installs tokio with full features alongside axum and tower.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: "tech:hyper"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Axum builds its HTTP stack on hyper."
    status: "verified"
    evidence_ids: ["ev-006"]

  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Axum is a Rust crate consumed through Cargo and a Rust toolchain."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate extractor inputs (Json, Path, Query) and set timeouts/limits on bodies for public endpoints."
evidence:
  - {id: "ev-001", claim: "Axum is distributed under the MIT License in the tokio-rs/axum repository on GitHub.", source_url: "https://github.com/tokio-rs/axum/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Axum describes its purpose, installation, and core APIs at the official site.", source_url: "https://docs.rs/axum/latest/axum/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.8.9 confirmed via crates.io axum crate page: 'pkg:cargo/axum@0.8.9', docs.rs/axum/0.8.9. (accessed 2026-12-12).", "source_url": "https://crates.io/crates/axum", "source_tier": "tier1_official_primary", "version_scope": "0.8.9", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "requires tie to tech:tokio documented: Axum is designed to work with Tokio and its required-dependencies example installs tokio with full features alongside axum and tower.", "source_url": "https://docs.rs/axum/latest/axum/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official tokio-rs/axum releases publish the 0.x release history used for tracked majors."
    source_url: https://github.com/tokio-rs/axum/releases
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Axum documentation states Axum is built on hyper and tower and runs on Tokio."
    source_url: https://docs.rs/axum/latest/axum/
    source_tier: "tier1_official_primary"
    version_scope: "0.8.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable axum crate version at review time."
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Tokio async HTTP server with Tower services and typed extractors"
  install_command: "cargo add axum tokio"
  routing_model: "tower_service_router"
---

# Axum

## Overview
Axum is a Rust web framework built on Tokio and Tower. Handlers receive typed extractors for requests, state, headers, and bodies, and routing uses a nesting model that composes with any Tower middleware or service.

## When to use
- You are building Rust HTTP APIs on Tokio and want Tower middleware composability with type-safe extractors.
- Your team needs high-performance services where Rust memory safety and compile-time guarantees matter.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your team is not working in Rust; the surrounding Tokio error-handling model is part of the commitment.
- You want a batteries-included full-stack framework with ORM, auth, and admin scaffolding bundled.

## Installation and setup
```bash
cargo add axum
```

## Configuration and usage
```rust
use axum::{routing::get, Router};

async fn hello() -> &'static str {
    "Hello from Axum"
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/", get(hello));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    axum::serve(listener, app).await.unwrap();
}
```

## Limitations and trade-offs
- Axum's extractor and Tower-service composition is powerful Rust, with a correspondingly steep framework learning curve.
- The framework stays transport-focused, leaving persistence, auth, and jobs to crates you integrate.
- Idiomatic Rust async and trait-heavy integration code is demanding for non-Rust teams to adopt.
- Axum intentionally excludes persistence and application scaffolding, which you assemble from crates.

## Security and trust
- Validate extractor inputs (Json, Path, Query) and set timeouts/limits on bodies for public endpoints.
- Keep axum and tokio patched; RustSec advisories are the channel to track for crate vulnerabilities.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Axum follows semantic versioning for the axum crate.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | tokio-rs/axum LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://docs.rs/axum/latest/axum/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable axum crate version at review time.
