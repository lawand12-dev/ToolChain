---
schema_version: "2.0.0"
id: "tech:kitura"
record_revision: 2
kind: "framework"
name: "Kitura (Swift)"
aliases: ["Kitura"]
summary: "Community-run Swift web framework and HTTP server for web services and REST APIs, with routing, Codable support, middleware, and TLS."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "self-hosted"]
maintainer: {name: "Kitura community", type: "community", url: "https://www.kitura.dev"}
external_ids: {github_repo: "Kitura/Kitura"}
links: {official_site: "https://www.kitura.dev", documentation: "https://www.kitura.dev/learn", repository: "https://github.com/Kitura/Kitura", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos"]
languages: ["Swift"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Community-run after its IBM handover per kitura.dev; no archived banner was observed on the official GitHub repository in this revision, and release cadence was not pinned."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-02-22'
    - major: '1'
      status: eol
      released_at: '2016-09-22'
      snapshot_path: "knowledge/versions/tech-kitura/1.md"
      migration_url: "https://api.github.com/repos/Kitura/Kitura/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2017-10-27'
      snapshot_path: "knowledge/versions/tech-kitura/2.md"
      migration_url: "https://api.github.com/repos/Kitura/Kitura/releases?per_page=100&page=1"
    - major: '3'
      status: current
      released_at: '2022-09-18'
fit:
  use_when:
    - {statement: "You inherited or deliberately choose a Kitura Swift service and need routing, Codable routes, and middleware.", evidence_ids: ["ev-002"]}
    - {statement: "Your existing Kitura packages already provide the database or OpenAPI integrations you depend on.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Swift backend and want the most actively developed server framework.", evidence_ids: ["ev-003"]}
    - {statement: "Your team does not write Swift, so another server ecosystem fits the codebase better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kitura preserves a mature Swift service codebase, traded against community-only maintenance and an older ecosystem.", evidence_ids: ["ev-003"]}
relationships:
  - {target_id: "tech:swift", relation: "requires", status: "verified", conditions: "Kitura applications are written in Swift and built as Swift packages for macOS or Linux servers.", evidence_ids: ["ev-002"]}
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "conditional", conditions: "Kitura's site describes building REST APIs with support for databases, WebSockets, OpenAPI, and more through its package ecosystem.", evidence_ids: ["ev-002"]}
  - target_id: "tech:swiftpm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kitura tutorial creates the project with Swift Package Manager and adds Kitura as a Package.swift dependency."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Kitura is a network service framework: validate request input, enable TLS deliberately, review middleware, and patch SwiftPM dependencies and the Swift toolchain."
evidence:
  - {id: "ev-001", claim: "Kitura is distributed under the Apache-2.0 license in the Kitura/Kitura repository on GitHub.", source_url: "https://github.com/Kitura/Kitura", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Kitura site and repository describe a Swift web framework and HTTP server for web services and REST APIs with routing and middleware.", source_url: "https://www.kitura.dev", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Kitura.dev states Kitura is now a community run project and links the community handover discussion, with no archived banner observed on GitHub.", source_url: "https://www.kitura.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-004", claim: "Official Kitura/Kitura release 3.0.0 confirms latest stable version 3.0.0.", source_url: "https://github.com/Kitura/Kitura/releases/tag/3.0.0", source_tier: "tier1_official_primary", version_scope: "3.0.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Kitura/Kitura releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/Kitura/Kitura/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kitura/Kitura releases page lists versioned releases."
    source_url: "https://github.com/Kitura/Kitura/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Kitura Hello World tutorial initializes the project with swift package init, notes Swift Package Manager (SPM) creates a Swift project stub, and adds Kitura to Package.swift dependencies."
    source_url: "https://www.kitura.dev/docs/getting-started/hello-world/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version and release cadence were not verified in this revision; check official Kitura releases."
  - "Supported Swift versions per Kitura release were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Swift"]
  rendering_or_execution_model: "Swift HTTP server framework with URL and Codable routing, pluggable middleware, static files, and TLS"
  install_command: ".package(url: \"https://github.com/Kitura/Kitura.git\", from: \"2.0.0\") in Package.swift (see body)"
  routing_model: "router_closure_and_codable_routing"
  deployment_targets: ["linux", "macos", "docker"]
  built_in_capabilities: ["routing", "codable_routing", "middleware", "static_files", "tls", "fastcgi"]
  starter_cli: null
---

# Kitura (Swift)

## Overview
Kitura is a web framework and web server created for web services written in Swift. It provides URL routing including Codable routing, URL parameters, static file serving, FastCGI support, SSL/TLS support, and pluggable middleware, with SwiftNIO as the default network engine via Kitura-NIO.

Kitura is now a community run project after its IBM handover. No archived banner was observed on the official GitHub repository in this revision, so this record uses maintenance rather than archived wording.

## When to use
- You inherited or deliberately choose a Kitura Swift service and need routing, Codable routes, and middleware.
- Your existing Kitura packages already provide the database or OpenAPI integrations you depend on.

## When to avoid
- You are starting a new Swift backend and want the most actively developed server framework.
- Your team does not write Swift, so another server ecosystem fits the codebase better.

## Installation and setup
Add Kitura to Package.swift, then build and run the package:

```swift
.package(url: "https://github.com/Kitura/Kitura.git", from: "2.0.0")
```

Then run `swift build` and `swift run` (most Kitura packages require at least Swift 5.2, per the repository notes).

## Configuration and usage
Register a route on a Router and start the server:

```swift
import Kitura
let router = Router()
router.get("/hello") { _, response, next in
    try response.status(.OK).send("Hello, Kitura").end()
    next()
}
Kitura.addServer(to: router)
Kitura.run()
```

## Limitations and trade-offs
- Community-only maintenance means slower fixes and fewer new features than actively developed alternatives.

## Security and trust
- Kitura is a network service framework: validate request input, enable TLS deliberately, review middleware, and patch SwiftPM dependencies and the Swift toolchain.
- License claims are evidenced by ev-001; product claims are evidenced by ev-002 and status wording by ev-003.

## Version notes
- Kitura 2.x packages track Swift 5.2 and later; pin package versions and test Swift toolchain upgrades in staging.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Kitura is distributed under the Apache-2.0 license in the Kitura/Kitura repository on GitHub. | https://github.com/Kitura/Kitura | 2026-12-11 |
| `ev-002` | The official Kitura site and repository describe a Swift web framework and HTTP server for web services and REST APIs with routing and middleware. | https://www.kitura.dev | 2026-12-11 |
| `ev-003` | Kitura.dev states Kitura is now a community run project and links the community handover discussion, with no archived banner observed on GitHub. | https://www.kitura.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version and release cadence were not verified in this revision; check official Kitura releases. Supported Swift versions per Kitura release were not pinned in this revision.
