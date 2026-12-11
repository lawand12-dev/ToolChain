---
schema_version: 2.0.0
id: tech:grpc
record_revision: 1
kind: library
name: gRPC
aliases:
- grpc-python
- grpcio
summary: High-performance RPC framework (binary HTTP/2 + Protocol Buffers) with code generation for many languages, streaming, deadlines, and pluggable auth.
primary_category: application-engineering
subcategory: api-protocols
tags:
- open-source
- rpc
- api-first
- typescript
- python
- go
maintainer:
  name: gRPC Contributors (Google)
  type: company
  url: https://grpc.io
external_ids:
  github_repo: grpc/grpc
  pypi_package: grpcio
  purl: pkg:pypi/grpcio@1.86.0
  context7_id: /grpc/grpc
links:
  official_site: https://grpc.io
  documentation: https://grpc.io/docs/languages/python/quickstart/
  repository: https://github.com/grpc/grpc
  changelog: https://github.com/grpc/grpc/releases
  security_advisories: https://github.com/grpc/grpc/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source framework across all official language implementations.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
- Go
- Java
- C++
software_status:
  state: active
  replaced_by: null
  note: v1.86.0 verified on GitHub (grpc/grpc) on 2026-12-11 under Apache-2.0; Python package grpcio tracks the same version.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.86.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You design internal service-to-service APIs where schema-first contracts (.proto), streaming, and low overhead matter more than browser reach.
    evidence_ids:
    - ev-002
  - statement: Your fleet is polyglot (Go/Java/Python/C++) and you want one IDL generating idiomatic clients/servers everywhere.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: 'Your API is public/browser-facing: browsers cannot speak native gRPC (you would add grpc-web/Envoy transcoding complexity).'
    evidence_ids:
    - ev-002
  - statement: Your teams are a single TypeScript monorepo where tRPC/GraphQL gives end-to-end types with far less machinery.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Schema-first, streaming-capable, polyglot RPC at the cost of binary payloads (debugging needs tooling like grpcurl) and no native browser client.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:trpc
  relation: alternative_to
  source_version_range: '>=1.86'
  target_version_range: null
  conditions: tRPC layers type-safe RPC over HTTP/JSON for TypeScript monorepos; gRPC is language-neutral binary RPC over HTTP/2.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:envoy
  relation: works_with
  source_version_range: '>=1.86'
  target_version_range: null
  conditions: Envoy fronts gRPC services (HTTP/2 proxying, xDS routing, mTLS) as the standard data-plane in front of gRPC backends.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:go
  relation: works_with
  source_version_range: '>=1.86'
  target_version_range: null
  conditions: Go is a first-class gRPC implementation language with generated client/server stubs from .proto files.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: '>=1.86'
  target_version_range: null
  conditions: Python services use grpcio + generated stubs; this record's snippet pins the Python packages.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: pypi
  openssf_scorecard: null
  permissions_required:
  - network_listen
  - protobuf_definitions
  trust_notes: 'gRPC has no auth by default: require TLS + token/ALTS credentials in production, validate deadlines/metadata size limits, and treat reflection endpoints as information disclosure in public APIs.'
evidence:
- id: ev-001
  claim: gRPC v1.86.0 is published on GitHub (grpc/grpc) under Apache-2.0; all implementations are Apache-2.0 per the official FAQ.
  source_url: https://github.com/grpc/grpc/releases
  source_tier: tier1_official_primary
  version_scope: 1.86.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official gRPC FAQ/what-is-grpc pages describe HTTP/2 binary framing, protobuf contracts, and supported languages.
  source_url: https://grpc.io/docs/what-is-grpc/faq/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Python quickstart walks through defining a .proto service and generating client/server code with grpc_tools.
  source_url: https://grpc.io/docs/languages/python/quickstart/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official gRPC documentation covers deadlines, cancellation, metadata, and streaming semantics.
  source_url: https://grpc.io/docs/what-is-grpc/core-concepts/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- Per-language implementation release trains (python/go/java/core) version independently around the monorepo tag; pin each language package you ship.
