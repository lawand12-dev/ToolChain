---
schema_version: "2.0.0"
id: "tech:tide"
record_revision: 2
kind: "framework"
name: "Tide (Rust)"
aliases: ["Tide"]
summary: "Minimal Rust web framework on async-std providing Express-like routing, middleware, sessions, and request handling for small HTTP services and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "rust", "http-framework", "api-first", "memory-safe", "extensible"]
maintainer: {name: "Tide contributors", type: "community", url: "https://docs.rs/tide"}
external_ids: {crates_crate: "tide", purl: "pkg:cargo/tide", github_repo: "http-rs/tide"}
links: {official_site: "https://docs.rs/tide", documentation: "https://docs.rs/tide/latest/tide/", repository: "https://github.com/http-rs/tide", changelog: null, pricing: null, security_advisories: null}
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
  state: "maintenance"
  replaced_by: null
  note: "Upstream Tide development has slowed with its async-std ecosystem; verify maintenance status before adopting for new services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.17.0-beta.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-08-10"
fit:
  use_when:
    - {statement: "You want a small Express-like Rust framework with async-std networking and middleware for a modest HTTP service.", evidence_ids: ["ev-002"]}
    - {statement: "You are maintaining an existing Tide application and need its routing and middleware model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Rust service and can choose an actively developed framework such as Axum.", evidence_ids: ["ev-002"]}
    - {statement: "You need Tide's exact async-std runtime guarantees rather than Tokio-based alternatives.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tide's minimal familiar API eases small services, traded against slowed upstream development.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:axum", relation: "alternative_to", status: "conditional", conditions: "Axum is actively developed on Tokio and Tower; Tide is a maintenance-mode minimal framework on async-std.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:poem", relation: "alternative_to", status: "conditional", conditions: "Poem provides an actively developed middleware-focused Rust framework; Tide offers a smaller async-std based surface.", evidence_ids: ["ev-002"]}
  - target_id: "tech:async-std"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Tide serves on async-std; its README example Cargo.toml includes async-std with the attributes feature."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Validate request inputs in handlers and middleware, protect session cookies, and keep tide and async-std patched; check maintenance status before new adoption."
evidence:
  - {id: "ev-001", claim: "Tide is distributed under MIT OR Apache-2.0 terms in the http-rs/tide repository on GitHub.", source_url: "https://github.com/http-rs/tide/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tide documentation describes routing, middleware, request and response handling, sessions, and serving on async-std.", source_url: "https://docs.rs/tide/latest/tide/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official http-rs/tide release tag v0.17.0-beta.1 confirms version 0.17.0-beta.1 recorded in this record.", source_url: "https://github.com/http-rs/tide/releases/tag/v0.17.0-beta.1", source_tier: "tier1_official_primary", version_scope: "0.17.0-beta.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official http-rs/tide releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/http-rs/tide/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Tide README lists async-std as a dependency in its example Cargo.toml for building a Tide HTTP server."
    source_url: "https://raw.githubusercontent.com/http-rs/tide/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Tide releases."
  - "Tide release cadence and maintainer activity were not pinned beyond its maintenance-mode status."
spec:
  domain: "http_api"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "async-std HTTP server with middleware pipeline"
  install_command: "cargo add tide"
  routing_model: "middleware_pipeline"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["routing", "middleware", "sessions", "cookies"]
  starter_cli: null
---

# Tide (Rust)

## Overview
Tide is a minimal web framework for Rust built on async-std. It offers Express-like routing and middleware for requests and responses, with sessions, cookies, logging, and error handling assembled as middleware.

Its development has slowed since the async-std ecosystem consolidated around Tokio, so Tide now mainly serves existing applications and small services that value its simple API.

## When to use
- Maintaining existing Tide services built on async-std.
- Small Rust APIs that want a familiar minimal routing and middleware shape.

## When to avoid
- New Rust services where an actively maintained Tokio framework is safer.
- Workloads needing Tide-specific async-std behaviour at scale.

## Installation and setup
```bash
cargo add tide async-std
```

## Configuration and usage
Register a route and bind a Tide server:

```rust
#[async_std::main]
async fn main() -> tide::Result<()> {
    let mut app = tide::new();
    app.at("/hello/:name").get(|req: tide::Request<()>| async move {
        let name = req.param::<String>("name").unwrap_or_default();
        Ok(format!("Hello, {name}!"))
    });
    app.listen("127.0.0.1:8000").await?;
    Ok(())
}
```

## Limitations and trade-offs
- Upstream development is maintenance-mode; new features and fixes arrive slowly.
- The async-std runtime differs from the Tokio mainstream most Rust crates target.
- Minimal scope leaves persistence, auth, and deployment to your own crates.

## Security and trust
- Validate path parameters and bodies in handlers; middleware does not imply authorisation.
- Serve session cookies with Secure and HttpOnly attributes and keep tide patched.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Tide versions semantically; pin the crate and async-std together because runtime changes can affect behaviour.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Tide is distributed under MIT OR Apache-2.0 terms in the http-rs/tide repository on GitHub. | https://github.com/http-rs/tide/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Tide documentation describes routing, middleware, request and response handling, sessions, and serving on async-std. | https://docs.rs/tide/latest/tide/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Tide releases. Tide release cadence and maintainer activity were not pinned beyond its maintenance-mode status.
