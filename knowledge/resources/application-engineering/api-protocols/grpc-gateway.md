---
schema_version: "2.0.0"
id: "tech:grpc-gateway"
record_revision: 2
kind: "developer_tool"
name: "grpc-gateway"
aliases: []
summary: "Protoc plugin and Go runtime that reverse-proxies HTTP APIs to gRPC services, generating a REST gateway with transcoding from Protobuf annotations."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["go", "rpc", "api-first", "open-source", "reverse-proxy"]
maintainer: {name: "grpc-ecosystem contributors", type: "community", url: "https://grpc-ecosystem.github.io/grpc-gateway/"}
external_ids: {github_repo: "grpc-ecosystem/grpc-gateway"}
links: {official_site: "https://grpc-ecosystem.github.io/grpc-gateway/", documentation: "https://grpc-ecosystem.github.io/grpc-gateway/docs/", repository: "https://github.com/grpc-ecosystem/grpc-gateway", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source Go runtime and protoc plugin."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "grpc-gateway v2 tracks stable gRPC and Protobuf releases; pin the plugin and generated code together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.34.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2016-07-11"
    - major: '2'
      status: current
      released_at: "2020-10-14"
fit:
  use_when:
    - {statement: "You serve gRPC and want generated HTTP/JSON endpoints from Protobuf annotations.", evidence_ids: ["ev-002"]}
    - {statement: "Your clients need REST access to a gRPC backend without hand-written transcoding handlers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no gRPC service; a plain HTTP framework is simpler.", evidence_ids: ["ev-002"]}
    - {statement: "Your API contract is HTTP-first; define OpenAPI/REST directly instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "grpc-gateway derives REST endpoints from one Protobuf contract, traded against annotation discipline and generated-code upkeep.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "works_with", status: "verified", conditions: "grpc-gateway proxies HTTP requests to a gRPC service.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "grpc-gateway runtime and generated gateway code are written in Go.", evidence_ids: ["ev-002"]}
  - target_id: "tech:protobuf"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "grpc-gateway generates its HTTP reverse proxy from protobuf service definitions via protoc plugins."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_listen", "network_socket"]
  trust_notes: "grpc-gateway is a network proxy: terminate TLS upstream, authenticate at the gateway, and validate HTTP-to-gRPC transcoding for every annotated route."
evidence:
  - {id: "ev-001", claim: "The grpc-ecosystem/grpc-gateway repository distributes grpc-gateway under the BSD-3-Clause License.", source_url: "https://github.com/grpc-ecosystem/grpc-gateway", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official grpc-gateway documentation covers protoc generation, HTTP annotations, and the Go gateway runtime.", source_url: "https://grpc-ecosystem.github.io/grpc-gateway/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official grpc-ecosystem/grpc-gateway release v2.34.0 publishes version 2.34.0.", source_url: "https://github.com/grpc-ecosystem/grpc-gateway/releases/tag/v2.34.0", source_tier: "tier1_official_primary", version_scope: "2.34.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official grpc-ecosystem/grpc-gateway releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/grpc-ecosystem/grpc-gateway/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official grpc-gateway README describes it as a plugin of the Google protocol buffers compiler protoc that reads protobuf service definitions."
    source_url: "https://github.com/grpc-ecosystem/grpc-gateway/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable grpc-gateway version was not verified in this revision; check official grpc-gateway releases."
  - "Exact latest stable grpc-gateway version was not verified in this revision; check the GitHub releases."
spec:
  interface: "cli"
  install_methods: ["go install github.com/grpc-ecosystem/grpc-gateway/v2/protoc-gen-grpc-gateway@latest", "Download protoc plugin binaries from GitHub releases"]
  primary_workflows: ["Annotate Protobuf RPCs with google.api.http rules", "Generate gateway code with protoc", "Run the reverse proxy in front of a gRPC server"]
  config_files: ["*.proto with google.api.http annotations"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# grpc-gateway
## Overview
grpc-gateway exposes gRPC services over HTTP/JSON.
You annotate RPCs with `google.api.http` rules in Protobuf.
A protoc plugin generates the gateway handlers.
The Go runtime transcodes HTTP requests into gRPC calls.
Clients get REST endpoints derived from one contract.
## When to use
- You serve gRPC and want generated HTTP/JSON endpoints from Protobuf annotations.
- Your clients need REST access to a gRPC backend without hand-written transcoding handlers.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You have no gRPC service; a plain HTTP framework is simpler.
- Your API contract is HTTP-first; define OpenAPI/REST directly instead.
## Installation and setup
Install the protoc plugin with Go:
```bash
go install github.com/grpc-ecosystem/grpc-gateway/v2/protoc-gen-grpc-gateway@latest
```
## Configuration and usage
Annotate an RPC for HTTP transcoding:
```protobuf
service EchoService {
  rpc Echo(EchoRequest) returns (EchoResponse) {
    option (google.api.http) = {
      post: "/v1/echo"
      body: "*"
    };
  }
}
```
Generate gateway code with protoc, then register the handler on your HTTP mux.
## Limitations and trade-offs
- HTTP paths are contract surface; annotations need API review.
- Generated code must be regenerated on every Protobuf change.
- Auth belongs at the gateway or upstream interceptor, not by default.
- Version the plugin, runtime, and Protobuf together.
## Security and trust
- grpc-gateway is a network proxy: terminate TLS upstream, authenticate at the gateway, and validate HTTP-to-gRPC transcoding for every annotated route.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin protoc, the gateway plugin, and runtime to compatible versions.
- Regenerate code in CI so drift fails the build.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The grpc-ecosystem/grpc-gateway repository distributes grpc-gateway under the BSD-3-Clause License. | https://github.com/grpc-ecosystem/grpc-gateway | 2026-12-11 |
| `ev-002` | Official grpc-gateway documentation covers protoc generation, HTTP annotations, and the Go gateway runtime. | https://grpc-ecosystem.github.io/grpc-gateway/docs/ | 2026-12-11 |
**Unknowns:** Exact latest stable grpc-gateway version was not verified in this revision; check official grpc-gateway releases. Exact latest stable grpc-gateway version was not verified in this revision; check the GitHub releases.
