---
schema_version: "2.0.0"
id: "tech:zilliz-milvus2-sdk-node"
record_revision: 3
kind: "library"
name: "@zilliz/milvus2-sdk-node"
aliases: []
summary: "Official Node.js SDK for Milvus vector database. Provides gRPC and HTTP clients for vector similarity search, metadata filtering, and full collection/index/user management."
primary_category: "data-systems"
subcategory: "vector-databases"
tags: ["open-source"]
external_ids: {npm_package: "@zilliz/milvus2-sdk-node", github_repo: "milvus-io/milvus-sdk-node"}
links:
  official_site: null
  documentation: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/README.md"
  repository: "https://github.com/milvus-io/milvus-sdk-node"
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
  note: "Listed on the npm registry at version 3.0.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.11","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-06-28"},{"major":"1","status":"eol","released_at":"2021-07-12","snapshot_path":"knowledge/versions/tech-zilliz-milvus2-sdk-node/1.md","migration_url":"https://registry.npmjs.org/%40zilliz%2Fmilvus2-sdk-node"},{"major":"2","status":"unknown","released_at":"2022-01-25"},{"major":"3","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official Node.js SDK for Milvus vector database. Provides gRPC and HTTP clients for vector similarity search, metadata filtering, and full collection/index/user management."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:grpc-grpc-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:grpc-proto-loader
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:protobufjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:winston
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official milvus-io/milvus-sdk-node LICENSE file presents the license terms for @zilliz/milvus2-sdk-node.", source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official milvus-io/milvus-sdk-node README describes @zilliz/milvus2-sdk-node and its usage.", source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official milvus-io/milvus-sdk-node release v3.0.11 confirms version 3.0.11 of @zilliz/milvus2-sdk-node.", source_url: "https://github.com/milvus-io/milvus-sdk-node/releases/tag/v3.0.11", source_tier: "tier1_official_primary", version_scope: "3.0.11", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official milvus-io/milvus-sdk-node repository presents the source code and project information for @zilliz/milvus2-sdk-node."
    source_url: "https://github.com/milvus-io/milvus-sdk-node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists grpc/grpc-js as a dependency, supporting the requires relationship with tech:grpc-grpc-js."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists grpc/proto-loader as a dependency, supporting the requires relationship with tech:grpc-proto-loader."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists opentelemetry/api as a dependency, supporting the requires relationship with tech:opentelemetry-api."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists dayjs as a dependency, supporting the requires relationship with tech:dayjs."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists lru-cache as a dependency, supporting the requires relationship with tech:lru-cache."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists protobufjs as a dependency, supporting the requires relationship with tech:protobufjs."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official milvus-io/milvus-sdk-node package.json manifest lists winston as a dependency, supporting the requires relationship with tech:winston."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official milvus-io/milvus-sdk-node releases page lists versioned @zilliz/milvus2-sdk-node releases across its history."
    source_url: "https://github.com/milvus-io/milvus-sdk-node/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@zilliz/milvus2-sdk-node"
  install_command: "npm install @zilliz/milvus2-sdk-node"
  module_formats: ["cjs"]
maintainer:
  name: shanghaikid
  type: unknown
---

# @zilliz/milvus2-sdk-node

## Overview
Official Node.js SDK for Milvus vector database. Provides gRPC and HTTP clients for vector similarity search, metadata filtering, and full collection/index/user management.

## When to use
- You are working on a npm project and need: Official Node.js SDK for Milvus vector database. Provides gRPC and HTTP clients for vector similarity search, metadata filtering, and full collection/index/user management.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @zilliz/milvus2-sdk-node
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
- Latest stable recorded at creation: 3.0.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @zilliz/milvus2-sdk-node version 3.0.11 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@zilliz%2fmilvus2-sdk-node | 2026-12-12 |
| `ev-002` | Demand evidence: 334,178 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@zilliz%2Fmilvus2-sdk-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
