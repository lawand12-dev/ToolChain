---
schema_version: "2.0.0"
id: "tech:meshoptimizer"
record_revision: 3
kind: "library"
name: "Meshoptimizer"
aliases: []
summary: "Mesh optimization library for compressing glTF and 3D geometry data."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "meshoptimizer", github_repo: "zeux/meshoptimizer"}
links:
  official_site: null
  documentation: https://meshoptimizer.org/
  repository: "https://github.com/zeux/meshoptimizer"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-08-07"}, {major: "1", status: "current", released_at: "2025-12-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Mesh optimization library for compressing glTF and 3D geometry data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cpp
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:draco3d
    relation: alternative_to
    conditions: "Both compress or optimize 3D geometry; meshoptimizer optimizes mesh data for glTF assets while draco3d decodes Draco-compressed geometry."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:gltf-transform-core
    relation: works_with
    conditions: "gltf-transform optimizes glTF 3D assets using meshoptimizer when transforming models."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official zeux/meshoptimizer LICENSE.md file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/zeux/meshoptimizer/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official zeux/meshoptimizer release v1.3 confirms the 1.3 release in the meshoptimizer 1.x line.", source_url: "https://github.com/zeux/meshoptimizer/releases/tag/v1.3", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official meshoptimizer site presents meshoptimizer as a mesh optimization library for compressing glTF and 3D geometry data.", source_url: "https://meshoptimizer.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official zeux/meshoptimizer README presents meshoptimizer as a mesh optimization library for compressing 3D geometry data."
    source_url: "https://raw.githubusercontent.com/zeux/meshoptimizer/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official zeux/meshoptimizer releases page publishes the 1.x release history for meshoptimizer."
    source_url: "https://github.com/zeux/meshoptimizer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official zeux/meshoptimizer tags page lists the v1.3 tag for the meshoptimizer 1.x release line."
    source_url: "https://github.com/zeux/meshoptimizer/tags"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official google/draco repository presents Draco as a library for compressing and decompressing 3D geometric meshes and point clouds."
    source_url: "https://github.com/google/draco"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official donmccurdy/gltf-transform repository presents glTF Transform as a library for transforming and optimizing 3D assets."
    source_url: "https://github.com/donmccurdy/gltf-transform"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "meshoptimizer"
  install_command: "npm install meshoptimizer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: zeux
  type: unknown
---

# Meshoptimizer

## Overview
Mesh optimization library for compressing glTF and 3D geometry data.

## When to use
- You are working on a npm project and need: Mesh optimization library for compressing glTF and 3D geometry data.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install meshoptimizer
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
- Latest stable recorded at creation: 1.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists meshoptimizer version 1.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/meshoptimizer | 2026-12-12 |
| `ev-002` | Demand evidence: 28,966,937 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/meshoptimizer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
