---
schema_version: "2.0.0"
id: "tech:hummingbird"
record_revision: 2
kind: "framework"
name: "Hummingbird (Swift)"
aliases: ["Hummingbird Swift"]
summary: "Lightweight Swift server framework on SwiftNIO providing routing, middleware, and HTTP/2 and TLS support with a minimal dependency footprint."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "self-hosted"]
maintainer: {name: "Hummingbird Project", type: "community", url: "https://hummingbird.codes"}
external_ids: {github_repo: "hummingbird-project/hummingbird"}
links: {official_site: "https://hummingbird.codes", documentation: "https://docs.hummingbird.codes/2.0/documentation/hummingbird/", repository: "https://github.com/hummingbird-project/hummingbird", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "ios"]
languages: ["Swift"]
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
  latest_stable: "2.29.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-02-01'
    - major: '1'
      status: unknown
      released_at: '2023-02-08'
    - major: '2'
      status: current
      released_at: '2024-09-12'
fit:
  use_when:
    - {statement: "You want a lightweight Swift HTTP server on SwiftNIO with routing and middleware and few dependencies.", evidence_ids: ["ev-002"]}
    - {statement: "Your Swift service needs explicit control over encoding, middleware, TLS, or HTTP/2 behaviour.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want an integrated ORM, admin, or templating stack bundled with the framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not write Swift, so another server ecosystem fits the codebase better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hummingbird stays small and composable, traded against assembling persistence and app layers yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:swift", relation: "requires", status: "verified", conditions: "Hummingbird applications are written in Swift and built with SwiftPM on a SwiftNIO-based server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:valkey", relation: "works_with", status: "conditional", conditions: "The Hummingbird ecosystem documents adding Valkey/Redis support to a server with valkey-swift when caching is needed.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vapor"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "HummingbirdFluent integrates Hummingbird with Vapor FluentKit ORM."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Hummingbird is a network service framework: validate request bodies and headers, configure TLS and middleware deliberately, and keep SwiftPM dependencies patched."
evidence:
  - {id: "ev-001", claim: "Hummingbird is distributed under the Apache-2.0 license in the hummingbird-project/hummingbird repository on GitHub.", source_url: "https://github.com/hummingbird-project/hummingbird", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Hummingbird documentation describes a lightweight SwiftNIO-based server framework with router, middleware, encoding, TLS, and HTTP/2.", source_url: "https://docs.hummingbird.codes/2.0/documentation/hummingbird/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hummingbird-project/hummingbird release 2.29.0 confirms latest stable version 2.29.0.", source_url: "https://github.com/hummingbird-project/hummingbird/releases/tag/2.29.0", source_tier: "tier1_official_primary", version_scope: "2.29.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hummingbird-project/hummingbird releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/hummingbird-project/hummingbird/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hummingbird-project/hummingbird tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/hummingbird-project/hummingbird/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hummingbird README lists HummingbirdFluent as an integration with Vapor FluentKit ORM."
    source_url: "https://github.com/hummingbird-project/hummingbird/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Hummingbird releases."
  - "Supported Swift versions per Hummingbird release were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Swift"]
  rendering_or_execution_model: "SwiftNIO-based HTTP server framework with router, middleware, custom encoding, TLS, and HTTP/2"
  install_command: ".package(url: \"https://github.com/hummingbird-project/hummingbird.git\", from: \"2.0.0\") in Package.swift (see body)"
  routing_model: "router_closure_routing"
  deployment_targets: ["linux", "macos", "ios", "docker"]
  built_in_capabilities: ["routing", "middleware", "tls", "http2", "custom_encoding"]
  starter_cli: null
---

# Hummingbird (Swift)

## Overview
Hummingbird is a lightweight, flexible, modern server framework written in Swift and built on a SwiftNIO-based server implementation. It is designed to require the minimum number of dependencies while providing a router, middleware for processing requests and responses, custom encoding and decoding, and TLS and HTTP/2 support.


## When to use
- You want a lightweight Swift HTTP server on SwiftNIO with routing and middleware and few dependencies.
- Your Swift service needs explicit control over encoding, middleware, TLS, or HTTP/2 behaviour.

## When to avoid
- You want an integrated ORM, admin, or templating stack bundled with the framework.
- Your team does not write Swift, so another server ecosystem fits the codebase better.

## Installation and setup
Add Hummingbird to Package.swift, then build and run the package:

```swift
.package(url: "https://github.com/hummingbird-project/hummingbird.git", from: "2.0.0")
```

Then run `swift build` and `swift run`, or start from a Hummingbird template or example project.

## Configuration and usage
Create a router, register a route, and run the application service:

```swift
import Hummingbird
let router = Router()
router.get("hello") { _, _ -> String in
    "Hello"
}
let app = Application(
    router: router,
    configuration: .init(address: .hostname("127.0.0.1", port: 8080))
)
try await app.runService()
```

## Limitations and trade-offs
- Persistence, auth conventions, and templating are yours to compose from ecosystem packages.
- A minimal framework puts more architecture discipline on the application team.

## Security and trust
- Hummingbird is a network service framework: validate request bodies and headers, configure TLS and middleware deliberately, and keep SwiftPM dependencies patched.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Hummingbird 2 is the documented current major line in the official docs; pin the major and read upgrade notes before jumping versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Hummingbird is distributed under the Apache-2.0 license in the hummingbird-project/hummingbird repository on GitHub. | https://github.com/hummingbird-project/hummingbird | 2026-12-11 |
| `ev-002` | Official Hummingbird documentation describes a lightweight SwiftNIO-based server framework with router, middleware, encoding, TLS, and HTTP/2. | https://docs.hummingbird.codes/2.0/documentation/hummingbird/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Hummingbird releases. Supported Swift versions per Hummingbird release were not pinned in this revision.
