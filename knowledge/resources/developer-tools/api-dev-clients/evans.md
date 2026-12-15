---
schema_version: "2.0.0"
id: "tech:evans"
record_revision: 2
kind: "developer_tool"
name: "Evans (gRPC client)"
aliases: ["evans grpc cli"]
summary: "Universal interactive gRPC client written in Go with a REPL and CLI modes for exploring services, calling RPCs, and testing APIs against real servers."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "rpc", "api-client", "cli-first", "terminal", "go", "testing"]
maintainer:
  name: "Ktr0731"
  type: "individual"
  url: "https://github.com/ktr0731"
external_ids:
  github_repo: "ktr0731/evans"
links:
  official_site: null
  documentation: "https://github.com/ktr0731/evans/blob/HEAD/README.md"
  repository: "https://github.com/ktr0731/evans"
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
  note: "Single-maintainer Go gRPC REPL/CLI; widely used for manual gRPC exploration where generated clients are overkill."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.10.11"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2017-11-12"
fit:
  use_when:
    - {statement: "You want an interactive REPL to explore a gRPC service's packages, services, and methods before calling them.", evidence_ids: ["ev-002"]}
    - {statement: "You test gRPC APIs during development and need a friendlier face than one-shot curl-style invocations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need scriptable one-shot RPCs in CI pipelines; grpcurl's flag interface fits automation better than a REPL.", evidence_ids: ["ev-002"]}
    - {statement: "Your service requires generated, type-safe clients in production code; Evans is a testing client, not a code generator.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Interactive service exploration with a comfortable REPL, traded against a single-maintainer release cadence and REPL ergonomics that scripts cannot reuse.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "works_with", conditions: "Evans connects to gRPC servers via reflection or supplied proto files and renders packages, services, and methods interactively.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grpcurl", relation: "alternative_to", conditions: "Both are Go CLI gRPC clients; Evans emphasises an interactive REPL, grpcurl emphasises one-shot scriptable invocations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:protobuf", relation: "works_with", conditions: "Evans explores gRPC services through protobuf reflection and descriptors exposed by servers.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Evans REPL commands call real RPCs with any credentials you configure; explore staging services first and treat call flags like production traffic."
evidence:
  - {id: "ev-001", claim: "The official ktr0731/evans repository publishes Evans under the MIT licence as a universal gRPC client.", source_url: "https://github.com/ktr0731/evans", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Evans README documents REPL and CLI modes, reflection-based exploration, and calling RPCs against gRPC servers.", source_url: "https://github.com/ktr0731/evans", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official ktr0731/evans release v0.10.11 confirms latest stable version 0.10.11.","source_url":"https://github.com/ktr0731/evans/releases/tag/v0.10.11","source_tier":"tier1_official_primary","version_scope":"0.10.11","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official ktr0731/evans releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/ktr0731/evans/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Release cadence is maintainer-driven; pin Evans where teams share gRPC testing workflows."
spec:
  interface: "cli"
  install_methods: ["go_install", "homebrew", "binary_release", "docker"]
  primary_workflows: ["grpc_repl_exploration", "rpc_testing", "service_discovery", "api_debugging"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Evans (gRPC client)

## Overview
Evans is a universal gRPC client in Go with two faces: an interactive REPL for exploring a server's packages, services, and RPCs (via reflection or supplied protos), and a CLI mode for one-off calls. Where grpcurl is a one-shot curl analogue built for scripts, Evans is built for a human poking at an API during development — listing what's available, drafting a request, calling it, and iterating without recompiling a generated client.

## When to use
- You want an interactive REPL to explore a gRPC service's packages, services, and methods before calling them.
- You test gRPC APIs during development and need a friendlier face than one-shot curl-style invocations.

## When to avoid
- You need scriptable one-shot RPCs in CI pipelines; grpcurl's flag interface fits automation better than a REPL.
- Your service requires generated, type-safe clients in production code; Evans is a testing client, not a code generator.

## Installation and setup
Install Evans (gRPC client) with the package manager for your platform:
```bash
brew install evans
evans --help
```

## Configuration and usage
No config file is required; connect with host/port flags and explore in the REPL (`list`, `call`, `desc`):
```bash
evans -r -p localhost:50051   # REPL mode against a local server
evans call my.Service/Greet --host localhost:50051
```

## Limitations and trade-offs
- REPL-first ergonomics: excellent interactively, awkward to script; CI pipelines should prefer grpcurl.
- Reflection or correct protos are prerequisites; mis-descriptored services fail confusingly.
- Single-maintainer project: release cadence and issue response depend on one person.

## Security and trust
- REPL sessions issue real RPCs; call write methods only against staging or local services.
- Proto files and reflection data come from the server you connect to; treat unexpected service definitions as untrusted input.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of ktr0731/evans for the current release.
- Evans is MIT-licensed; like grpcurl it needs server reflection or supplied descriptors to explore services.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Evans (gRPC client) repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Evans (gRPC client) documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Release cadence is maintainer-driven; pin Evans where teams share gRPC testing workflows.
