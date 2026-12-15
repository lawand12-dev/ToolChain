---
schema_version: "2.0.0"
id: "tech:connectrpc-connect"
record_revision: 3
kind: "library"
name: "ConnectRPC (Connect)"
aliases: []
summary: "Type-safe APIs with Protobuf and TypeScript."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@connectrpc/connect", github_repo: "connectrpc/connect-es"}
links:
  official_site: null
  documentation: https://connectrpc.com
  repository: "https://github.com/connectrpc/connect-es"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.4.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-08-21"}, {major: "1", status: "unknown", released_at: "2023-09-18"}, {major: "2", status: "current", released_at: "2024-11-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Type-safe APIs with Protobuf and TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bufbuild-protobuf
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:connect-rpc
    relation: works_with
    conditions: "@connectrpc/connect provides Connect protocol clients that communicate with Connect servers such as the Go Connect RPC framework."
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:grpc
    relation: alternative_to
    conditions: "Both provide RPC frameworks; Connect uses Protobuf over HTTP APIs while gRPC uses HTTP/2 with Protobuf and streaming."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official connectrpc/connect-es LICENSE file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/connectrpc/connect-es/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official connectrpc/connect-es release v2.4.1 confirms version 2.4.1 of @connectrpc/connect is published.", source_url: "https://github.com/connectrpc/connect-es/releases/tag/v2.4.1", source_tier: "tier1_official_primary", version_scope: "2.4.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ConnectRPC site presents Connect as type-safe APIs with Protobuf and TypeScript.", source_url: "https://connectrpc.com", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official connectrpc/connect-es README presents Connect for ECMAScript, a Protobuf RPC framework for TypeScript and JavaScript."
    source_url: "https://raw.githubusercontent.com/connectrpc/connect-es/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official connectrpc/connect-es releases page publishes the 2.x release history for @connectrpc/connect."
    source_url: "https://github.com/connectrpc/connect-es/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official connectrpc/connect-es tags page lists the v2.4.1 tag covering the @connectrpc/connect package."
    source_url: "https://github.com/connectrpc/connect-es/tags"
    source_tier: "tier1_official_primary"
    version_scope: "2.4.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official gRPC site presents gRPC as a high-performance RPC framework using Protocol Buffers."
    source_url: "https://grpc.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@connectrpc/connect"
  install_command: "npm install @connectrpc/connect"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jdailey_buf
  type: unknown
---

# ConnectRPC (Connect)

## Overview
Type-safe APIs with Protobuf and TypeScript.

## When to use
- You are working on a npm project and need: Type-safe APIs with Protobuf and TypeScript.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @connectrpc/connect
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @connectrpc/connect version 2.4.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@connectrpc%2fconnect | 2026-12-12 |
| `ev-002` | Demand evidence: 10,473,088 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@connectrpc%2Fconnect | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
