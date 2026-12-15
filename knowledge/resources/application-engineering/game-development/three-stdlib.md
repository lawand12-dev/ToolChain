---
schema_version: "2.0.0"
id: "tech:three-stdlib"
record_revision: 3
kind: "library"
name: "Three Stdlib"
aliases: []
summary: "Standalone Three.js examples modules published as typed npm packages."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "three-stdlib", github_repo: "pmndrs/three-stdlib"}
links:
  official_site: null
  documentation: "https://github.com/pmndrs/three-stdlib/blob/HEAD/README.md"
  repository: "https://github.com/pmndrs/three-stdlib"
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
  note: "Listed on the npm registry at version 2.36.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.36.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-02-24"}, {major: "1", status: "unknown", released_at: "2021-03-12"}, {major: "2", status: "current", released_at: "2021-04-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Standalone Three.js examples modules published as typed npm packages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:draco3d
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:threejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "three-stdlib is a stand-alone helper library for Three.js scenes and loaders."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:babylonjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both support browser 3D graphics; three-stdlib extends Three.js while Babylon.js is a full 3D engine."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official three-stdlib LICENSE file states MIT License terms for the package.", source_url: "https://raw.githubusercontent.com/pmndrs/three-stdlib/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pmndrs/three-stdlib release v2.36.1 confirms three-stdlib version 2.36.1.", source_url: "https://github.com/pmndrs/three-stdlib/releases/tag/v2.36.1", source_tier: "tier1_official_primary", version_scope: "2.36.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official three-stdlib package.json at HEAD describes three-stdlib as a stand-alone library.", source_url: "https://raw.githubusercontent.com/pmndrs/three-stdlib/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pmndrs/three-stdlib repository publishes the three-stdlib source code."
    source_url: "https://github.com/pmndrs/three-stdlib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official three-stdlib package.json at HEAD lists @types/draco3d among its dependencies."
    source_url: "https://raw.githubusercontent.com/pmndrs/three-stdlib/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Three.js repository describes Three.js as a JavaScript 3D library for WebGL rendering."
    source_url: "https://github.com/mrdoob/three.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Babylon.js repository describes Babylon.js as a 3D engine and rendering framework for the web."
    source_url: "https://github.com/BabylonJS/Babylon.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "three-stdlib"
  install_command: "npm install three-stdlib"
  module_formats: ["esm", "cjs"]
maintainer:
  name: drcmda
  type: unknown
---

# Three Stdlib

## Overview
Standalone Three.js examples modules published as typed npm packages.

## When to use
- You are working on a npm project and need: Standalone Three.js examples modules published as typed npm packages.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install three-stdlib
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
- Latest stable recorded at creation: 2.36.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists three-stdlib version 2.36.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/three-stdlib | 2026-12-12 |
| `ev-002` | Demand evidence: 6,527,488 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/three-stdlib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
