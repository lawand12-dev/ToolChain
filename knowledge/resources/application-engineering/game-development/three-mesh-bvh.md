---
schema_version: "2.0.0"
id: "tech:three-mesh-bvh"
record_revision: 3
kind: "library"
name: "Three Mesh Bvh"
aliases: []
summary: "Accelerated raycasting and spatial queries for Three.js meshes using BVH trees."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "three-mesh-bvh", github_repo: "gkjohnson/three-mesh-bvh"}
links:
  official_site: null
  documentation: https://gkjohnson.github.io/three-mesh-bvh/raycast.html
  repository: "https://github.com/gkjohnson/three-mesh-bvh"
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
  note: "Listed on the npm registry at version 0.10.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Accelerated raycasting and spatial queries for Three.js meshes using BVH trees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:threejs
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "three-mesh-bvh is written in TypeScript for use in three.js applications."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "three-mesh-bvh is installed as an npm package in JavaScript projects."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official gkjohnson/three-mesh-bvh LICENSE file states MIT License terms for three-mesh-bvh.", source_url: "https://raw.githubusercontent.com/gkjohnson/three-mesh-bvh/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official gkjohnson/three-mesh-bvh release v0.10.1 confirms three-mesh-bvh version 0.10.1.", source_url: "https://github.com/gkjohnson/three-mesh-bvh/releases/tag/v0.10.1", source_tier: "tier1_official_primary", version_scope: "0.10.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official gkjohnson/three-mesh-bvh repository presents three-mesh-bvh: accelerated raycasting and spatial queries for Three.js meshes using BVH trees.", source_url: "https://github.com/gkjohnson/three-mesh-bvh", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official three-mesh-bvh documentation describes accelerated raycasting and spatial queries for Three.js meshes using BVH trees."
    source_url: "https://gkjohnson.github.io/three-mesh-bvh/raycast.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gkjohnson/three-mesh-bvh repository is the canonical source repository for three-mesh-bvh."
    source_url: "https://github.com/gkjohnson/three-mesh-bvh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official three-mesh-bvh documentation describes accelerated raycasting for three.js meshes."
    source_url: "https://gkjohnson.github.io/three-mesh-bvh/raycast.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "three-mesh-bvh"
  install_command: "npm install three-mesh-bvh"
  module_formats: ["esm", "cjs"]
maintainer:
  name: gkjohnson
  type: unknown
---

# Three Mesh Bvh

## Overview
Accelerated raycasting and spatial queries for Three.js meshes using BVH trees.

## When to use
- You are working on a npm project and need: Accelerated raycasting and spatial queries for Three.js meshes using BVH trees.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install three-mesh-bvh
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
- Latest stable recorded at creation: 0.10.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists three-mesh-bvh version 0.10.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/three-mesh-bvh | 2026-12-12 |
| `ev-002` | Demand evidence: 7,771,699 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/three-mesh-bvh | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
