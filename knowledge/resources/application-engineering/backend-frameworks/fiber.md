---
schema_version: "2.0.0"
id: "tech:fiber"
record_revision: 2
kind: "framework"
name: "Fiber"
aliases: ["Fiber Go", "GoFiber"]
summary: "Express-inspired Go web framework built on Fasthttp providing routing, middleware, and fast HTTP handlers with a familiar API."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework", "api-first", "performance", "routing"]
maintainer: {name: "Fiber Contributors", type: "community", url: "https://docs.gofiber.io"}
external_ids: {context7_id: "/gofiber/fiber", github_repo: "gofiber/fiber"}
links:
  official_site: "https://docs.gofiber.io"
  documentation: "https://docs.gofiber.io/api/"
  repository: "https://github.com/gofiber/fiber"
  changelog: "https://github.com/gofiber/fiber/releases"
  security_advisories: "https://github.com/gofiber/fiber/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go web framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Fiber v2 is widely deployed; check the docs for the current major before starting a project."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.8.0"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-02-22'
    - major: '2'
      status: unknown
      released_at: '2020-09-14'
    - major: '3'
      status: current
      released_at: '2026-02-02'
fit:
  use_when:
    - {statement: "You are building Go HTTP APIs and want an Express-style router and middleware chain on top of Fasthttp performance.", evidence_ids: ["ev-002"]}
    - {statement: "You need a lightweight Go service without adopting a full dependency-injection or MVC framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must use net/http-specific middleware, handlers, or tooling that assumes the standard library server types.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer standard-library-first Go services and do not want a Fasthttp-based request model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fiber's Fasthttp foundation delivers speed but differs from net/http handler types, so some standard middleware does not plug in directly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "works_with", conditions: "Fiber applications are written in Go and built with Go modules.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", conditions: "Fiber middleware and cache/session examples commonly integrate Redis-backed storage.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:echo"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Fiber and Echo are both Go HTTP frameworks with different routing and middleware designs."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]

  - target_id: "tech:express"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Fiber deliberately mirrors Express conventions in Go, while Express runs on Node.js."
    status: "conditional"
    evidence_ids: ["ev-006", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Place Fiber behind standard timeouts and limits, validate bodies explicitly, and keep Fasthttp and Fiber patched."
evidence:
  - id: "ev-001"
    claim: "Fiber is distributed under the MIT License in the gofiber/fiber repository."
    source_url: "https://github.com/gofiber/fiber"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Fiber documentation describes its Fasthttp-based routing, middleware, and application configuration."
    source_url: "https://docs.gofiber.io/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official gofiber/fiber release v3.8.0 confirms latest stable version 3.8.0 published 2026-12-14."
    source_url: https://github.com/gofiber/fiber/releases/tag/v3.8.0
    source_tier: "tier1_official_primary"
    version_scope: "3.8.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official gofiber/fiber releases publish the 3.x release history used for tracked majors."
    source_url: https://github.com/gofiber/fiber/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gofiber/fiber releases list the 3.x line as current."
    source_url: https://github.com/gofiber/fiber/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Fiber documentation describes Fiber as an Express-inspired web framework built on Fasthttp."
    source_url: https://docs.gofiber.io/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Express documentation describes Express as a minimal and flexible Node.js web framework."
    source_url: https://expressjs.com/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns: []
spec:
  domain: "http_web_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Fasthttp HTTP server with Express-style handler chain"
  install_command: "go get github.com/gofiber/fiber/v2"
  routing_model: "method_based_router_groups"
  deployment_targets: ["docker", "kubernetes", "cloud"]
  built_in_capabilities: ["routing", "middleware", "json_handling", "static_files", "websocket_support"]
---

# Fiber

## Overview
Fiber is a Go web framework inspired by Express, built on the Fasthttp server. It provides routing, groups, middleware, template and JSON helpers, and static file serving with a compact handler style, while persistence and business logic remain application responsibilities.

## When to use
- Go APIs and microservices where an Express-like API and Fasthttp throughput are attractive.
- Small-to-medium HTTP services that prefer explicit handlers over framework conventions.

## When to avoid
- Services that must reuse net/http middleware or depend on `http.Handler` interoperability throughout.
- Teams that want an opinionated full-stack framework with ORM, auth, and admin included.

## Installation and setup
Add Fiber with Go modules and run the app:

```bash
go mod init example.com/hello
go get github.com/gofiber/fiber/v2
go run .
```

## Configuration and usage
Create an app and register a route:

```go
package main

import "github.com/gofiber/fiber/v2"

func main() {
	app := fiber.New()
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{"ok": true})
	})
	_ = app.Listen(":3000")
}
```

## Limitations and trade-offs
- Fasthttp handler/context types differ from net/http, limiting direct reuse of standard middleware.
- Fiber does not include an ORM, migrations, or auth backend.

## Security and trust
- Set body limits, timeouts, and CORS explicitly; Fiber defaults are not a security policy.
- Patch Fiber and Fasthttp promptly and validate every decoded JSON body.

## Version notes
- Fiber v2 import paths remain widely used; confirm whether a new project should target the current major in the official docs.
- Pin Fiber in `go.mod`/`go.sum` and review middleware API changes on major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/gofiber/fiber | 2026-12-11 |
| `ev-002` | Official Fiber documentation | https://docs.gofiber.io/ | 2026-12-11 |

**Unknowns:** Exact latest Fiber major and patch version were not verified in this revision; check the official Fiber documentation.
