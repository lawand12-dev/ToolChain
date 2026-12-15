---
schema_version: "2.0.0"
id: "tech:pinecone-database-pinecone"
record_revision: 3
kind: "library"
name: "@pinecone-database/pinecone"
aliases: []
summary: "The official Pinecone TypeScript SDK for building full-text and vector search applications."
primary_category: "data-systems"
subcategory: "vector-databases"
tags: ["open-source"]
external_ids: {npm_package: "@pinecone-database/pinecone", github_repo: "pinecone-io/pinecone-ts-client"}
links:
  official_site: null
  documentation: "https://github.com/pinecone-io/pinecone-ts-client/blob/HEAD/README.md"
  repository: "https://github.com/pinecone-io/pinecone-ts-client"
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
  note: "Listed on the npm registry at version 10.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.0.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-01-20"}, {major: "1", status: "unknown", released_at: "2023-09-07"}, {major: "2", status: "unknown", released_at: "2024-01-16"}, {major: "3", status: "unknown", released_at: "2024-07-19"}, {major: "4", status: "unknown", released_at: "2024-10-23"}, {major: "5", status: "unknown", released_at: "2025-02-15"}, {major: "6", status: "unknown", released_at: "2025-05-10"}, {major: "7", status: "unknown", released_at: "2026-01-31"}, {major: "8", status: "unknown", released_at: "2026-06-16"}, {major: "9", status: "unknown", released_at: "2026-09-09"}, {major: "10", status: "current", released_at: "2026-12-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official Pinecone TypeScript SDK for building full-text and vector search applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:pinecone", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The TypeScript SDK quickstart creates an index, adds vectors with embeddings and queries them with index.query().", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:qdrant", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "The @pinecone-database/pinecone SDK connects TypeScript applications to Pinecone, while Qdrant is a separate vector database.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:weaviate", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Pinecone and Weaviate are both managed vector database services reached through their client SDKs.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in pinecone-io/pinecone-ts-client at HEAD contains the Apache License 2.0 terms for @pinecone-database/pinecone.", source_url: "https://github.com/pinecone-io/pinecone-ts-client/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "10.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in pinecone-io/pinecone-ts-client is titled Pinecone TypeScript SDK and documents the TypeScript client.", source_url: "https://github.com/pinecone-io/pinecone-ts-client/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:pinecone documented: The TypeScript SDK quickstart creates an index, adds vectors with embeddings and queries them with index.query().", "source_url": "https://github.com/pinecone-io/pinecone-ts-client", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in pinecone-io/pinecone-ts-client at HEAD declares @pinecone-database/pinecone at version 10.0.0 with main entry dist/index.js.", source_url: "https://github.com/pinecone-io/pinecone-ts-client/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "10.0.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official pinecone-io/pinecone-ts-client release v10.0.0 is published upstream for the @pinecone-database/pinecone package."
    source_url: "https://github.com/pinecone-io/pinecone-ts-client/releases/tag/v10.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "10.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@pinecone-database/pinecone"
  install_command: "npm install @pinecone-database/pinecone"
  module_formats: ["cjs"]
maintainer:
  name: pinecone-ops
  type: unknown
---

# @pinecone-database/pinecone

## Overview
The official Pinecone TypeScript SDK for building full-text and vector search applications.

## When to use
- You are working on a npm project and need: The official Pinecone TypeScript SDK for building full-text and vector search applications.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @pinecone-database/pinecone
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
- Latest stable recorded at creation: 10.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @pinecone-database/pinecone version 10.0.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@pinecone-database%2fpinecone | 2026-12-12 |
| `ev-002` | Demand evidence: 1,144,699 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@pinecone-database%2Fpinecone | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
