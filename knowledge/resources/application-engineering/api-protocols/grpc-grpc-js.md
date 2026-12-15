---
schema_version: "2.0.0"
id: "tech:grpc-grpc-js"
record_revision: 3
kind: "library"
name: "@grpc/grpc-js"
aliases: []
summary: "gRPC Library for Node - pure JS implementation."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@grpc/grpc-js", github_repo: "grpc/grpc-node"}
links:
  official_site: "https://grpc.io/"
  documentation: "https://grpc.io/docs/languages/node/"
  repository: "https://github.com/grpc/grpc-node"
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
  note: "Listed on the npm registry at version 1.14.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.14.7", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-04-30"}, {major: "1", status: "current", released_at: "2020-04-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: gRPC Library for Node - pure JS implementation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:grpc", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "@grpc/grpc-js is the pure JavaScript gRPC client installed for Node.js gRPC applications.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:grpc-proto-loader", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The README recommends using @grpc/proto-loader for .proto files and loading the resulting package definition into @grpc/grpc-js with loadPackageDefinition.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@grpc/grpc-js is the pure JavaScript gRPC client implementation for Node.js.", "status": "conditional", "evidence_ids": ["ev-006"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official grpc/grpc-node LICENSE file states Apache License Version 2.0 terms for @grpc/grpc-js.", "source_url": "https://raw.githubusercontent.com/grpc/grpc-node/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official grpc/grpc-node packages/grpc-js documentation presents @grpc/grpc-js as a pure JavaScript gRPC client for Node.js.", "source_url": "https://github.com/grpc/grpc-node/tree/master/packages/grpc-js", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:grpc documented: @grpc/grpc-js is the pure JavaScript gRPC client installed for Node.js gRPC applications.", "source_url": "https://github.com/grpc/grpc-node/tree/master/packages/grpc-js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official grpc/grpc-node release @grpc/grpc-js@1.14.7 confirms @grpc/grpc-js version 1.14.7.", "source_url": "https://github.com/grpc/grpc-node/releases/tag/%40grpc%2Fgrpc-js%401.14.7", "source_tier": "tier1_official_primary", "version_scope": "1.14.7", "observed_at": "2026-12-15"}
  - id: "ev-005"
    claim: "Official grpc/grpc-node releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/grpc/grpc-node/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Node.js site presents Node.js with the tagline Run JavaScript Everywhere."
    source_url: "https://nodejs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@grpc/grpc-js"
  install_command: "npm install @grpc/grpc-js"
  module_formats: ["cjs"]
maintainer:
  name: murgatroid99
  type: unknown
---

# @grpc/grpc-js

## Overview
gRPC Library for Node - pure JS implementation.

## When to use
- You are working on a npm project and need: gRPC Library for Node - pure JS implementation.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @grpc/grpc-js
```

## Configuration and usage
See the upstream documentation at https://grpc.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.14.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @grpc/grpc-js version 1.14.7 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@grpc%2fgrpc-js | 2026-12-12 |
| `ev-002` | Demand evidence: 95,320,144 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@grpc/grpc-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
