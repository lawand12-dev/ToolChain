---
schema_version: "2.0.0"
id: "tech:vapor"
record_revision: 2
kind: "framework"
name: "Vapor (Swift)"
aliases: ["Vapor"]
summary: "Server-side Swift web framework for building HTTP servers, APIs, and web backends with routing, middleware, Leaf templates, and Fluent ORM support."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "self-hosted"]
maintainer: {name: "Vapor", type: "community", url: "https://vapor.codes"}
external_ids: {github_repo: "vapor/vapor"}
links: {official_site: "https://vapor.codes", documentation: "https://docs.vapor.codes/", repository: "https://github.com/vapor/vapor", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos"]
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
  latest_stable: "5.0.0-beta.6"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2020-06-24"
fit:
  use_when:
    - {statement: "You want a typed Swift HTTP server or API and prefer SwiftNIO-backed routing with async/await handlers.", evidence_ids: ["ev-002"]}
    - {statement: "Your Swift backend needs database access through the Fluent ORM ecosystem rather than raw SQL everywhere.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team does not write Swift, so a Node.js, Python, or Go framework fits the existing codebase better.", evidence_ids: ["ev-002"]}
    - {statement: "You need a minimal router only and do not want Vapor's batteries around templates, auth, and ORM.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vapor gives a full Swift server stack, traded against Swift toolchain and Linux deployment discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:swift", relation: "requires", status: "verified", conditions: "Vapor applications are written in Swift and built with the Swift toolchain and SwiftPM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", status: "conditional", conditions: "Fluent drivers connect Vapor applications to PostgreSQL when the Postgres driver is added; the database itself is separate.", evidence_ids: ["ev-002"]}
  - target_id: "tech:redis"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vapor integrates with Redis through its documented Redis library built on RediStack."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Vapor is a network service framework: validate request input, keep secrets out of routes and logs, terminate TLS intentionally, and keep SwiftPM dependencies patched."
evidence:
  - {id: "ev-001", claim: "Vapor is distributed under the MIT License in the vapor/vapor repository on GitHub.", source_url: "https://github.com/vapor/vapor", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Vapor documentation describes Vapor as a Swift web framework for backends, web apps, APIs, and HTTP servers, with Fluent ecosystem packages.", source_url: "https://docs.vapor.codes/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vapor/vapor release tag 5.0.0-beta.6 confirms version 5.0.0-beta.6 recorded in this record.", source_url: "https://github.com/vapor/vapor/releases/tag/5.0.0-beta.6", source_tier: "tier1_official_primary", version_scope: "5.0.0-beta.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vapor/vapor releases page publishes the Vapor release history used for tracked majors."
    source_url: "https://github.com/vapor/vapor/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Vapor documentation describes its Redis library as an integration between Vapor and RediStack, the driver that communicates with Redis."
    source_url: "https://docs.vapor.codes/valkey/redis/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Vapor releases."
  - "Supported Swift versions and Vapor platform matrix per release were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Swift"]
  rendering_or_execution_model: "SwiftNIO-based HTTP server framework with routing, middleware, Leaf templating, and Fluent ORM ecosystem"
  install_command: ".package(url: \"https://github.com/vapor/vapor.git\", from: \"4.0.0\") in Package.swift (see body)"
  routing_model: "route_collection_and_closure_routing"
  deployment_targets: ["linux", "macos", "docker"]
  built_in_capabilities: ["routing", "middleware", "templating_leaf", "fluent_orm_ecosystem", "websockets"]
  starter_cli: "vapor new"
---

# Vapor (Swift)

## Overview
Vapor is a server-side Swift web framework for building backends, web apps, APIs, and HTTP servers in Swift. It builds on SwiftNIO and provides routing, middleware, request and response handling, Leaf templating, and an ecosystem that includes Fluent for database access.


## When to use
- You want a typed Swift HTTP server or API and prefer SwiftNIO-backed routing with async/await handlers.
- Your Swift backend needs database access through the Fluent ORM ecosystem rather than raw SQL everywhere.

## When to avoid
- Your team does not write Swift, so a Node.js, Python, or Go framework fits the existing codebase better.
- You need a minimal router only and do not want Vapor's batteries around templates, auth, and ORM.

## Installation and setup
Add Vapor to Package.swift, then build and run the package:

```swift
.package(url: "https://github.com/vapor/vapor.git", from: "4.0.0")
```

Then run `swift build` and `swift run`, or scaffold with `vapor new hello` where the CLI is available.

## Configuration and usage
Register a route and run the application:

```swift
import Vapor
var env = try Environment.detect()
try LoggingSystem.bootstrap(from: &env)
let app = Application(env)
defer { app.shutdown() }
app.get("hello") { req -> String in
    "Hello, Vapor"
}
try app.run()
```

## Limitations and trade-offs
- Server Swift tooling and hiring pool are smaller than mainstream web ecosystems.
- Fluent and Vapor majors move together; pin both and test upgrades explicitly.
- Linux deployment means owning Swift toolchain, container, and process operations.

## Security and trust
- Vapor is a network service framework: validate request input, keep secrets out of routes and logs, terminate TLS intentionally, and keep SwiftPM dependencies patched.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Vapor 4 is the current major line used with SwiftPM; pin the major and follow Vapor and Fluent upgrade guides before jumping versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Vapor is distributed under the MIT License in the vapor/vapor repository on GitHub. | https://github.com/vapor/vapor | 2026-12-11 |
| `ev-002` | Official Vapor documentation describes Vapor as a Swift web framework for backends, web apps, APIs, and HTTP servers, with Fluent ecosystem packages. | https://docs.vapor.codes/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Vapor releases. Supported Swift versions and Vapor platform matrix per release were not pinned in this revision.
