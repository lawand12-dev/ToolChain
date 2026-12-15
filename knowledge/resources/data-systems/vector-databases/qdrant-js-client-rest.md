---
schema_version: "2.0.0"
id: "tech:qdrant-js-client-rest"
record_revision: 3
kind: "library"
name: "Qdrant JS Client"
aliases: []
summary: "Qdrant JavaScript client (REST) for connecting to the Qdrant vector database from Node.js and browsers."
primary_category: "data-systems"
subcategory: "vector-databases"
tags: ["open-source"]
external_ids: {npm_package: "@qdrant/js-client-rest", github_repo: "qdrant/qdrant-js"}
links:
  official_site: null
  documentation: "https://qdrant.tech/documentation/platforms/js/"
  repository: "https://github.com/qdrant/qdrant-js"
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
  note: "Listed on the npm registry at version 1.20.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.20.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2023-04-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Qdrant JavaScript client (REST) for connecting to the Qdrant vector database from Node.js and browsers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:grpc"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "@qdrant/js-client-rest speaks REST to Qdrant while gRPC-based clients speak gRPC to services; the qdrant-js README lists both the REST and gRPC Qdrant JavaScript clients."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:qdrant"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The qdrant-js README lists @qdrant/js-client-rest as the lightweight REST client for Qdrant."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official qdrant/qdrant-js LICENSE contains Apache License 2.0 terms for the Qdrant JavaScript clients.", source_url: "https://raw.githubusercontent.com/qdrant/qdrant-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official qdrant-js README lists @qdrant/js-client-rest as the lightweight REST client for Qdrant and @qdrant/js-client-grpc as the gRPC client.", source_url: "https://raw.githubusercontent.com/qdrant/qdrant-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/js-client-rest/package.json sets main ./dist/cjs/index.js with ESM exports for @qdrant/js-client-rest.", source_url: "https://raw.githubusercontent.com/qdrant/qdrant-js/HEAD/packages/js-client-rest/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official packages/js-client-rest/package.json declares @qdrant/js-client-rest under Apache-2.0 license."
    source_url: "https://raw.githubusercontent.com/qdrant/qdrant-js/HEAD/packages/js-client-rest/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/js-client-rest/package.json declares dependency undici 7.29.1 for @qdrant/js-client-rest."
    source_url: "https://raw.githubusercontent.com/qdrant/qdrant-js/HEAD/packages/js-client-rest/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@qdrant/js-client-rest"
  install_command: "npm install @qdrant/js-client-rest"
  module_formats: ["esm", "cjs"]
maintainer:
  name: qdrant-tech
  type: unknown
---

# Qdrant JS Client

## Overview
Qdrant JavaScript client (REST) for connecting to the Qdrant vector database from Node.js and browsers.

## When to use
- You are working on a npm project and need: Qdrant JavaScript client (REST) for connecting to the Qdrant vector database from Node.js and browsers.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @qdrant/js-client-rest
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
- Latest stable recorded at creation: 1.20.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @qdrant/js-client-rest version 1.20.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@qdrant%2fjs-client-rest | 2026-12-12 |
| `ev-002` | Demand evidence: 1,002,429 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@qdrant%2Fjs-client-rest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
