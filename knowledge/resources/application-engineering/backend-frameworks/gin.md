---
schema_version: 2.0.0
id: tech:gin
record_revision: 1
kind: framework
name: Gin
aliases:
- gin-gonic
- github.com/gin-gonic/gin
summary: High-performance Go HTTP web framework with a concise routing API, middleware chain, JSON binding, and template rendering for APIs and services.
primary_category: application-engineering
subcategory: backend-frameworks
tags:
- open-source
- go
- http-framework
- api-first
- routing
maintainer:
  name: Gin Contributors
  type: community
  url: https://gin-gonic.com
external_ids:
  purl: pkg:golang/github.com/gin-gonic/gin
  github_repo: gin-gonic/gin
  context7_id: /gin-gonic/gin
links:
  official_site: https://gin-gonic.com
  documentation: https://gin-gonic.com/docs/quickstart
  repository: https://github.com/gin-gonic/gin
  changelog: https://github.com/gin-gonic/gin/releases
  security_advisories: https://github.com/gin-gonic/gin/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source framework; no paid edition.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: Actively maintained; v1.12.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.12.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: '2026-02-28'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build a Go JSON API or microservice and want a small, fast router with middleware without a large framework structure.
    evidence_ids:
    - ev-002
  - statement: You need path parameters, route groups, and request binding with minimal boilerplate in Go.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want built-in dependency injection, OpenAPI generation, or an opinionated application framework; consider FastAPI or NestJS instead.
    evidence_ids:
    - ev-002
  - statement: You prefer programming directly against the standard library net/http handler model with no framework.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: 'Very fast and small, but deliberately minimal: validation, config, and OpenAPI are your own composition of libraries.'
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:go
  relation: requires
  source_version_range: '>=1.12'
  target_version_range: null
  conditions: Gin is a Go module and must be built with the Go toolchain.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:postgresql
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Gin services commonly pair with PostgreSQL through Go database drivers such as pgx.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:fastapi
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: FastAPI is the Python alternative when typed async APIs and automatic OpenAPI docs are priorities.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: Go
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: Gin handlers receive untrusted HTTP input; validate bound JSON, keep recovery middleware enabled, and pin the module version in go.mod.
evidence:
- id: ev-001
  claim: Gin v1.12.0 is published on GitHub by gin-gonic under the MIT License.
  source_url: https://github.com/gin-gonic/gin/releases/tag/v1.12.0
  source_tier: tier1_official_primary
  version_scope: 1.12.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: The official Gin site presents Gin as a high-performance Go web framework with a Martini-like API and structured middleware handling.
  source_url: https://gin-gonic.com/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The official Gin quickstart shows creating a router, binding JSON, and running the HTTP server with gin.Default and r.Run.
  source_url: https://gin-gonic.com/docs/quickstart
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- The minimum Go toolchain version required by Gin v1.12.0 should be confirmed in its go.mod before upgrading CI images.
spec:
  domain: http_api_backend
  primary_languages:
  - Go
  rendering_or_execution_model: Radix-tree HTTP router with handler chains and middleware
  install_command: go get github.com/gin-gonic/gin@v1.12.0
  routing_model: radix_tree_path_params_and_groups
  deployment_targets:
  - linux
  - macos
  - windows
  - containers
  - cloud
  built_in_capabilities:
  - json_binding_and_validation
  - middleware
  - routing_groups
  - file_upload
  - html_templates
  - logger_and_recovery
  starter_cli: null
---


# Gin

## Overview
Gin is an MIT-licensed Go web framework built around a fast radix-tree router. It provides route groups, path parameters, middleware chaining, JSON binding and validation, file upload handling, and HTML template rendering, while leaving persistence, configuration, and documentation to libraries you choose.

## When to use
- Go microservices and JSON APIs that need a fast, small router with middleware (logging, recovery, auth).
- Rewriting a hot HTTP path from a heavier framework where Gin's routing performance matters.
- Internal services where explicit handler code reads better than framework magic.

## When to avoid
- Greenfield APIs where you want automatic OpenAPI generation and dependency injection batteries included.
- Non-Go stacks; Gin only makes sense inside Go services.

## Installation and setup
Add the pinned Gin module to a Go service:

```bash
go mod init example.com/api
go get github.com/gin-gonic/gin@v1.12.0
```

## Configuration and usage
Define routes with `gin.Default()` (logger + recovery middleware) and bind JSON only after validation:

```go
package main

import "github.com/gin-gonic/gin"

func main() {
	r := gin.Default()
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})
	r.POST("/items", func(c *gin.Context) {
		var req struct {
			Name string `json:"name" binding:"required"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(400, gin.H{"error": err.Error()})
			return
		}
		c.JSON(201, gin.H{"name": req.Name})
	})
	_ = r.Run(":8080")
}
```
Group routes under shared middleware such as authentication:
```go
api := r.Group("/api", authMiddleware())
api.GET("/items/:id", getItem)
```

## Limitations and trade-offs
- Gin intentionally omits OpenAPI generation, DI, and config: budget time to wire those yourself (for example swaggo or viper).
- `binding` validation validates structs, not full JSON-Schema contracts; keep DTOs explicit at handler boundaries.
- Error handling is manual per handler; a panicking handler without recovery middleware can crash the process.

## Security and trust
- Never disable `gin.Recovery()` in production paths handling untrusted traffic.
- Limit request body sizes and timeouts at your server/proxy layer; Gin does not impose body limits by default for all binding paths.

## Version notes
- `v1.12.0` is the latest verified stable release as of 2026-12-11 (published 2026-02-28).
- Pin the exact module version in `go.mod`/`go.sum`; Gin handler signatures are stable within v1.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Gin v1.12.0 is published on GitHub by gin-gonic under the MIT License. | https://github.com/gin-gonic/gin/releases/tag/v1.12.0 | 2026-12-11 |
| `ev-002` | The official Gin site presents Gin as a high-performance Go web framework with a Martini-like API and structured middleware handling. | https://gin-gonic.com/ | 2026-12-11 |
| `ev-003` | The official Gin quickstart shows creating a router, binding JSON, and running the HTTP server with gin.Default and r.Run. | https://gin-gonic.com/docs/quickstart | 2026-12-11 |

**Unknowns:** The minimum Go toolchain version required by Gin v1.12.0 should be confirmed in its go.mod before upgrading CI images.
