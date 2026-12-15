---
schema_version: "2.0.0"
id: "tech:beego"
record_revision: 2
kind: "framework"
name: "Beego (Go)"
aliases: ["Beego"]
summary: "Go web framework providing MVC routing, REST controllers, ORM, caching, session handling, and configuration for full-stack web applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework", "fullstack", "api-first", "orm"]
maintainer: {name: "Beego contributors", type: "community", url: "https://beego.vip"}
external_ids: {github_repo: "beego/beego"}
links: {official_site: "https://beego.vip", documentation: "https://github.com/beego/beego/blob/HEAD/README.md", repository: "https://github.com/beego/beego", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Beego releases are infrequent; check upstream activity and Go version support before new services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.3.10"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2017-05-19"
    - major: '2'
      status: current
      released_at: "2020-12-14"
fit:
  use_when:
    - {statement: "You build Go web applications and want an all-in-one framework with controllers, ORM, cache, and sessions.", evidence_ids: ["ev-002"]}
    - {statement: "You need annotation-driven routing and RESTful controllers in a single framework package.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need only HTTP routing and middleware; a smaller router keeps the dependency surface lower.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer modern Go module practices and active releases over a mature framework's conventions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Beego covers backend concerns broadly, traded against framework-specific ORM and controller conventions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Beego applications are Go programs using the beego module and its web server packages.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin focuses on routing and middleware; Beego adds MVC controllers, ORM, caching, and sessions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:echo", relation: "alternative_to", status: "conditional", conditions: "Both are Go web frameworks; Beego adds MVC controllers, ORM, caching, and sessions beyond routing.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Beego servers expose HTTP endpoints and database-backed ORM paths: validate controller inputs, parameterise queries through the ORM, and patch Beego dependencies."
evidence:
  - {id: "ev-001", claim: "Beego is distributed under the Apache License 2.0 in the beego/beego repository.", source_url: "https://github.com/beego/beego", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Beego site and repository describe an MVC web framework with routing, controllers, ORM, cache, and session support for Go.", source_url: "https://beego.vip", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official beego/beego release v2.3.10 publishes Beego version 2.3.10.", "source_url": "https://github.com/beego/beego/releases/tag/v2.3.10", "source_tier": "tier1_official_primary", "version_scope": "2.3.10", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official beego/beego releases page publishes the Beego release history used for tracked majors."
    source_url: "https://github.com/beego/beego/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Beego releases."
  - "Beego v1 to v2 migration specifics were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Go MVC request-response with annotation routing, REST controllers, ORM, and templates"
  install_command: "go get github.com/beego/beego/v2"
  routing_model: "annotation_and_controller_routing"
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["routing", "rest_controllers", "orm", "caching", "sessions", "templating"]
---

# Beego (Go)

## Overview
Beego is a Go web framework following the model-view-controller pattern. It provides annotation-driven URL routing, RESTful controllers, an ORM, caching, session handling, configuration, and template rendering in one package set.

It targets complete web applications and APIs rather than acting as a router-only library.

## When to use
- You build Go web applications and want an all-in-one framework with controllers, ORM, cache, and sessions.
- You need annotation-driven routing and RESTful controllers in a single framework package.

## When to avoid
- You need only HTTP routing and middleware; a smaller router keeps the dependency surface lower.
- You prefer modern Go module practices and active releases over a mature framework's conventions.

## Installation and setup
```bash
go get github.com/beego/beego/v2
```

## Configuration and usage
Register a Beego controller route and run the built-in server:

```go
package main
import "github.com/beego/beego/v2/server/web"
type MainController struct { web.Controller }
func (c *MainController) Get() { c.Ctx.WriteString("Hello from Beego") }
func main() {
	web.Router("/", &MainController{})
	web.Run()
}
```

## Limitations and trade-offs
- Controller, ORM, and routing conventions are Beego-specific and shape the whole backend.
- Release cadence is slower than newer Go routers; pin the v2 line and test Go upgrades.
- Bundled ORM and cache choices may not match teams standardising on sqlc or external services.

## Security and trust
- Beego servers expose HTTP endpoints and database-backed ORM paths: validate controller inputs, parameterise queries through the ORM, and patch Beego dependencies.
- Keep ORM queries parameterised, protect session cookies, and put TLS termination in front of production instances.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Beego versions semantically on the v2 line; pin the module version because routing and controller APIs changed between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Beego is distributed under the Apache License 2.0 in the beego/beego repository. | https://github.com/beego/beego | 2026-12-11 |
| `ev-002` | The official Beego site and repository describe an MVC web framework with routing, controllers, ORM, cache, and session support for Go. | https://beego.vip | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Beego releases. Beego v1 to v2 migration specifics were not pinned in this revision.
