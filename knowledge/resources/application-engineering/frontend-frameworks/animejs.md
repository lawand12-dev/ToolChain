---
schema_version: "2.0.0"
id: "tech:animejs"
record_revision: 4
kind: "library"
name: "Anime.js"
aliases: []
summary: "Lightweight JavaScript animation engine."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "animejs", github_repo: "juliangarnier/anime"}
links:
  official_site: "https://animejs.com"
  documentation: "https://animejs.com/documentation/"
  repository: "https://github.com/juliangarnier/anime"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.1", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": "2026-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lightweight JavaScript animation engine."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:gsap", relation: "alternative_to", status: "conditional", conditions: "Anime.js is a lightweight JavaScript animation engine, while GSAP is a high-performance animation library for DOM, SVG, canvas and WebGL targets.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:motion", relation: "alternative_to", status: "verified", conditions: "Anime.js animates CSS, SVG, HTML and Canvas targets, while Motion is an animation library for React, Vue and vanilla JS.", evidence_ids: ["ev-005"]}
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Anime.js works with CSS, SVG, HTML, WebGL, WebGPU and Canvas2D objects in browser applications built with frameworks such as React.", evidence_ids: ["ev-005"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official juliangarnier/anime LICENSE.md file is the MIT license text for animejs.", source_url: "https://github.com/juliangarnier/anime/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official package manifest on the default branch declares animejs version 5.0.1 under the MIT license.", source_url: "https://github.com/juliangarnier/anime/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest on the default branch describes animejs as a fast, versatile and lightweight animation engine for the web.", source_url: "https://github.com/juliangarnier/anime/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official package manifest on the default branch declares type module with main ./dist/modules/index.cjs and module ./dist/modules/index.js.", source_url: "https://github.com/juliangarnier/anime/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official repository README states Anime.js works with CSS, SVG, HTML, WebGL, WebGPU and Canvas2D objects."
    source_url: "https://github.com/juliangarnier/anime/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "animejs"
  install_command: "npm install animejs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: juliangarnier
  type: unknown
---

# Anime.js

## Overview
Lightweight JavaScript animation engine.

## When to use
- You are working on a npm project and need: Lightweight JavaScript animation engine.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install animejs
```

## Configuration and usage
See the upstream documentation at https://animejs.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists animejs version 5.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/animejs | 2026-12-12 |
| `ev-002` | Demand evidence: 1,232,988 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/animejs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
