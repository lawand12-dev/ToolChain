---
schema_version: "2.0.0"
id: "tech:actix-web"
record_revision: 2
kind: "framework"
name: "Actix Web"
aliases: ["actix-web"]
summary: "Actix Web is a fast Rust web framework built on Actix actors and Tokio that provides extractors, middleware, and high-throughput HTTP and WebSocket services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "http-framework", "api-first", "memory-safe", "performance", "typed"]
maintainer: {name: "Actix Web contributors", type: "community", url: "https://actix.rs"}
external_ids: {context7_id: "/actix/actix-web", crates_crate: "actix-web", purl: "pkg:cargo/actix-web", github_repo: "actix/actix-web"}
links: {official_site: "https://actix.rs", documentation: "https://docs.rs/actix-web", repository: "https://github.com/actix/actix-web", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Dual MIT/Apache-2.0 open-source project."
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
  latest_stable: "4.23.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2017-10-23"
    - major: '1'
      status: unknown
      released_at: "2019-06-05"
    - major: '2'
      status: unknown
      released_at: "2019-12-25"
    - major: '3'
      status: unknown
      released_at: "2020-09-11"
    - major: '4'
      status: current
      released_at: "2022-02-25"
fit:
  use_when:
    - {statement: "You are building high-throughput Rust HTTP or WebSocket services and want Actix extractors with mature middleware.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs Rust memory safety with performance where benchmark-sensitive endpoints matter.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team is not working in Rust; Actix actor and async concepts are part of the commitment.", evidence_ids: ["ev-002"]}
    - {statement: "You want a batteries-included full-stack framework with ORM, auth, and admin bundled.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Actix Web is performant and mature Rust, with actor/extractor concepts that are heavier than a minimal router for simple services.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:axum", relation: "alternative_to", status: "conditional", conditions: "Axum is a Tokio/Tower Rust web framework alternative to Actix Web actors.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:rocket", relation: "alternative_to", status: "conditional", conditions: "Rocket is a Rust framework alternative with a different async and macro model.", evidence_ids: ["ev-002"]}
  - target_id: "tech:tokio"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Actix Web runs on the Tokio asynchronous runtime."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate extractor inputs (Json, Path, Query) and set payload/timeout limits on public Actix Web endpoints."
evidence:
  - {id: "ev-001", claim: "Actix Web is distributed under MIT OR Apache-2.0 terms in the actix/actix-web repository on GitHub.", source_url: "https://github.com/actix/actix-web/blob/master/LICENSE-APACHE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Actix Web documentation (docs.rs) describes extractors, handlers, middleware, and server configuration.", source_url: "https://docs.rs/actix-web", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official actix/actix-web release actix-web-v4.23.1 confirms latest stable version 4.23.1 published 2026-12-13.", source_url: https://github.com/actix/actix-web/releases/tag/actix-web-v4.23.1, source_tier: "tier1_official_primary", version_scope: "4.23.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official actix/actix-web releases publish the 4.x release history used for tracked majors."
    source_url: https://github.com/actix/actix-web/releases
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Actix Web documentation describes its Tokio-based asynchronous runtime integration."
    source_url: https://docs.rs/actix-web/latest/actix_web/
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns: []
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Tokio async HTTP server with Actix actor runtime and typed extractors"
  install_command: "cargo add actix-web"
  routing_model: "annotated_services_and_scopes"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["extractors", "middleware", "websockets", "tls_support"]
  starter_cli: null
---

# Actix Web

## Overview
Actix Web is a Rust web framework built on the Actix actor system and Tokio. Handlers receive typed extractors for path, query, JSON, headers, and state, services are mounted on scopes, and middleware for logging, compression, CORS, and authentication composes around them.

## When to use
- You are building high-throughput Rust HTTP or WebSocket services and want Actix extractors with mature middleware.
- Your team needs Rust memory safety with performance where benchmark-sensitive endpoints matter.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your team is not working in Rust; Actix actor and async concepts are part of the commitment.
- You want a batteries-included full-stack framework with ORM, auth, and admin bundled.

## Installation and setup
Add the crate to a Rust binary crate:

```bash
cargo add actix-web tokio
```

## Configuration and usage
```rust
use actix_web::{get, web, App, HttpServer, Responder};

#[get("/hello")]
async fn hello() -> impl Responder {
    "Hello from Actix Web"
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    HttpServer::new(|| App::new().service(hello))
        .bind("127.0.0.1:8080")?
        .run()
        .await
}
```

## Limitations and trade-offs
- Actix Web is performant and mature Rust, with actor/extractor concepts that are heavier than a minimal router for simple services.
- Actix stays transport-focused; persistence, auth policy, and jobs are crates you integrate yourself.
- Actor-address and extractor idioms require Rust async fluency from contributors.

## Security and trust
- Validate extractor inputs (Json, Path, Query) and set payload/timeout limits on public Actix Web endpoints.
- Set JsonConfig payload limits, validate extractor input, and track RustSec advisories for actix-web and its dependencies.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Actix Web follows semantic versioning; minor releases can change extractor and middleware APIs, so read migration notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Actix Web is distributed under MIT OR Apache-2.0 terms in the actix/actix-web repository on GitHub. | https://github.com/actix/actix-web/blob/master/LICENSE-APACHE | 2026-12-11 |
| `ev-002` | Official Actix Web documentation (docs.rs) describes extractors, handlers, middleware, and server configuration. | https://docs.rs/actix-web | 2026-12-11 |
