---
schema_version: "2.0.0"
id: "tech:revel"
record_revision: 2
kind: "framework"
name: "Revel (Go)"
aliases: ["Revel"]
summary: "High-productivity full-stack Go web framework providing routing, templating, validation, sessions, caching, jobs, and testing in one opinionated stack."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework", "fullstack", "ssr"]
maintainer: {name: "Revel contributors", type: "community", url: "https://revel.github.io"}
external_ids: {github_repo: "revel/revel"}
links: {official_site: "https://revel.github.io", documentation: "https://revel.github.io/manual/", repository: "https://github.com/revel/revel", changelog: null, pricing: null, security_advisories: null}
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
  note: "Revel is in maintenance mode; check upstream release activity before starting new services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-09-16'
    - major: '1'
      status: current
      released_at: '2020-07-12'
fit:
  use_when:
    - {statement: "You build complete Go web applications and want routing, templating, sessions, validation, and jobs from one framework.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer an opinionated full-stack structure with controllers, filters, and reverse routing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need only a fast router and middleware chain; a minimal router such as Gin fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You are starting a service where low upstream activity is a sufficient reason to choose an actively released framework.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Revel bundles many concerns coherently, traded against framework lock-in and infrequent releases.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Revel applications are Go programs built with Go modules and the Revel CLI.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin provides a minimal HTTP router and middleware; Revel provides a full-stack MVC framework with templating and sessions.", evidence_ids: ["ev-002"]}
  - target_id: "tech:echo"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Revel is a full-stack Go MVC framework while Echo is a lightweight Go HTTP framework and router."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Revel servers listen on network sockets and render templates: validate inputs, escape template output, keep sessions protected, and patch Revel and dependencies."
evidence:
  - {id: "ev-001", claim: "Revel is distributed under the MIT License in the revel/revel repository.", source_url: "https://github.com/revel/revel/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Revel site describes routing, parameter parsing, validation, sessions, templating, caching, jobs, testing, and filters as middleware.", source_url: "https://revel.github.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official revel/revel release v1.1.0 confirms version 1.1.0 in this record.", source_url: "https://github.com/revel/revel/releases/tag/v1.1.0", source_tier: "tier1_official_primary", version_scope: "1.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official revel/revel releases page publishes the Revel release history used for tracked majors."
    source_url: "https://github.com/revel/revel/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official revel/revel releases page lists versioned Revel releases with publication dates."
    source_url: "https://github.com/revel/revel/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Echo site describes Echo as a high-performance, minimalist Go web framework."
    source_url: "https://echo.labstack.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Revel releases."
  - "Current supported Go versions for Revel releases were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Go request-response MVC with composable filters, templating, sessions, and caching"
  install_command: "go install github.com/revel/cmd/revel@latest"
  routing_model: "declarative_controller_routing"
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["routing", "templating", "validation", "sessions", "caching", "jobs", "testing"]
  starter_cli: "revel run"
---

# Revel (Go)

## Overview
Revel is a high-productivity, full-stack web framework for Go. Controllers handle requests through composable filters, with built-in routing and reverse routing, parameter parsing, validation, session and flash handling, templating, caching, job running, testing, and internationalisation.

Its opinionated structure suits complete website backends, at the cost of adopting Revel conventions across the application.

## When to use
- You build complete Go web applications and want routing, templating, sessions, validation, and jobs from one framework.
- You prefer an opinionated full-stack structure with controllers, filters, and reverse routing.

## When to avoid
- You need only a fast router and middleware chain; a minimal router such as Gin fits better.
- You are starting a service where low upstream activity is a sufficient reason to choose an actively released framework.

## Installation and setup
```bash
go install github.com/revel/cmd/revel@latest
```

## Configuration and usage
Define a Revel controller action that renders text:

```go
package controllers
import "github.com/revel/revel"

type Hello struct {
	*revel.Controller
}

func (c Hello) Index() revel.Result {
	return c.RenderText("Hello from Revel")
}
```

## Limitations and trade-offs
- Revel takes opinions on project layout, filters, and templating; leaving the stack later is a rewrite.
- Release activity is infrequent compared with actively developed Go routers, so pin versions and test upgrades.
- Full-stack convenience means operational concern (sessions, cache, jobs) ships even for small APIs.

## Security and trust
- Revel servers listen on network sockets and render templates: validate inputs, escape template output, keep sessions protected, and patch Revel and dependencies.
- Authenticate administrative routes, protect session cookies, and serve production traffic behind TLS.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Revel versions semantically on the 1.x line; pin compatible Go and Revel versions and test template and filter changes per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Revel is distributed under the MIT License in the revel/revel repository. | https://github.com/revel/revel/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The official Revel site describes routing, parameter parsing, validation, sessions, templating, caching, jobs, testing, and filters as middleware. | https://revel.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Revel releases. Current supported Go versions for Revel releases were not pinned in this revision.
