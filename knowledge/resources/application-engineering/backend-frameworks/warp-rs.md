---
schema_version: "2.0.0"
id: "tech:warp-rs"
record_revision: 2
kind: "framework"
name: "Warp (Rust)"
aliases: ["warp-rs"]
summary: "Composable Rust HTTP framework built on Hyper and Tokio filters for routing, extracting, replying, and combining web-service concerns with type-level composition."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "http-framework", "api-first", "memory-safe", "performance"]
maintainer: {name: "Warp contributors", type: "community", url: "https://docs.rs/warp"}
external_ids: {crates_crate: "warp", purl: "pkg:cargo/warp", github_repo: "hyperium/warp"}
links: {official_site: "https://docs.rs/warp", documentation: "https://docs.rs/warp/latest/warp/", repository: "https://github.com/hyperium/warp", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "0.4.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-03-29"
fit:
  use_when:
    - {statement: "You are building a Rust HTTP service and want routes composed from reusable filters over Hyper and Tokio.", evidence_ids: ["ev-002"]}
    - {statement: "You need typed path, query, header, and body extraction combined into a single route value.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer explicit handler functions and routers, as in Axum, over filter composition.", evidence_ids: ["ev-002"]}
    - {statement: "You want batteries-included ORM, auth, and admin scaffolding bundled with the framework.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Warp filters compose powerfully, traded against complex combinator types that can slow compilation and debugging.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:axum", relation: "alternative_to", status: "conditional", conditions: "Axum uses Tower services and extractors with explicit handlers; Warp composes routes from filters.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:actix-web", relation: "alternative_to", status: "conditional", conditions: "Actix Web uses its own actor-based server runtime; Warp runs on Hyper and Tokio with filter composition.", evidence_ids: ["ev-002"]}
  - target_id: "tech:tokio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Warp runs on the Tokio runtime; the Tokio repository lists warp as a related project."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Validate filter-extracted inputs, set body-size and timeout limits on public routes, and keep warp and its Tokio/Hyper dependencies patched."
evidence:
  - {id: "ev-001", claim: "Warp is distributed under MIT OR Apache-2.0 terms in the seanmonstar/warp repository on GitHub (canonical home after the move from hyperium/warp).", source_url: "https://github.com/seanmonstar/warp/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Warp documentation describes composable filters, routing, extraction, replies, websockets, and serving over Hyper.", source_url: "https://docs.rs/warp/latest/warp/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official seanmonstar/warp release v0.4.4 confirms latest stable version 0.4.4 (canonical repository after the move from hyperium/warp).", source_url: "https://github.com/seanmonstar/warp/releases/tag/v0.4.4", source_tier: "tier1_official_primary", version_scope: "0.4.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official seanmonstar/warp repository (canonical home after the move from hyperium/warp) publishes the Warp web server framework source code."
    source_url: "https://github.com/seanmonstar/warp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Tokio repository lists warp among the related Tokio projects and describes warp as a super-easy, composable, web server framework."
    source_url: "https://github.com/tokio-rs/tokio"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Warp releases."
  - "Current Warp release cadence was not pinned in this revision."
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Filter composition over Hyper and Tokio HTTP services"
  install_command: "cargo add warp"
  routing_model: "filter_composition"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["path_filters", "json_body_extraction", "websockets", "tls"]
  starter_cli: null
---

# Warp (Rust)

## Overview
Warp is a super-easy, composable web server framework for Rust built on Hyper and Tokio. Routes are values built by combining filters that match paths, methods, headers, query strings, and bodies, then mapping them to replies.

This filter algebra lets small services compose cross-cutting extraction and rejection handling declaratively rather than wiring a router and handlers by hand.

## When to use
- Small to medium Rust HTTP services that like declarative route composition.
- APIs needing typed extraction of path, query, header, and JSON body values.

## When to avoid
- Teams that prefer explicit Axum/Tower handlers over combinator-heavy filters.
- Projects expecting an ORM, admin UI, or migrations bundled with the framework.

## Installation and setup
```bash
cargo add warp tokio
```

## Configuration and usage
Compose a hello route from filters and serve it:

```rust
use warp::Filter;

#[tokio::main]
async fn main() {
    let hello = warp::path!("hello" / String)
        .map(|name| format!("Hello, {name}!"));
    warp::serve(hello).run(([127, 0, 0, 1], 3030)).await;
}
```

## Limitations and trade-offs
- Filter combinator types grow complex and can produce long compile times and cryptic errors.
- Warp is transport-focused; persistence, auth, and jobs are assembled from other crates.
- Long gaps between releases mean checking maintenance before large commitments.

## Security and trust
- Validate every extracted path, query, header, and body value before use.
- Apply body-size limits and timeouts, and keep warp, hyper, and tokio patched.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Warp versions semantically on the 0.x line, so minor releases may contain breaking filter API changes; pin a version.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Warp is distributed under MIT OR Apache-2.0 terms in the seanmonstar/warp repository on GitHub (canonical home after the move from hyperium/warp). | https://github.com/seanmonstar/warp/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Warp documentation describes composable filters, routing, extraction, replies, websockets, and serving over Hyper. | https://docs.rs/warp/latest/warp/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Warp releases. Current Warp release cadence was not pinned in this revision.
