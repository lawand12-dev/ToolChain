---
schema_version: "2.0.0"
id: "tech:poem"
record_revision: 2
kind: "framework"
name: "Poem (Rust)"
aliases: ["Poem", "poem-web"]
summary: "Poem is a Rust web framework built on Tokio that provides typed handlers, routing, middleware, OpenAPI support, and WebSocket/static-file services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "http-framework", "api-first", "typed", "memory-safe"]
maintainer: {name: "Poem contributors", type: "community", url: "https://docs.rs/poem"}
external_ids: {context7_id: "/poem-web/poem", crates_crate: "poem", purl: "pkg:cargo/poem", github_repo: "poem-web/poem"}
links: {official_site: "https://docs.rs/poem", documentation: "https://docs.rs/poem/2.0.0/poem/", repository: "https://github.com/poem-web/poem", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "2.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-08-17"
    - major: '1'
      status: unknown
      released_at: "2021-10-09"
    - major: '2'
      status: unknown
      released_at: "2024-01-06"
    - major: '3'
      status: current
      released_at: "2024-03-30"
fit:
  use_when:
    - {statement: "You are building Rust HTTP APIs on Tokio and want Poem typed handlers with built-in OpenAPI middleware.", evidence_ids: ["ev-002"]}
    - {statement: "Your service needs WebSockets, SSE, or static files alongside ordinary HTTP routes in one Rust framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team is not working in Rust; Poem handler and Tokio async models are the surrounding commitment.", evidence_ids: ["ev-002"]}
    - {statement: "You want a batteries-included full-stack framework with ORM, auth, and admin scaffolding bundled.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Poem composes cleanly in Rust, but its middleware/feature surface leaves persistence and auth policy to crates you integrate.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:axum", relation: "alternative_to", status: "conditional", conditions: "Axum is the Tokio/Tower Rust framework alternative most often compared with Poem.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:rocket", relation: "alternative_to", status: "conditional", conditions: "Rocket is a Rust framework alternative with macros and a different routing model.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:actix-web", relation: "alternative_to", status: "conditional", conditions: "Poem and actix-web are Rust async web frameworks with routing and middleware, with Poem emphasizing OpenAPI integration.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate Poem extractors and request bodies, and set timeouts/limits for SSE and WebSocket endpoints exposed publicly."
evidence:
  - {id: "ev-001", claim: "Poem is distributed under MIT OR Apache-2.0 terms in the poem-web/poem repository on GitHub.", source_url: "https://github.com/poem-web/poem/blob/master/LICENSE-APACHE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Poem documentation (docs.rs) describes routing, handlers, middleware, OpenAPI, and server builders.", source_url: "https://docs.rs/poem", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official poem-web/poem release v2.0.0 confirms latest stable version 2.0.0.","source_url":"https://github.com/poem-web/poem/releases/tag/v2.0.0","source_tier":"tier1_official_primary","version_scope":"2.0.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official poem-web/poem releases page publishes the 2.x release history used for tracked majors.'
    source_url: https://github.com/poem-web/poem/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Poem releases."
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Tokio async HTTP server with typed handlers and composable middleware"
  install_command: "cargo add poem"
  routing_model: "route_builder"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["openapi", "middleware", "websockets", "server_sent_events"]
  starter_cli: null
---

# Poem (Rust)

## Overview
Poem is a Rust web framework built on Tokio. It offers a route builder, typed request/response handling, middleware composition, and optional features including OpenAPI generation, WebSockets, server-sent events, static files, and TLS.

## When to use
- You are building Rust HTTP APIs on Tokio and want Poem typed handlers with built-in OpenAPI middleware.
- Your service needs WebSockets, SSE, or static files alongside ordinary HTTP routes in one Rust framework.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your team is not working in Rust; Poem handler and Tokio async models are the surrounding commitment.
- You want a batteries-included full-stack framework with ORM, auth, and admin scaffolding bundled.

## Installation and setup
Add the crate to a Rust binary crate:

```bash
cargo add poem tokio
```

## Configuration and usage
```rust
use poem::{handler, Route, Server, IntoResponse};

#[handler]
async fn hello() -> impl IntoResponse {
    "Hello from Poem"
}

#[tokio::main]
async fn main() -> Result<(), std::io::Error> {
    let app = Route::new().at("/", poem::get(hello));
    Server::new(std::net::TcpListener::bind("127.0.0.1:3000")?)
        .run(app)
        .await
}
```

## Limitations and trade-offs
- Poem composes cleanly in Rust, but its middleware/feature surface leaves persistence and auth policy to crates you integrate.
- Poem stays transport-focused; database access, sessions, and authorization policy are separate crates.
- Feature flags change which Poem APIs are available, so pin features deliberately in Cargo.toml.

## Security and trust
- Validate Poem extractors and request bodies, and set timeouts/limits for SSE and WebSocket endpoints exposed publicly.
- Validate extracted input, bound request bodies, and track RustSec advisories for poem and its Tokio ecosystem dependencies.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Poem follows semantic versioning; check its changelog for handler and middleware API changes between releases.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Poem is distributed under MIT OR Apache-2.0 terms in the poem-web/poem repository on GitHub. | https://github.com/poem-web/poem/blob/master/LICENSE-APACHE | 2026-12-11 |
| `ev-002` | Official Poem documentation (docs.rs) describes routing, handlers, middleware, OpenAPI, and server builders. | https://docs.rs/poem | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Poem releases.
