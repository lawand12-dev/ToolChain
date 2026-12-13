---
schema_version: "2.0.0"
id: "tech:goa"
record_revision: 1
kind: "framework"
name: "Goa (Go)"
aliases: ["Goa", "goa.design"]
summary: "Design-first Go framework that generates HTTP and gRPC servers, clients, and OpenAPI specifications from a single declarative API design."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "typed", "http-framework", "api-first", "open-standard"]
maintainer: {name: "Goa contributors", type: "community", url: "https://goa.design"}
external_ids: {github_repo: "goadesign/goa"}
links: {official_site: "https://goa.design", documentation: null, repository: "https://github.com/goadesign/goa", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go framework in goadesign/goa."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Goa v3 is the current design line; pin goa, codegen, and generated service versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.37.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2022-10-11"
fit:
  use_when:
    - {statement: "You build Go APIs design-first and want generated HTTP/gRPC servers, clients, and OpenAPI from one declarative design.", evidence_ids: ["ev-002"]}
    - {statement: "Your API contract must stay consistent across transport, documentation, and generated SDK surfaces.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a minimal hand-written Go HTTP router with no code generation step.", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not write Go or does not want to maintain a Goa design DSL.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Goa guarantees design-to-code consistency, traded against a code generation step and DSL learning curve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Goa designs and generated services are written in Go and built with the Go toolchain.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grpc", relation: "works_with", status: "conditional", conditions: "Goa generates gRPC transports from the same design used for HTTP services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin is a hand-written Go HTTP router framework; Goa is design-first code generation for HTTP and gRPC.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_listen", "filesystem_access"]
  trust_notes: "Generated Goa services are server code: review regenerated code before deploying, keep credentials in environment config, and pin goa.design module versions."
evidence:
  - {id: "ev-001", claim: "Goa is distributed under the MIT License in the goadesign/goa repository on GitHub.", source_url: "https://github.com/goadesign/goa", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Goa documentation describes a design-first framework generating HTTP and gRPC servers and clients plus OpenAPI specifications from a Go DSL design.", source_url: "https://goa.design/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms goadesign/goa latest stable version 3.37.0 (accessed 2026-12-12).","source_url":"https://github.com/goadesign/goa/releases/tag/v3.37.0","source_tier":"tier2_registry_advisory","version_scope":"3.37.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:goa: versions.tracked_majors (source: https://github.com/goadesign/goa/releases).'
    source_url: https://github.com/goadesign/goa/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable goa.design patch version was not verified in this revision; check official Goa releases."
  - "Exact generated transport and plugin set for the current release was not pinned in this revision."
spec:
  domain: "design_first_http_api_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Design-first code generation producing Go HTTP and gRPC services, clients, and OpenAPI specifications"
  install_command: "go install goa.design/goa/v3/cmd/goa@latest"
  routing_model: "generated_from_design_dsl"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["service_design_dsl", "http_generation", "grpc_generation", "openapi_generation", "client_generation"]
  starter_cli: "goa gen <design-package>"
---

# Goa (Go)

## Overview
Goa is a design-first framework for building APIs in Go.
Engineers describe services, endpoints, payloads, and errors in a Go DSL.
The `goa` tool generates HTTP and gRPC servers and clients from that design.
It also emits an OpenAPI specification for documentation and tooling.
You implement business logic against the generated service interfaces.

## When to use
- Go APIs where the contract must drive every transport consistently.
- Microservices exposing both HTTP and gRPC from one design.
- Teams wanting generated clients and OpenAPI docs kept in sync.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Minimal Go HTTP services with no code generation budget.
- Teams that prefer hand-written handlers in a router framework.
- Non-Go backends, or products needing a full application framework.
- Quick prototypes where a DSL design step is pure overhead.

## Installation and setup
Install the Goa CLI and module packages with Go:

```bash
go install goa.design/goa/v3/cmd/goa@latest
go get goa.design/goa/v3
```

## Configuration and usage
Design a service, generate code, then implement the service:

```go
package design

import (
	. "goa.design/goa/v3/expr"
	. "goa.design/goa/v3/http/dsl"
)

var _ = Service("calc", func() {
	Method("add", func() {
		Payload(func() {
			Field("a", Int, "first operand")
			Field("b", Int, "second operand")
			Required("a", "b")
		})
		Result(Int)
		HTTP(func() {
			GET("/add/{a}/{b}")
		})
	})
})
var _ = API("calc", func() { Server("calc") })
```

Regenerate after design changes and wire the generated handlers in `main`.

## Limitations and trade-offs
- Generated code must be regenerated and reviewed on every design change.
- The design DSL is a learning curve for teams new to Goa.
- Debugging spans design, generated code, and handwritten logic.
- Smaller ecosystem than hand-written Go router frameworks.

## Security and trust
- Review generated servers as code before deploying them.
- Keep credentials and tokens in environment configuration, not designs.
- Pin `goa.design` module versions and audit generated transports.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Goa v3 is the current major line with its own generated-code model.
- Pin the CLI, runtime modules, and design package together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Re-run generation and tests after every Goa major upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Goa is MIT-licensed in goadesign/goa. | https://github.com/goadesign/goa | 2026-12-11 |
| `ev-002` | Goa generates HTTP/gRPC services and OpenAPI from a Go design. | https://goa.design/ | 2026-12-11 |

**Unknowns:** Exact latest stable goa.design patch version was not verified in this revision; check official Goa releases. Exact generated transport and plugin set for the current release was not pinned in this revision.
