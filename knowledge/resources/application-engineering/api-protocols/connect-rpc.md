---
schema_version: "2.0.0"
id: "tech:connect-rpc"
record_revision: 1
kind: "library"
name: "Connect"
aliases: ["Connect RPC", "connect-go", "Connect Protocol"]
summary: "Slim Protobuf RPC framework for Go (and other languages) serving Connect, gRPC, and gRPC-Web protocols over plain HTTP handlers."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "go", "rpc", "typed", "api-first"]
maintainer: {name: "Buf", type: "company", url: "https://connectrpc.com"}
external_ids: {github_repo: "connectrpc/connect-go"}
links:
  official_site: "https://connectrpc.com"
  documentation: "https://connectrpc.com/docs/go/getting-started"
  repository: "https://github.com/connectrpc/connect-go"
  changelog: "https://github.com/connectrpc/connect-go/releases"
  security_advisories: "https://github.com/connectrpc/connect-go/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Connect implementations (Go implementation recorded here)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Connect implementations exist for multiple languages; this entry records the Go implementation and protocol."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.0"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: null
    - major: '1'
      status: current
      released_at: "2026-10-14"
fit:
  use_when:
    - {statement: "You are building Protobuf RPC in Go and want handlers on net/http that also speak gRPC and gRPC-Web for browsers.", evidence_ids: ["ev-002"]}
    - {statement: "You want idiomatic generated clients in Go, TypeScript, Swift, Kotlin, Dart, Python, or Rust from one .proto schema.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your API contract is REST/OpenAPI for third-party developers rather than Protobuf RPC.", evidence_ids: ["ev-002"]}
    - {statement: "You are in a TypeScript-only monorepo and do not need cross-language Protobuf clients (consider tRPC).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Connect simplifies browser-to-service RPC by serving three protocols from one handler, but teams must adopt Protobuf schemas and code generation.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "works_with", conditions: "This entry records connect-go, the Go implementation built on net/http.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grpc", relation: "alternative_to", conditions: "Connect handlers can also serve gRPC/gRPC-Web; plain gRPC deployments may not need the Connect protocol.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:trpc", relation: "alternative_to", conditions: "Connect is Protobuf-based and polyglot; tRPC shares TypeScript types without code generation.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Authenticate interceptors/handlers server-side, validate Protobuf messages, and enforce TLS and deadlines in production."
evidence:
  - id: "ev-001"
    claim: "connect-go is distributed under the Apache-2.0 License in the connectrpc/connect-go repository."
    source_url: "https://github.com/connectrpc/connect-go"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Connect site states Connect handles routing, serialization, and compression and generates clients in Go, TypeScript, Swift, Kotlin, Dart, Python, and Rust."
    source_url: "https://connectrpc.com/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms connectrpc/connect-go latest stable version 2.2.0 (accessed 2026-12-12)."
    source_url: https://github.com/connectrpc/connect-go/releases/tag/v2.2.0
    source_tier: tier2_registry_advisory
    version_scope: "2.2.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:connect-rpc: versions.tracked_majors (source: https://proxy.golang.org/connectrpc.com/connect/@v/list).'
    source_url: https://proxy.golang.org/connectrpc.com/connect/@v/list
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: []
spec:
  package_ecosystem: "go"
  package_name: "connectrpc.com/connect"
  install_command: "go get connectrpc.com/connect"
  module_formats: ["go_package"]
  runtime_requirements: "Go per connect-go module requirements"
  zero_dependencies: false
---

# Connect

## Overview
Connect is a slim RPC framework developed by Buf for building HTTP APIs from Protocol Buffer schemas. Handlers and clients support the Connect protocol, gRPC, and gRPC-Web, and Connect generates idiomatic clients for Go, TypeScript, Swift, Kotlin, Dart, Python, and Rust. This entry records the Go implementation (`connect-go`).

## When to use
- Go services exposing Protobuf RPC to browsers and native clients over plain HTTP.
- Polyglot teams wanting one .proto contract instead of separate REST and gRPC surfaces.

## When to avoid
- Public REST/OpenAPI APIs for arbitrary third-party consumers.
- TypeScript-only internal APIs where zero-codegen tRPC is simpler.

## Installation and setup
Add connect-go and generate code from your `.proto` with Buf/protoc plugins:

```bash
go get connectrpc.com/connect
# generate handlers/clients from your .proto files with buf generate (see connectrpc.com docs)
```

## Configuration and usage
Mount a generated service handler on `net/http` (replace generated package/type names with yours):

```go
mux := http.NewServeMux()
mux.Handle(pingv1connect.NewPingServiceHandler(&PingServer{}))
_ = http.ListenAndServe(":8080", mux)
// PingServer implements the generated PingServiceHandler interface.
```

## Limitations and trade-offs
- You adopt Protobuf schemas and a code-generation step in CI.
- Browser clients need the generated TypeScript client and transport, not raw HTTP calls.

## Security and trust
- Put authentication/authorization in Connect interceptors or handlers for every RPC.
- Set deadlines, message-size limits, and TLS; validate enum/range constraints after decoding.

## Version notes
- Connect protocol and libraries version independently per language; pin `connectrpc.com/connect` in go.mod.
- Review connect-go releases for handler/codegen changes before upgrading generators.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license (connect-go) | https://github.com/connectrpc/connect-go | 2026-12-11 |
| `ev-002` | Official Connect site | https://connectrpc.com/ | 2026-12-11 |

**Unknowns:** Exact latest connect-go version was not verified in this revision; check connectrpc.com docs and Go module releases.
