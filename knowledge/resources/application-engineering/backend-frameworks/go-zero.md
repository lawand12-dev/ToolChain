---
schema_version: "2.0.0"
id: "tech:go-zero"
record_revision: 1
kind: "framework"
name: "go-zero"
aliases: ["gozero", "zeromicro/go-zero"]
summary: "Cloud-native Go microservices framework with REST and RPC services, an API gateway, service governance, observability, and goctl code generation."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "http-framework", "api-first", "observability", "typed"]
maintainer: {name: "zeromicro", type: "community", url: "https://github.com/zeromicro/go-zero"}
external_ids: {github_repo: "zeromicro/go-zero"}
links: {official_site: "https://go-zero.dev/", documentation: null, repository: "https://github.com/zeromicro/go-zero", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source Go microservices framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "go-zero and its goctl generator release together; pin the framework, generator, and generated service versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.11.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2020-08-11"
fit:
  use_when:
    - {statement: "You are building Go microservices and want REST, RPC, gateway, and governance features from one framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your team defines APIs in .api files and wants goctl to scaffold handlers, types, and service wiring.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a minimal single-binary Go HTTP handler with no microservice governance features.", evidence_ids: ["ev-002"]}
    - {statement: "Your services are not Go-based, or your platform already provides service mesh governance you intend to reuse.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "go-zero bundles microservice governance and scaffolding, traded against framework opinionatedness and generated-code conventions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "go-zero services and goctl-generated code are written in Go.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grpc", relation: "works_with", status: "conditional", conditions: "go-zero zrpc services and gateway RPC calls build on gRPC transports.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gin", relation: "alternative_to", status: "conditional", conditions: "Gin is a focused HTTP router; go-zero adds RPC, gateway, governance, and scaffolding for microservices.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_listen", "filesystem_access", "database_access"]
  trust_notes: "go-zero services are networked server code: keep config-file secrets out of git, scope service accounts, review goctl-generated code, and pin module versions."
evidence:
  - {id: "ev-001", claim: "go-zero is distributed under the Apache License 2.0 in the zeromicro/go-zero repository on GitHub.", source_url: "https://github.com/zeromicro/go-zero", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official go-zero documentation describes a cloud-native Go microservices framework with REST and RPC services, gateway, goctl scaffolding, and observability features.", source_url: "https://go-zero.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms zeromicro/go-zero latest stable version 1.11.0 (accessed 2026-12-12).","source_url":"https://github.com/zeromicro/go-zero/releases/tag/v1.11.0","source_tier":"tier2_registry_advisory","version_scope":"1.11.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:go-zero: versions.tracked_majors (source: https://github.com/zeromicro/go-zero/releases).'
    source_url: https://github.com/zeromicro/go-zero/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable go-zero patch version was not verified in this revision; check official go-zero releases."
  - "Exact goctl installation command variants and generated layout for the current release were not pinned in this revision."
spec:
  domain: "go_microservices_backend"
  primary_languages: ["Go"]
  rendering_or_execution_model: "Go HTTP REST and gRPC RPC services with API gateway, service governance, and goctl-generated scaffolding"
  install_command: "go get github.com/zeromicro/go-zero@latest"
  routing_model: "api_file_defined_rest_and_rpc"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["rest_services", "rpc_services", "api_gateway", "service_discovery", "load_balancing", "observability", "goctl_scaffolding"]
  starter_cli: "goctl"
---

# go-zero

## Overview
go-zero is a cloud-native microservices framework for Go.
It provides REST services, RPC services, and an API gateway.
`goctl` scaffolds services from `.api` definition files.
Built-in features cover service discovery, load balancing, and governance.
Observability helpers integrate tracing, metrics, and logging.

## When to use
- Go microservice systems with many cooperating REST and RPC services.
- Teams wanting goctl scaffolding from `.api` contract files.
- Services needing gateway, discovery, and resilience features built in.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Single small HTTP handlers where a router framework suffices.
- Non-Go services, or stacks already governed by a service mesh.
- Handwritten-first teams unwilling to adopt generated scaffolding.
- Products needing a full-stack web framework with views or ORM.

## Installation and setup
Add go-zero with Go modules and install goctl per official docs:

```bash
go get github.com/zeromicro/go-zero@latest
go install github.com/zeromicro/go-zero/tools/goctl@latest
```

## Configuration and usage
Define a REST API in a `.api` file, then generate the service:

```text
type GreetRequest struct {
	Name string `json:"name"`
}

type GreetResponse struct {
	Message string `json:"message"`
}

service greet-api {
	@handler GreetHandler
	get /greet/:name (GreetRequest) returns (GreetResponse)
}
```

```bash
goctl api go -api greet.api -dir ./greet
```

Implement the generated handler logic and run the service with its YAML config.

## Limitations and trade-offs
- Opinionated layout and generation conventions shape the whole codebase.
- Governance features overlap with Kubernetes or service-mesh platforms.
- Generated code must be regenerated carefully after contract changes.
- Ecosystem familiarity is narrower than mainstream Go HTTP routers.

## Security and trust
- Keep go-zero YAML config secrets out of version control.
- Review goctl-generated handlers as executable server code.
- Scope database and Redis credentials per service least-privilege.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- go-zero versions semantically; goctl tracks framework releases.
- Pin framework, goctl, and generated code versions together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Regenerate scaffolds in staging before upgrading majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | go-zero is Apache-2.0 licensed in zeromicro/go-zero. | https://github.com/zeromicro/go-zero | 2026-12-11 |
| `ev-002` | go-zero is a Go microservices framework with REST, RPC, and goctl. | https://go-zero.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable go-zero patch version was not verified in this revision; check official go-zero releases. Exact goctl installation command variants and generated layout for the current release were not pinned in this revision.
