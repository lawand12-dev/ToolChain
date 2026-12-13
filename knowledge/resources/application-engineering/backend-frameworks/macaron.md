---
schema_version: "2.0.0"
id: "tech:macaron"
record_revision: 1
kind: "framework"
name: "Macaron (Go)"
aliases: []
summary: "Modular Go web framework inspired by Martini, providing middleware, routing, template rendering, and pluggable services for HTTP applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework", "extensible"]
maintainer: {name: "Macaron contributors", type: "community", url: "https://github.com/go-macaron/macaron"}
external_ids: {github_repo: "go-macaron/macaron"}
links: {official_site: null, documentation: "https://go-macaron.com", repository: "https://github.com/go-macaron/macaron", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Macaron is in maintenance mode; check upstream activity before starting new services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.5.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2020-02-25"
fit:
  use_when:
    - {statement: "You build Go HTTP services and want Martini-style dependency injection with modular middleware services.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer composing rendering, sessions, and validation as Macaron modules around a small core.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a router with current releases and a large ecosystem; maintained routers such as Gin fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You want a full-stack MVC framework with ORM and scaffolding built in.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Macaron's modular dependency injection is flexible, traded against smaller ecosystem and release activity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Macaron applications are Go programs using macaron.Classic or macaron.New with middleware handlers.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin provides a radix-tree router with handler chains; Macaron provides Martini-style handler injection and module services.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Macaron runs HTTP middleware in process: validate injected handler inputs, keep module dependencies patched, and terminate TLS in production."
evidence:
  - {id: "ev-001", claim: "Macaron is distributed under the MIT License in the go-macaron/macaron repository.", source_url: "https://github.com/go-macaron/macaron", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Macaron repository describes a modular web framework with dependency injection, middleware, routing, and render, session, and validation modules.", source_url: "https://github.com/go-macaron/macaron", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms go-macaron/macaron latest stable version 1.5.1 (accessed 2026-12-12).","source_url":"https://github.com/go-macaron/macaron/releases/tag/v1.5.1","source_tier":"tier2_registry_advisory","version_scope":"1.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:macaron: links.documentation (source: https://github.com/go-macaron/macaron).'
    source_url: https://github.com/go-macaron/macaron
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:macaron: versions.tracked_majors (source: https://github.com/go-macaron/macaron/releases).'
    source_url: https://github.com/go-macaron/macaron/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Macaron releases."
  - "Current release cadence and supported Go versions were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Go HTTP server with Martini-style dependency-injected handlers and middleware modules"
  install_command: "go get github.com/go-macaron/macaron"
  routing_model: "pattern_routing_with_middleware"
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["routing", "dependency_injection", "middleware", "templating_modules"]
---

# Macaron (Go)

## Overview
Macaron is a modular Go web framework in the Martini tradition. Handlers receive injected dependencies, and features such as rendering, sessions, caching, and validation are added as modules around a small core.

It suits teams that want explicit middleware composition without adopting a full-stack MVC framework.

## When to use
- You build Go HTTP services and want Martini-style dependency injection with modular middleware services.
- You prefer composing rendering, sessions, and validation as Macaron modules around a small core.

## When to avoid
- You need a router with current releases and a large ecosystem; maintained routers such as Gin fit better.
- You want a full-stack MVC framework with ORM and scaffolding built in.

## Installation and setup
```bash
go get github.com/go-macaron/macaron
```

## Configuration and usage
Create a Classic Macaron instance and register a route:

```go
package main
import "github.com/go-macaron/macaron"

func main() {
	m := macaron.Classic()
	m.Get("/", func() string {
		return "Hello from Macaron"
	})
	m.Run()
}
```

## Limitations and trade-offs
- Dependency-injected handlers are idiomatic Macaron but unfamiliar to teams from router-first frameworks.
- The module ecosystem is smaller than Gin or Echo middleware ecosystems.
- Release activity is maintenance-level; evaluate upstream health before new services.

## Security and trust
- Macaron runs HTTP middleware in process: validate injected handler inputs, keep module dependencies patched, and terminate TLS in production.
- Treat every Macaron module as trusted in-process code and pin module versions in go.mod.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Macaron versions semantically; pin the module and each service module version in go.mod.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Macaron is distributed under the MIT License in the go-macaron/macaron repository. | https://github.com/go-macaron/macaron | 2026-12-11 |
| `ev-002` | The Macaron repository describes a modular web framework with dependency injection, middleware, routing, and render, session, and validation modules. | https://github.com/go-macaron/macaron | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Macaron releases. Current release cadence and supported Go versions were not pinned in this revision.
