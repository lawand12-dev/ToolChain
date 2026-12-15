---
schema_version: "2.0.0"
id: "tech:thrift"
record_revision: 2
kind: "library"
name: "Apache Thrift"
aliases: ["Thrift"]
summary: "Open-source RPC framework and interface definition language generating efficient clients and servers across many programming languages."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "rpc", "api-first", "open-standard"]
maintainer: {name: "Apache Software Foundation", type: "foundation", url: "https://thrift.apache.org/"}
external_ids: {context7_id: "/apache/thrift", github_repo: "apache/thrift"}
links: {official_site: "https://thrift.apache.org/", documentation: "https://thrift.apache.org/docs/", repository: "https://github.com/apache/thrift", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework across supported language implementations."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C++", "Java", "Python", "Go", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.25.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-12-27"
fit:
  use_when:
    - {statement: "Polyglot services need a shared Thrift IDL generating efficient RPC clients and servers with compact binary protocols.", evidence_ids: ["ev-002"]}
    - {statement: "You operate established Thrift services or need its transports, protocols, and language breadth in an existing estate.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new public or browser-facing API where REST/JSON, GraphQL, or gRPC tooling fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your teams are a single TypeScript codebase wanting end-to-end typed HTTP APIs with minimal code generation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Thrift gives cross-language efficient RPC contracts, but binary protocols need generated tooling and disciplined IDL evolution.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "alternative_to", status: "conditional", conditions: "gRPC is the HTTP/2 plus Protocol Buffers alternative; Thrift offers its own IDL, transports, and binary protocols across languages.", evidence_ids: ["ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "When using the Python implementation, generated Thrift code runs on Python; Thrift is supported in many languages including Python."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:cpp"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "When using the C++ implementation, generated Thrift code is C++; Thrift is supported in many languages including C++."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Thrift generated servers trust callers by default: terminate with TLS/auth where exposed, bound message sizes, and treat IDL changes as wire contracts."
evidence:
  - {id: "ev-001", claim: "Apache Thrift is distributed under the Apache License 2.0 in the apache/thrift repository on GitHub.", source_url: "https://github.com/apache/thrift", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache Thrift documentation covers the IDL, transports and protocols, code generation, and supported languages.", source_url: "https://thrift.apache.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/thrift release tag v0.25.0 confirms latest stable version 0.25.0.", source_url: "https://github.com/apache/thrift/releases/tag/v0.25.0", source_tier: "tier1_official_primary", version_scope: "0.25.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/thrift releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/apache/thrift/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache Thrift documentation lists Python among the languages Thrift is supported in."
    source_url: "https://thrift.apache.org/docs/features"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Apache Thrift documentation lists C++ among the languages Thrift is supported in."
    source_url: "https://thrift.apache.org/docs/features"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Thrift version per language implementation was not verified in this revision; check the official Thrift releases."
  - "Transport and protocol support maturity per language was not pinned in this revision."
spec:
  package_ecosystem: "multi-language"
  package_name: "thrift"
  install_command: "pip install thrift"
  module_formats: ["generated_code"]
  runtime_requirements: "Language runtime per generated implementation"
  typescript_types: null
---

# Apache Thrift

## Overview
Apache Thrift is an RPC framework and interface definition language generating clients and servers across many languages. Teams define services and structs in `.thrift` files, choose transports and binary or compact protocols, and generate idiomatic code for polyglot service estates.

## When to use
- Internal polyglot RPC where efficient binary protocols and shared IDL matter.
- Existing Thrift service estates needing continued contract-compatible evolution.

## When to avoid
- New public/browser APIs that need human-readable payloads and broad HTTP tooling.
- Single-language stacks where a lighter typed API layer suffices.

## Installation and setup
Install a compiler and a language runtime per implementation (Python shown):

```bash
pip install thrift
```

## Configuration and usage
Define a service once in the Thrift IDL, then generate code with the Thrift compiler:

```thrift
namespace py example

struct Greeting {
  1: string text
}

service Greeter {
  Greeting greet(1: string name)
}
```

```bash
thrift --gen py -out gen-py example.thrift
thrift --gen go -out gen-go example.thrift
```

## Limitations and trade-offs
- Binary payloads are opaque without generated tools and disciplined debugging.
- IDL field numbers and types are long-lived wire contracts; evolution must be conservative.
- Language implementations vary in feature completeness and release cadence.

## Security and trust
- Thrift generated servers trust callers by default: terminate with TLS/auth where exposed, bound message sizes, and treat IDL changes as wire contracts.
- Review generated code for each language you ship and keep runtimes patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Thrift compiler and language runtimes version together per release; pin the compiler, regenerate in CI, and see Unknowns for exact patches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache Thrift is distributed under the Apache License 2.0 in the apache/thrift repository on GitHub. | https://github.com/apache/thrift | 2026-12-11 |
| `ev-002` | Official Apache Thrift documentation covers the IDL, transports and protocols, code generation, and supported languages. | https://thrift.apache.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Thrift version per language implementation was not verified in this revision; check the official Thrift releases. Transport and protocol support maturity per language was not pinned in this revision.
