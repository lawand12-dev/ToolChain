---
schema_version: "2.0.0"
id: "tech:salvo"
record_revision: 2
kind: "framework"
name: "Salvo (Rust)"
aliases: ["Salvo"]
summary: "Rust web framework built on Hyper providing routing, unified handler middleware, OpenAPI support, HTTP/2 and HTTP/3, and built-in TLS helpers for HTTP services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "http-framework", "api-first", "memory-safe", "performance", "typed"]
maintainer: {name: "Salvo contributors", type: "community", url: "https://salvo.rs"}
external_ids: {crates_crate: "salvo", purl: "pkg:cargo/salvo", github_repo: "salvo-rs/salvo"}
links: {official_site: "https://salvo.rs", documentation: "https://docs.rs/salvo/latest/salvo/", repository: "https://github.com/salvo-rs/salvo", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT OR Apache-2.0 open-source project."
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
  latest_stable: "1.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-03-15"
    - major: '1'
      status: current
      released_at: "2026-09-24"
fit:
  use_when:
    - {statement: "You are building a Rust HTTP service and want routing, middleware-as-handlers, OpenAPI generation, and modern HTTP support in one framework.", evidence_ids: ["ev-002"]}
    - {statement: "You need built-in multipart, websockets, static files, or ACME TLS helpers without assembling many crates.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer Axum's Tower-native service model and ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "You want a batteries-included full-stack framework with ORM and admin scaffolding.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Salvo bundles practical HTTP features, traded against learning its handler-centric conventions beside the Axum mainstream.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:axum", relation: "alternative_to", status: "conditional", conditions: "Axum composes Tower services and extractors on Tokio; Salvo unifies handlers and middleware on Hyper with more built-ins.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:rocket", relation: "alternative_to", status: "conditional", conditions: "Rocket uses macro-declared routes and guards; Salvo uses handler pipeline routing with built-in OpenAPI and HTTP/3 support.", evidence_ids: ["ev-002"]}
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Salvo is added to Rust projects as a Cargo dependency with cargo add salvo."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Validate parsed bodies and headers in handlers, constrain upload sizes, and keep salvo and hyper patched; treat generated OpenAPI handlers as public contracts."
evidence:
  - {id: "ev-001", claim: "Salvo is distributed under MIT OR Apache-2.0 terms in the salvo-rs/salvo repository on GitHub.", source_url: "https://github.com/salvo-rs/salvo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Salvo documentation describes routing, the handler and middleware model, OpenAPI, HTTP/2 and HTTP/3, and TLS features.", source_url: "https://salvo.rs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official salvo-rs/salvo release v1.3.0 confirms latest stable version 1.3.0 (accessed 2026-12-12).", source_url: "https://github.com/salvo-rs/salvo/releases/tag/v1.3.0", source_tier: "tier1_official_primary", version_scope: "1.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official salvo-rs/salvo releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/salvo-rs/salvo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Salvo README quick start installs Salvo into a Cargo project with cargo add salvo."
    source_url: "https://github.com/salvo-rs/salvo/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Salvo releases."
  - "Salvo feature-crate version alignment specifics were not pinned here."
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Hyper-based HTTP server with unified handler and middleware pipeline"
  install_command: "cargo add salvo"
  routing_model: "handler_routing"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["openapi_generation", "http2_http3", "tls_acme", "multipart", "websockets"]
  starter_cli: null
---

# Salvo (Rust)

## Overview
Salvo is a web framework for Rust built on Hyper. Handlers and middleware share one pipeline model, routing composes nested routers, and official crates add OpenAPI generation, HTTP/2 and HTTP/3, ACME TLS, multipart parsing, websockets, and static file serving.

It aims to be practical out of the box while staying in the compile-time safety model of Rust async services.

## When to use
- Rust APIs that want OpenAPI generation and modern HTTP features bundled.
- Services needing TLS automation, multipart, or websockets without many add-on crates.

## When to avoid
- Teams standardised on Axum and Tower middleware.
- Projects that need a full-stack ORM and admin framework rather than an HTTP framework.

## Installation and setup
```bash
cargo add salvo tokio
```

## Configuration and usage
Declare a handler, route it, and serve:

```rust
use salvo::prelude::*;

#[handler]
async fn hello() -> &'static str { "Hello from Salvo" }

#[tokio::main]
async fn main() {
    let router = Router::new().get(hello);
    let acceptor = TcpListener::new("127.0.0.1:5800").bind().await;
    Server::new(acceptor).serve(router).await;
}
```

## Limitations and trade-offs
- Handler-centric conventions differ from mainstream Axum/Tower patterns and guides.
- Many optional feature crates must be version-aligned deliberately.
- Persistence, auth product surfaces, and jobs remain separate crates.

## Security and trust
- Validate bodies, headers, and uploads in handlers and set size limits.
- Keep salvo, hyper, and rustls dependencies patched and review ACME exposure.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Salvo versions semantically with feature crates released in step; pin the framework version you test against.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Salvo is distributed under MIT OR Apache-2.0 terms in the salvo-rs/salvo repository on GitHub. | https://github.com/salvo-rs/salvo/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Salvo documentation describes routing, the handler and middleware model, OpenAPI, HTTP/2 and HTTP/3, and TLS features. | https://salvo.rs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Salvo releases. Salvo feature-crate version alignment specifics were not pinned here.
