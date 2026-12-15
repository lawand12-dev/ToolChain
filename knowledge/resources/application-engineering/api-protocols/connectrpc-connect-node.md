---
schema_version: "2.0.0"
id: "tech:connectrpc-connect-node"
record_revision: 4
kind: "library"
name: "@connectrpc/connect-node"
aliases: []
summary: "Connect is a family of libraries for building and consuming APIs on different languages and platforms, and @connectrpc/connect brings type-safe APIs with Protobuf to TypeScript."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@connectrpc/connect-node", github_repo: "connectrpc/connect-es"}
links:
  official_site: null
  documentation: https://connectrpc.com/docs/node
  repository: https://github.com/connectrpc/connect-es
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
    - statement: "You are working on a npm project and need: Connect is a family of libraries for building and consuming APIs on different languages and platforms, and @connectrpc/connect brings type-safe APIs with Protobuf to TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:connectrpc-connect", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The examples pair createClient from @connectrpc/connect with createConnectTransport from @connectrpc/connect-node.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:grpc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The createGrpcTransport helper lets clients running on Node.js talk to a server with the gRPC protocol.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The connect-node package provides Connect transports for Node.js applications.", "status": "verified", "evidence_ids": ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official connectrpc/connect-es repository contains the TypeScript implementation of Connect, including the connect-node package.", source_url: "https://github.com/connectrpc/connect-es", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official connect-es repository packages/connect-node directory contains the Node.js Connect transport implementation.", source_url: "https://github.com/connectrpc/connect-es/tree/main/packages/connect-node", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:connectrpc-connect documented: The examples pair createClient from @connectrpc/connect with createConnectTransport from @connectrpc/connect-node.", "source_url": "https://github.com/connectrpc/connect-es/tree/main/packages/connect-node", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official connect-node package examples pair createClient from @connectrpc/connect with createConnectTransport from @connectrpc/connect-node.", source_url: "https://github.com/connectrpc/connect-es/tree/main/packages/connect-node", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official connect-es repository documents the TypeScript Connect implementation in the connectrpc/connect-es repository."
    source_url: "https://github.com/connectrpc/connect-es"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@connectrpc/connect-node"
  install_command: "npm install @connectrpc/connect-node"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jdailey_buf
  type: unknown
---

# @connectrpc/connect-node

## Overview
Connect is a family of libraries for building and consuming APIs on different languages and platforms, and @connectrpc/connect brings type-safe APIs with Protobuf to TypeScript.

## When to use
- You are working on a npm project and need: Connect is a family of libraries for building and consuming APIs on different languages and platforms, and @connectrpc/connect brings type-safe APIs with Protobuf to TypeScript.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @connectrpc/connect-node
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
| `ev-001` | npm registry lists @connectrpc/connect-node version 2.4.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@connectrpc%2fconnect-node | 2026-12-12 |
| `ev-002` | Demand evidence: 4,564,666 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@connectrpc%2Fconnect-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