spec:
  package_ecosystem: multi-language (Python shown)
  package_name: grpcio
  install_command: pip install grpcio==1.86.0 grpcio-tools==1.86.0
  module_formats:
  - protobuf_stubs
  - grpc_generated_code
  runtime_requirements: Language-native HTTP/2 stack per implementation; Python >=3.10 for grpcio 1.86
  tree_shakeable: false
  typescript_types: null
  zero_dependencies: false
---

# gRPC

## Overview
gRPC is Google's RPC framework: define services in Protocol Buffers (`.proto`), generate client/server stubs per language, and call methods over HTTP/2 with binary framing, multiplexed streams, deadlines, and metadata. Streaming (unary, server, client, bidirectional) is a first-class concept, and the ecosystem layers auth (TLS/ALTS/tokens), load balancing, and observability around the core. It is the default internal RPC choice in microservice estates — and deliberately not a public/browser API format without a translation proxy.

## When to use
- You design internal service-to-service APIs where schema-first contracts (.proto), streaming, and low overhead matter more than browser reach.
- Your fleet is polyglot (Go/Java/Python/C++) and you want one IDL generating idiomatic clients/servers everywhere.
- You need bidirectional streaming or deadline/cancellation propagation between services — poor fits for plain HTTP/JSON polling.

## When to avoid
- Your API is public/browser-facing: browsers cannot speak native gRPC (you would add grpc-web/Envoy transcoding complexity).
- Your teams are a single TypeScript monorepo where tRPC/GraphQL gives end-to-end types with far less machinery.

## Installation and setup
Install the pinned Python runtime and code generator:

```bash
pip install grpcio==1.86.0 grpcio-tools==1.86.0
```

## Configuration and usage
Define the service once (canonical greeter example), then generate stubs:

```protobuf
syntax = "proto3";
service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply) {}
}
message HelloRequest { string name = 1; }
message HelloReply { string message = 1; }
```

Compile and call from Python (generated `greeter_pb2_grpc.py` provides the stub):

```bash
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. greeter.proto
python - <<'PY'
import grpc, greeter_pb2, greeter_pb2_grpc
with grpc.insecure_channel('localhost:50051') as ch:
    stub = greeter_pb2_grpc.GreeterStub(ch)
    print(stub.SayHello(greeter_pb2.HelloRequest(name='you')).message)
PY
```

## Limitations and trade-offs
- Binary HTTP/2 payloads are opaque to curl/browsers: debugging needs grpcurl/reflection tooling and discipline.
- Schema evolution is forever: field numbers are wire contracts, and careless renames break deployed clients silently.
- Public APIs usually need a REST/JSON gateway (grpc-gateway, Envoy transcoding, Connect) — budget for that layer.

## Security and trust
- Terminate gRPC with TLS and require credentials (token/ALTS) on every service; plaintext gRPC trusts the network completely.
- Bound message sizes and deadlines server-side, and disable or auth-lock server reflection in production to avoid endpoint enumeration.

## Version notes
`v1.86.0` (2026-11-30) is the latest verified monorepo release as of 2026-12-11; Python `grpcio==1.86.0` tracks it.
Pin `.proto` files in version control and CI-generate stubs — generated code drift is a common source of phantom API mismatches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | gRPC v1.86.0 is published on GitHub (grpc/grpc) under Apache-2.0; all implementations are Apache-2.0 per the official FAQ. | github.com | 2026-12-11 |
| `ev-002` | Official gRPC FAQ/what-is-grpc pages describe HTTP/2 binary framing, protobuf contracts, and supported languages. | grpc.io | 2026-12-11 |
| `ev-003` | Official Python quickstart walks through defining a .proto service and generating client/server code with grpc_tools. | grpc.io | 2026-12-11 |
| `ev-004` | Official gRPC documentation covers deadlines, cancellation, metadata, and streaming semantics. | grpc.io | 2026-12-11 |

**Unknowns:** Per-language implementation release trains (python/go/java/core) version independently around the monorepo tag; pin each language package you ship.
