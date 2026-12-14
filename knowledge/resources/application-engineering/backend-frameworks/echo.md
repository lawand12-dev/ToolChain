---
schema_version: "2.0.0"
id: "tech:echo"
record_revision: 1
kind: "framework"
name: "Echo (Go)"
aliases: ["Echo", "LabStack Echo"]
summary: "High-performance minimalist Go web framework providing routing, middleware, and rendering helpers for building HTTP APIs and services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework", "api-first", "performance"]
maintainer: {name: "LabStack", type: "company", url: "https://echo.labstack.com"}
external_ids: {context7_id: "/labstack/echo", github_repo: "labstack/echo"}
links: {official_site: "https://echo.labstack.com", documentation: "https://echo.labstack.com/docs/quick-start", repository: "https://github.com/labstack/echo", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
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
  latest_stable: "5.5.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-04-01'
    - major: '1'
      status: eol
      released_at: '2015-06-22'
      snapshot_path: "knowledge/versions/tech-echo/1.md"
      migration_url: "https://api.github.com/repos/labstack/echo/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2016-06-08'
      snapshot_path: "knowledge/versions/tech-echo/2.md"
      migration_url: "https://api.github.com/repos/labstack/echo/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2016-11-15'
      snapshot_path: "knowledge/versions/tech-echo/3.md"
      migration_url: "https://api.github.com/repos/labstack/echo/releases?per_page=100&page=1"
    - major: '4'
      status: unknown
      released_at: '2019-01-30'
    - major: '5'
      status: current
      released_at: '2026-01-18'
fit:
  use_when:
    - {statement: "You build Go HTTP services and want fast routing with middleware you plug in yourself.", evidence_ids: ["ev-002"]}
    - {statement: "You need JSON APIs, static files, templates, and WebSockets from a lightweight framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a full-stack opinionated framework with ORM/auth scaffolding built in.", evidence_ids: ["ev-002"]}
    - {statement: "Your service is pure gRPC-internal and HTTP routing is not the bottleneck.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Echo stays minimal and fast; app structure, validation choices, and DI patterns remain yours.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Echo is a Go web framework imported as github.com/labstack/echo/v4.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin and Echo are both minimalist Go HTTP frameworks with different middleware/routing styles.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate and bind input deliberately, add timeouts/rate limiting middleware, and keep Go and Echo patched (govulncheck)."
evidence:
  - {id: "ev-001", claim: "Echo is distributed under the MIT License in the labstack/echo repository on GitHub.", source_url: "https://github.com/labstack/echo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Echo quick-start documentation covers routing, handlers, middleware, and starting a server.", source_url: "https://echo.labstack.com/docs/quick-start", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms labstack/echo latest stable version 5.5.0 (accessed 2026-12-12).","source_url":"https://github.com/labstack/echo/releases/tag/v5.5.0","source_tier":"tier2_registry_advisory","version_scope":"5.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:echo: versions.tracked_majors (source: https://github.com/labstack/echo/releases).'
    source_url: https://github.com/labstack/echo/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/labstack/echo/releases?per_page=100&page=1). github releases labstack/echo: major 0 last tag v0.0.16 published 2015-05-23; major 2 first tag v2…'
    source_url: https://api.github.com/repos/labstack/echo/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Echo releases."
spec:
  domain: "http_api"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Go HTTP server (net/http) with Echo routing and middleware chain"
  install_command: "go get github.com/labstack/echo/v4"
  routing_model: "radix_tree_router"
  deployment_targets: ["linux_binary", "docker", "cloud"]
  built_in_capabilities: ["middleware", "templating", "static_files", "websockets"]
  starter_cli: null
---

# Echo (Go)

## Overview
Echo is a minimalist, high-performance Go web framework by LabStack. It builds on net/http with a fast router, a middleware ecosystem, and helpers for JSON, templates, static files, and WebSockets.

## When to use
- Go HTTP APIs and services with explicit middleware composition.
- Teams wanting low framework overhead over stdlib net/http.

## When to avoid
- Apps needing built-in ORM, auth scaffolding, or full-stack conventions.
- Pure internal gRPC services with no HTTP surface.

## Installation and setup
```bash
go get github.com/labstack/echo/v4
```

## Configuration and usage
A minimal Echo server:

```go
package main

import (
	"net/http"

	"github.com/labstack/echo/v4"
)

func main() {
	e := echo.New()
	e.GET("/", func(c echo.Context) error {
		return c.String(http.StatusOK, "Hello from Echo")
	})
	e.Logger.Fatal(e.Start(":3000"))
}
```

## Limitations and trade-offs
- Echo stays minimal and fast; app structure, validation choices, and DI patterns remain yours.
- Minimalism leaves validation, config, and structure to your choices.
- Middleware quality varies across the ecosystem; pin versions.

## Security and trust
- Validate and bind input deliberately, add timeouts/rate limiting middleware, and keep Go and Echo patched (govulncheck).
- Bind/validate input explicitly, set server timeouts, and run govulncheck in CI.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Echo versions semantically on the v4 line; check migration notes on majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Echo is distributed under the MIT License in the labstack/echo repository on GitHub. | https://github.com/labstack/echo/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Echo quick-start documentation covers routing, handlers, middleware, and starting a server. | https://echo.labstack.com/docs/quick-start | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Echo releases.
