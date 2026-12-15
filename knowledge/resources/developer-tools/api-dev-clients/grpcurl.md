---
schema_version: "2.0.0"
id: "tech:grpcurl"
record_revision: 2
kind: "developer_tool"
name: "grpcurl"
aliases: ["grpcurl cli"]
summary: "Command-line tool written in Go that calls gRPC services by reflecting or supplying proto descriptors, for ad-hoc RPC testing and debugging without generated stubs."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "rpc", "api-client", "cli-first", "terminal", "go", "testing"]
maintainer:
  name: "Fullstory"
  type: "company"
  url: "https://www.fullstory.com"
external_ids:
  github_repo: "fullstorydev/grpcurl"
links:
  official_site: null
  documentation: "https://github.com/fullstorydev/grpcurl/blob/HEAD/README.md"
  repository: "https://github.com/fullstorydev/grpcurl"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Maintained Go CLI from Fullstory (successor to the original jhump project) for reflection-based gRPC calls."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.4"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-09-15"
fit:
  use_when:
    - {statement: "You need to call a gRPC method from CI or a shell without generating client stubs or writing Go code.", evidence_ids: ["ev-002"]}
    - {statement: "You debug a service by listing its reflected services and invoking RPCs with JSON payloads from the command line.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need typed, generated clients in application code; grpcurl is an ad-hoc testing tool, not a code generator.", evidence_ids: ["ev-002"]}
    - {statement: "Your service disables reflection and you cannot supply protos; use a generated client such as Evans with descriptors instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Instant stub-free RPC testing against any reflection-enabled service, traded against JSON-at-the-boundary ergonomics and dependence on server reflection.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "works_with", conditions: "grpcurl speaks the gRPC protocol to servers, using server reflection or supplied .proto descriptors to build requests.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:evans", relation: "alternative_to", conditions: "Both are CLI gRPC clients; grpcurl is a one-shot curl-like invoker, Evans adds an interactive REPL for exploring services.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:protobuf", relation: "requires", conditions: "grpcurl invokes RPCs using protobuf descriptors or reflection exposed by gRPC servers.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "grpcurl sends requests with any TLS/mTLS credentials you supply; treat payloads and metadata as production traffic, and test against staging first."
evidence:
  - {id: "ev-001", claim: "The official fullstorydev/grpcurl repository publishes grpcurl under the MIT licence as a CLI tool for invoking gRPC services.", source_url: "https://github.com/fullstorydev/grpcurl", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The grpcurl README documents reflection, descriptor-based invocation, JSON payloads, and TLS options for calling RPCs.", source_url: "https://github.com/fullstorydev/grpcurl", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official fullstorydev/grpcurl release v1.9.4 confirms latest stable version 1.9.4.","source_url":"https://github.com/fullstorydev/grpcurl/releases/tag/v1.9.4","source_tier":"tier1_official_primary","version_scope":"1.9.4","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official fullstorydev/grpcurl releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/fullstorydev/grpcurl/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Servers must enable reflection or you must supply protos; production services often disable reflection deliberately."
spec:
  interface: "cli"
  install_methods: ["go_install", "homebrew", "binary_release", "docker"]
  primary_workflows: ["grpc_ad_hoc_calls", "service_reflection_listing", "rpc_testing", "ci_grpc_checks"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# grpcurl

## Overview
grpcurl is a `curl` analogue for gRPC: point it at a host:port, and it uses server reflection (or `.proto`/descriptor files you supply) to list services and invoke methods with JSON request payloads — no generated stubs, no application code. It is the standard tool for smoke-testing a gRPC service from a shell or CI job, and for answering 'what does this RPC actually return?' during incidents.

## When to use
- You need to call a gRPC method from CI or a shell without generating client stubs or writing Go code.
- You debug a service by listing its reflected services and invoking RPCs with JSON payloads from the command line.

## When to avoid
- You need typed, generated clients in application code; grpcurl is an ad-hoc testing tool, not a code generator.
- Your service disables reflection and you cannot supply protos; use a generated client such as Evans with descriptors instead.

## Installation and setup
Install grpcurl with the package manager for your platform:
```bash
brew install grpcurl
grpcurl --help
```

## Configuration and usage
There is no config file; behaviour is flags (`-plaintext`, `-d` JSON payload, `-import-path`/`-proto` for descriptors):
```bash
grpcurl -plaintext localhost:50051 list
grpcurl -plaintext -d '{"name":"world"}' localhost:50051 my.Service/Greet
```

## Limitations and trade-offs
- Reflection-dependent: production services that disable reflection force you to supply correct, current descriptors.
- JSON-to-protobuf conversion hides wire-level details; byte-exact or streaming-edge-case testing needs generated clients.
- Auth is flags-and-files (TLS certs, metadata headers); credential handling in CI must be designed, not assumed.

## Security and trust
- Calls execute with whatever credentials you pass; never run exploratory RPCs against production with write methods.
- Download binaries from official releases; a trojaned grpcurl in PATH would harvest the tokens you pass it.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of fullstorydev/grpcurl for the current release.
- grpcurl is MIT-licensed; reflection must be enabled server-side (or descriptors supplied), which many production services disable.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | grpcurl repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official grpcurl documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Servers must enable reflection or you must supply protos; production services often disable reflection deliberately.
