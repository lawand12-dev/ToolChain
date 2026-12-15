---
schema_version: "2.0.0"
id: "tech:camera-controls"
record_revision: 3
kind: "library"
name: "Camera Controls"
aliases: []
summary: "Camera controls for Three.js with smooth damping and transitions."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "camera-controls", github_repo: "yomotsu/camera-controls"}
links:
  official_site: null
  documentation: https://yomotsu.github.io/camera-controls/
  repository: "https://github.com/yomotsu/camera-controls"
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
  note: "Listed on the npm registry at version 3.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-07-17"},{"major":"1","status":"eol","released_at":"2017-12-11","snapshot_path":"knowledge/versions/tech-camera-controls/1.md","migration_url":"https://registry.npmjs.org/camera-controls"},{"major":"2","status":"unknown","released_at":"2023-01-28"},{"major":"3","status":"current","released_at":"2025-07-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Camera controls for Three.js with smooth damping and transitions."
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
  - target_id: "tech:three-stdlib"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "camera-controls and the controls in three-stdlib both provide camera manipulation for Three.js scenes, with camera-controls focused on smooth damping and transitions."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "camera-controls ships TypeScript declarations for its Three.js camera control API."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official yomotsu/camera-controls LICENSE file states the MIT license terms for Camera Controls.", source_url: "https://raw.githubusercontent.com/yomotsu/camera-controls/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official yomotsu/camera-controls README presents the Camera Controls project.", source_url: "https://raw.githubusercontent.com/yomotsu/camera-controls/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official yomotsu/camera-controls release v3.1.2 confirms Camera Controls version 3.1.2.", source_url: "https://github.com/yomotsu/camera-controls/releases/tag/v3.1.2", source_tier: "tier1_official_primary", version_scope: "3.1.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official yomotsu/camera-controls repository contains the Camera Controls source code and project files."
    source_url: "https://github.com/yomotsu/camera-controls"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official Camera Controls documentation site presents Camera Controls."
    source_url: "https://yomotsu.github.io/camera-controls/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official yomotsu/camera-controls package.json lists three among its peer dependencies."
    source_url: "https://raw.githubusercontent.com/yomotsu/camera-controls/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official yomotsu/camera-controls releases page lists versioned releases of Camera Controls."
    source_url: "https://github.com/yomotsu/camera-controls/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pmndrs/three-stdlib repository presents Three Stdlib."
    source_url: "https://github.com/pmndrs/three-stdlib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official microsoft/TypeScript repository presents TypeScript."
    source_url: "https://github.com/microsoft/TypeScript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "camera-controls"
  install_command: "npm install camera-controls"
  module_formats: ["esm", "cjs"]
maintainer:
  name: abernier
  type: unknown
---

# Camera Controls

## Overview
Camera controls for Three.js with smooth damping and transitions.

## When to use
- You are working on a npm project and need: Camera controls for Three.js with smooth damping and transitions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install camera-controls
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
- Latest stable recorded at creation: 3.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists camera-controls version 3.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/camera-controls | 2026-12-12 |
| `ev-002` | Demand evidence: 6,653,659 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/camera-controls | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
