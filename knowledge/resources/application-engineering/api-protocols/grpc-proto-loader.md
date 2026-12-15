---
schema_version: "2.0.0"
id: "tech:grpc-proto-loader"
record_revision: 3
kind: "library"
name: "@grpc/proto-loader"
aliases: []
summary: "gRPC utility library for loading .proto files."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@grpc/proto-loader", github_repo: "grpc/grpc-node"}
links:
  official_site: "https://grpc.io/"
  documentation: "https://grpc.io/docs/languages/node/quickstart/"
  repository: https://github.com/grpc/grpc-node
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
  note: "Listed on the npm registry at version 0.8.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-04-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: gRPC utility library for loading .proto files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:grpc-grpc-js", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The usage example loads a package definition with @grpc/proto-loader and passes it to loadPackageDefinition on @grpc/grpc-js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:grpc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The package is the gRPC Protobuf Loader for loading .proto files into gRPC applications.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:protobuf", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@grpc/proto-loader loads .proto files with Protobuf.js so they can be used by gRPC applications.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official grpc/grpc-node LICENSE file is the Apache License 2.0 text for the repository containing @grpc/proto-loader.", source_url: "https://github.com/grpc/grpc-node/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official grpc/grpc-node release tag @grpc/proto-loader@0.8.1 confirms version 0.8.1 of @grpc/proto-loader.", source_url: "https://github.com/grpc/grpc-node/releases/tag/@grpc/proto-loader@0.8.1", source_tier: "tier1_official_primary", version_scope: "0.8.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:grpc-grpc-js documented: The usage example loads a package definition with @grpc/proto-loader and passes it to loadPackageDefinition on @grpc/grpc-js.", "source_url": "https://github.com/grpc/grpc-node/tree/master/packages/proto-loader", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag @grpc/proto-loader@0.8.1 declares a main entry of build/src/index.js.", source_url: "https://github.com/grpc/grpc-node/blob/@grpc/proto-loader@0.8.1/packages/proto-loader/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag @grpc/proto-loader@0.8.1 declares @grpc/proto-loader version 0.8.1 under the Apache-2.0 license."
    source_url: "https://github.com/grpc/grpc-node/blob/@grpc/proto-loader@0.8.1/packages/proto-loader/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.8.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official proto-loader README describes it as a utility package for loading .proto files for use with gRPC using Protobuf.js."
    source_url: "https://github.com/grpc/grpc-node/blob/HEAD/packages/proto-loader/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@grpc/proto-loader"
  install_command: "npm install @grpc/proto-loader"
  module_formats: ["cjs"]
maintainer:
  name: murgatroid99
  type: unknown
---

# @grpc/proto-loader

## Overview
gRPC utility library for loading .proto files.

## When to use
- You are working on a npm project and need: gRPC utility library for loading .proto files.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @grpc/proto-loader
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
- Latest stable recorded at creation: 0.8.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @grpc/proto-loader version 0.8.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@grpc%2fproto-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 122,503,806 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@grpc/proto-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
