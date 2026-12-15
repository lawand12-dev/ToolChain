---
schema_version: "2.0.0"
id: "tech:martini"
record_revision: 2
kind: "framework"
name: "Martini (Go)"
aliases: []
summary: "Minimal Go web framework using dependency-injected handlers and middleware, whose upstream repository is archived and no longer developed."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework"]
maintainer: {name: "Martini contributors", type: "community", url: "https://github.com/go-martini/martini"}
external_ids: {github_repo: "go-martini/martini"}
links: {official_site: null, documentation: "https://github.com/go-martini/martini/blob/HEAD/README.md", repository: "https://github.com/go-martini/martini", changelog: null, pricing: null, security_advisories: null}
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
  state: "archived"
  replaced_by: null
  note: "The upstream go-martini/martini repository is archived; do not start new services on Martini."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2013-12-05"
    - major: '1'
      status: current
      released_at: "2014-05-19"
fit:
  use_when:
    - {statement: "You must maintain an existing Martini service and need its handler-injection and middleware model documented.", evidence_ids: ["ev-002"]}
    - {statement: "You are migrating a Martini application and need to understand its Classic server and route handlers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Go service; the archived upstream gets no fixes and maintained alternatives exist.", evidence_ids: ["ev-002"]}
    - {statement: "Your service needs current Go version support, security fixes, or an active middleware ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Martini's injection model influenced later Go frameworks, traded against abandoned upstream maintenance.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Martini applications are Go programs using martini.Classic with injected handler parameters.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin is an actively maintained Go router; Martini's upstream repository is archived, so new services should prefer maintained frameworks.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:echo", relation: "alternative_to", status: "conditional", conditions: "Martini and Echo are Go web frameworks, with Martini emphasizing dependency injection and middleware composition.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Martini is archived upstream: existing services should pin vetted dependencies, plan migration to a maintained framework, and apply compensating network controls."
evidence:
  - {id: "ev-001", claim: "Martini is distributed under the MIT License in the go-martini/martini repository.", source_url: "https://github.com/go-martini/martini", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Martini repository presents martini.Classic, dependency-injected handlers, and composable middleware for Go web applications.", source_url: "https://github.com/go-martini/martini", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official go-martini/martini release v1.0 confirms latest stable version 1.0.","source_url":"https://github.com/go-martini/martini/releases/tag/v1.0","source_tier":"tier1_official_primary","version_scope":"1.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official go-martini/martini releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/go-martini/martini/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the archived repository tags."
  - "No supported Go version or security-fix policy exists for the archived upstream; verify compatibility before reuse."
spec:
  domain: "http_web_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Go HTTP server with dependency-injected handlers and middleware chain"
  install_command: "go get github.com/go-martini/martini"
  routing_model: "pattern_routing_with_middleware"
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["routing", "dependency_injection", "middleware"]
---

# Martini (Go)

## Overview
Martini is a minimal Go web framework that popularised dependency-injected handler functions and composable middleware. Classic() bundles the logger, recovery, and static handlers for quick servers.

The upstream repository is archived. This record documents Martini honestly for maintaining or migrating existing services, not for new adoption.

## When to use
- You must maintain an existing Martini service and need its handler-injection and middleware model documented.
- You are migrating a Martini application and need to understand its Classic server and route handlers.

## When to avoid
- You are starting a new Go service; the archived upstream gets no fixes and maintained alternatives exist.
- Your service needs current Go version support, security fixes, or an active middleware ecosystem.

## Installation and setup
```bash
go get github.com/go-martini/martini
```

## Configuration and usage
The historical Martini pattern: Classic server plus an injected route handler:

```go
package main
import "github.com/go-martini/martini"

func main() {
	m := martini.Classic()
	m.Get("/", func() string {
		return "Hello from Martini"
	})
	m.Run()
}
```

## Limitations and trade-offs
- Upstream is archived: no bug fixes, Go upgrades, or security patches should be expected.
- Handler injection by reflection-style parameters differs from current Go router conventions.
- Existing services carry migration debt toward maintained frameworks such as Gin or Echo.

## Security and trust
- Martini is archived upstream: existing services should pin vetted dependencies, plan migration to a maintained framework, and apply compensating network controls.
- Do not expose new Martini services publicly without a migration plan and compensating controls.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Martini is unmaintained upstream; pin the exact historical version only when maintaining legacy services.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Martini is distributed under the MIT License in the go-martini/martini repository. | https://github.com/go-martini/martini | 2026-12-11 |
| `ev-002` | The Martini repository presents martini.Classic, dependency-injected handlers, and composable middleware for Go web applications. | https://github.com/go-martini/martini | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the archived repository tags. No supported Go version or security-fix policy exists for the archived upstream; verify compatibility before reuse.
