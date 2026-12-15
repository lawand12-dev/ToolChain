---
schema_version: "2.0.0"
id: "tech:loco"
record_revision: 2
kind: "framework"
name: "Loco (Rust)"
aliases: ["Loco.rs"]
summary: "Rust full-stack web framework inspired by Rails, built on Axum and SeaORM, providing controllers, models, jobs, mailers, generators, and CLI scaffolding."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["rust", "http-framework", "fullstack", "memory-safe", "api-first", "extensible", "open-source"]
maintainer: {name: "Loco contributors", type: "community", url: "https://loco.rs"}
external_ids: {crates_crate: "loco", purl: "pkg:cargo/loco", github_repo: "loco-rs/loco"}
links: {official_site: "https://loco.rs", documentation: "https://loco.rs/docs/", repository: "https://github.com/loco-rs/loco", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "1.3.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-06-23"
    - major: '1'
      status: current
      released_at: "2026-07-29"
fit:
  use_when:
    - {statement: "Building a Rails-style Rust application that wants generators, SeaORM models, workers, mailers, and auth conventions on Axum.", evidence_ids: ["ev-002"]}
    - {statement: "Teams that prefer a batteries-included Rust framework over assembling Axum, Tower, and ORM pieces manually.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Minimal Axum services where framework conventions, generators, and CLI scaffolding are unwanted overhead.", evidence_ids: ["ev-002"]}
    - {statement: "Projects that need fully explicit service composition without Loco's app structure and lifecycle.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Loco accelerates Rust full-stack work with conventions, traded against learning its app lifecycle and staying aligned with Axum/SeaORM majors.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:axum", relation: "works_with", status: "verified", conditions: "Loco is built on Axum and reuses Axum handlers, extractors, and routing inside its framework lifecycle.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:actix-web", relation: "alternative_to", status: "conditional", conditions: "Actix Web is a lower-level Rust HTTP framework on its own runtime; Loco is a batteries-included full-stack framework on Axum.", evidence_ids: ["ev-002"]}
  - target_id: "tech:redis"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Loco background jobs can run on a Redis backed queue."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Loco handlers run with your server privileges: validate controller inputs, use parameterized SeaORM queries, protect secrets in environment config, and keep loco and Axum dependencies patched."
evidence:
  - {id: "ev-001", claim: "Loco is distributed under the MIT License in the loco-rs/loco repository on GitHub.", source_url: "https://github.com/loco-rs/loco/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Loco documentation covers getting started, controllers, models, jobs, mailers, generators, deployment, and the CLI.", source_url: "https://loco.rs/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official loco-rs/loco release v1.3.1 confirms latest stable version 1.3.1.", source_url: "https://github.com/loco-rs/loco/releases/tag/v1.3.1", source_tier: "tier1_official_primary", version_scope: "1.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official loco-rs/loco releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/loco-rs/loco/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Loco README describes background jobs performed with a Redis backed queue or with threads via the Worker trait."
    source_url: "https://github.com/loco-rs/loco"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Loco releases."
  - "Loco, Axum, and SeaORM major-version alignment specifics were not pinned here."
spec:
  domain: "fullstack"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Axum HTTP services with Loco controllers, workers, and SeaORM models"
  install_command: "cargo add loco"
  routing_model: "controller_routing"
  deployment_targets: ["linux", "macos", "windows", "docker", "cloud"]
  built_in_capabilities: ["controllers", "seaorm_models", "background_jobs", "mailers", "generators"]
  starter_cli: "loco new"
---

# Loco (Rust)

## Overview
Loco is a Rust web framework inspired by Ruby on Rails, built on Axum and SeaORM. It adds an application lifecycle, controllers, models, jobs, mailers, authentication helpers, and generators on top of Axum so Rust teams can scaffold and ship full-stack services with framework conventions instead of wiring every layer by hand.

## When to use
- Rust full-stack apps wanting Rails-like generators and conventions.
- Axum services that need models, jobs, and mailers bundled coherently.

## When to avoid
- Tiny HTTP services where plain Axum handlers are lighter.
- Teams that want to own every layer without framework lifecycle conventions.

## Installation and setup
Install the Loco CLI and scaffold an application:
```bash
cargo install loco-cli
loco new my-app
```

## Configuration and usage
Register a simple controller route in a Loco app:

```rust
use loco_rs::prelude::*;

async fn hello(State(_ctx): State<AppContext>) -> Result<String> {
    Ok("Hello from Loco".to_string())
}

pub fn routes() -> Routes {
    Routes::new().add("/", get(hello))
}
```

## Limitations and trade-offs
- Framework conventions and generators shape project structure; fighting them is costly.
- Loco, Axum, SeaORM, and Tokio versions must be upgraded in tested alignment.
- Compiled Rust services still need production operations for databases, workers, and deployment.

## Security and trust
- Validate all controller inputs and keep SeaORM queries parameterized.
- Keep application secrets in environment configuration, never committed config.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Loco versions semantically with Axum alignment; pin framework and ORM majors together and test generator output on upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Loco is distributed under the MIT License in the loco-rs/loco repository on GitHub. | https://github.com/loco-rs/loco/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Loco documentation covers getting started, controllers, models, jobs, mailers, generators, deployment, and the CLI. | https://loco.rs/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Loco releases. Loco, Axum, and SeaORM major-version alignment specifics were not pinned here.
