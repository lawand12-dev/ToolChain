---
schema_version: "2.0.0"
id: "tech:fabric"
record_revision: 3
kind: "library"
name: "Fabric.js"
aliases: []
summary: "Canvas library for interactive object model SVG and raster graphics."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "fabric", github_repo: "fabricjs/fabric"}
links:
  official_site: null
  documentation: "https://github.com/fabricjs/fabric.js/blob/HEAD/README.md"
  repository: "https://github.com/fabricjs/fabric"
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
  note: "Listed on the npm registry at version 7.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-08-16"},{"major":"1","status":"eol","released_at":"2013-01-04","snapshot_path":"knowledge/versions/tech-fabric/1.md","migration_url":"https://registry.npmjs.org/fabric"},{"major":"2","status":"eol","released_at":"2018-02-04","snapshot_path":"knowledge/versions/tech-fabric/2.md","migration_url":"https://registry.npmjs.org/fabric"},{"major":"3","status":"eol","released_at":"2019-05-19","snapshot_path":"knowledge/versions/tech-fabric/3.md","migration_url":"https://registry.npmjs.org/fabric"},{"major":"4","status":"eol","released_at":"2020-08-06","snapshot_path":"knowledge/versions/tech-fabric/4.md","migration_url":"https://registry.npmjs.org/fabric"},{"major":"5","status":"unknown","released_at":"2022-02-05"},{"major":"6","status":"unknown","released_at":"2024-06-29"},{"major":"7","status":"current","released_at":"2025-12-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Canvas library for interactive object model SVG and raster graphics."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jsdom
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:konva"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both target 2D canvas graphics in the browser, while Fabric uses an object model and Konva uses a scene graph."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fabric can run in Node.js environments where jsdom and node-canvas provide canvas support."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fabricjs/fabric.js LICENSE file states MIT License terms for Fabric.js.", source_url: "https://raw.githubusercontent.com/fabricjs/fabric.js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "7.4.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Fabric.js README describes a simple and powerful JavaScript HTML5 canvas library.", source_url: "https://github.com/fabricjs/fabric.js/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official fabric package.json describes Fabric as an object model for HTML5 canvas and an SVG-to-canvas parser backed by jsdom and node-canvas.", source_url: "https://raw.githubusercontent.com/fabricjs/fabric.js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official fabricjs/fabric.js releases page publishes the project versioned release history."
    source_url: "https://github.com/fabricjs/fabric.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official fabric package.json description states Fabric is backed by jsdom and node-canvas."
    source_url: "https://raw.githubusercontent.com/fabricjs/fabric.js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fabricjs/fabric.js releases page lists published releases used to track the current release line."
    source_url: "https://github.com/fabricjs/fabric.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Konva website presents Konva as a JavaScript canvas 2d library for interactive canvas applications."
    source_url: "https://konvajs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js website presents Node.js as a JavaScript runtime environment."
    source_url: "https://nodejs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fabric"
  install_command: "npm install fabric"
  module_formats: ["esm", "cjs"]
maintainer:
  name: kangax
  type: unknown
---

# Fabric.js

## Overview
Canvas library for interactive object model SVG and raster graphics.

## When to use
- You are working on a npm project and need: Canvas library for interactive object model SVG and raster graphics.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fabric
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
- Latest stable recorded at creation: 7.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fabric version 7.4.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/fabric | 2026-12-12 |
| `ev-002` | Demand evidence: 1,503,597 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fabric | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
