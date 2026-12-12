---
schema_version: "2.0.0"
id: "tech:zilliz-milvus2-sdk-node"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.11", lts: null, tracked_majors: []}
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
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @zilliz/milvus2-sdk-node version 3.0.11 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@zilliz%2fmilvus2-sdk-node", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 334,178 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@zilliz%2Fmilvus2-sdk-node", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @zilliz/milvus2-sdk-node module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40zilliz%2Fmilvus2-sdk-node","source_tier":"tier2_registry_advisory","version_scope":"3.0.11","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@zilliz/milvus2-sdk-node"
  install_command: "npm install @zilliz/milvus2-sdk-node"
  module_formats: ["cjs"]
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
