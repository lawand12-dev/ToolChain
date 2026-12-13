---
schema_version: "2.0.0"
id: "tech:rocket"
record_revision: 1
kind: "framework"
name: "Rocket (Rust)"
aliases: ["Rocket", "Rocket Rust"]
summary: "Rust web framework providing type-safe routing, request guards, responders, and async handlers for building fast, secure HTTP services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "memory-safe", "http-framework", "api-first", "performance"]
maintainer: {name: "Rocket contributors", type: "community", url: "https://rocket.rs"}
external_ids: {crates_crate: "rocket", github_repo: "SergioBenitez/Rocket", purl: "pkg:cargo/rocket"}
links: {official_site: "https://rocket.rs", documentation: "https://rocket.rs/v0.5/guide/getting-started/", repository: "https://github.com/SergioBenitez/Rocket", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Dual MIT OR Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.6.0-rc.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-12-23"
fit:
  use_when:
    - {statement: "You build Rust HTTP services and want compile-time-checked routes, guards, and responders.", evidence_ids: ["ev-002"]}
    - {statement: "You value Rust memory safety with an async Tokio-based request lifecycle.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team does not write Rust or needs batteries-included ORM/admin scaffolding.", evidence_ids: ["ev-002"]}
    - {statement: "You need WebSocket-heavy or streaming workloads beyond Rocket core strengths.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rocket type-safety catches routing/handler errors at compile time, at the cost of Rust compile times and macro learning.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:rust", relation: "requires", status: "verified", conditions: "Rocket applications are written in Rust and built with Cargo.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:axum", relation: "alternative_to", status: "conditional", conditions: "Axum is a Tokio/tower-based Rust framework; Rocket uses its own routing/guard model.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "crates.io"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Use request guards for auth, validate path/query extraction, and keep Rocket/Cargo dependencies audited (cargo audit)."
evidence:
  - {id: "ev-001", claim: "Rocket is distributed under MIT OR Apache-2.0 in the SergioBenitez/Rocket repository on GitHub.", source_url: "https://github.com/SergioBenitez/Rocket/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Rocket guide covers getting started, routing, requests, responders, and guards.", source_url: "https://rocket.rs/v0.5/guide/getting-started/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms SergioBenitez/Rocket latest stable version 0.6.0-rc.1 (accessed 2026-12-12).","source_url":"https://github.com/SergioBenitez/Rocket/releases/tag/v0.6.0-rc.1","source_tier":"tier2_registry_advisory","version_scope":"0.6.0-rc.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rocket: versions.tracked_majors (source: https://crates.io/api/v1/crates/rocket/versions).'
    source_url: https://crates.io/api/v1/crates/rocket/versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Rocket releases."
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "Async Tokio HTTP server with macro-based typed routing and guards"
  install_command: "cargo add rocket"
  routing_model: "attribute_macro_routes"
  deployment_targets: ["linux_binary", "docker", "cloud"]
  built_in_capabilities: ["request_guards", "responders", "form_validation", "fairings"]
  starter_cli: null
---

# Rocket (Rust)

## Overview
Rocket is a Rust web framework that emphasizes type-safe, secure request handling. Routes are declared with attributes, request guards extract and validate inputs at compile-checked boundaries, and responders shape outputs.

## When to use
- Rust HTTP APIs where compile-time route/guard checking is valuable.
- Services that must avoid memory-safety bugs by construction.

## When to avoid
- Non-Rust teams or scaffolding-heavy full-stack products.
- Workloads centered on features Rocket leaves to external crates.

## Installation and setup
Add Rocket with Cargo:

```bash
cargo add rocket
```

## Configuration and usage
A minimal Rocket application:

```rust
#[get("/")]
fn index() -> &'static str {
    "Hello from Rocket"
}

#[rocket::main]
async fn main() -> Result<(), rocket::Error> {
    rocket::build().mount("/", rocket::routes![index]).launch().await
}
```

## Limitations and trade-offs
- Rocket type-safety catches routing/handler errors at compile time, at the cost of Rust compile times and macro learning.
- Compile times and macro concepts are real costs.
- Ecosystem breadth is smaller than mainstream Rust web options.

## Security and trust
- Use request guards for auth, validate path/query extraction, and keep Rocket/Cargo dependencies audited (cargo audit).
- Do auth in request guards, validate all extraction, and run cargo audit in CI.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Rocket majors can require code migration; check the guide release notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Rocket is distributed under MIT OR Apache-2.0 in the SergioBenitez/Rocket repository on GitHub. | https://github.com/SergioBenitez/Rocket/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Rocket guide covers getting started, routing, requests, responders, and guards. | https://rocket.rs/v0.5/guide/getting-started/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Rocket releases.
