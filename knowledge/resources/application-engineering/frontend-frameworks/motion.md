---
schema_version: "2.0.0"
id: "tech:motion"
record_revision: 3
kind: "library"
name: "Motion"
aliases: []
summary: "Animation library for React, Vue and vanilla JS (successor to Framer Motion) with gestures and layout animation."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {npm_package: "motion", github_repo: "motiondivision/motion"}
links:
  official_site: null
  documentation: "https://motion.dev/docs/react"
  repository: "https://github.com/motiondivision/motion"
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
  note: "Listed on the npm registry at version 15.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-12-26"},{"major":"1","status":"eol","released_at":"2016-05-12","snapshot_path":"knowledge/versions/tech-motion/1.md","migration_url":"https://registry.npmjs.org/motion"},{"major":"2","status":"eol","released_at":"2016-06-15","snapshot_path":"knowledge/versions/tech-motion/2.md","migration_url":"https://registry.npmjs.org/motion"},{"major":"3","status":"eol","released_at":"2016-07-14","snapshot_path":"knowledge/versions/tech-motion/3.md","migration_url":"https://registry.npmjs.org/motion"},{"major":"4","status":"eol","released_at":"2016-07-28","snapshot_path":"knowledge/versions/tech-motion/4.md","migration_url":"https://registry.npmjs.org/motion"},{"major":"6","status":"eol","released_at":"2021-03-20","snapshot_path":"knowledge/versions/tech-motion/6.md","migration_url":"https://registry.npmjs.org/motion"},{"major":"10","status":"unknown","released_at":"2021-09-14"},{"major":"11","status":"unknown","released_at":"2024-11-12"},{"major":"12","status":"unknown","released_at":"2025-01-20"},{"major":"13","status":"unknown","released_at":"2026-08-05"},{"major":"14","status":"unknown","released_at":"2026-10-02"},{"major":"15","status":"current","released_at":"2026-12-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Animation library for React, Vue and vanilla JS (successor to Framer Motion) with gestures and layout animation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Motion for React, previously Framer Motion, is a React animation library whose motion components extend React's event system.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:gsap", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Motion and GSAP both animate DOM properties in the browser; Motion emphasizes React components and gestures while GSAP exposes a timeline-based imperative API.", "status": "conditional", "evidence_ids": ["ev-002", "ev-007"]}
  - {"target_id": "tech:vue", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Motion ships React, Vue and vanilla entry points from the same animation package.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Motion LICENSE.md in motiondivision/motion states MIT license terms for the motion package.", source_url: "https://raw.githubusercontent.com/motiondivision/motion/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Motion documentation index covers React, Vue and vanilla JavaScript usage of the motion animation package.", source_url: "https://motion.dev/docs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:react documented: Motion for React, previously Framer Motion, is a React animation library whose motion components extend React's event system.", "source_url": "https://motion.dev/docs/react", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official packages/motion/package.json declares main dist/cjs/index.js and module dist/es/index.mjs entry points for motion.", source_url: "https://raw.githubusercontent.com/motiondivision/motion/HEAD/packages/motion/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official packages/motion/package.json lists author Matt Perry for the motion package."
    source_url: "https://raw.githubusercontent.com/motiondivision/motion/HEAD/packages/motion/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official motiondivision/motion releases page publishes the motion release history used to track current majors."
    source_url: "https://github.com/motiondivision/motion/releases"
    source_tier: "tier1_official_primary"
    version_scope: "15.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official GSAP GitHub repository describes GSAP as a JavaScript animation library for DOM, SVG, canvas and WebGL."
    source_url: "https://github.com/greensock/GSAP"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "motion"
  install_command: "npm install motion"
  module_formats: ["esm", "cjs"]
maintainer:
  name: popmotion
  type: unknown
---

# Motion

## Overview
Animation library for React, Vue and vanilla JS (successor to Framer Motion) with gestures and layout animation.

## When to use
- You are working on a npm project and need: Animation library for React, Vue and vanilla JS (successor to Framer Motion) with gestures and layout animation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install motion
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
- Latest stable recorded at creation: 15.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists motion version 15.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/motion | 2026-12-12 |
| `ev-002` | Demand evidence: 43,660,718 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/motion | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
