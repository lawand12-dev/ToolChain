---
schema_version: "2.0.0"
id: "tech:napi-rs-canvas"
record_revision: 3
kind: "library"
name: "@napi-rs/canvas"
aliases: []
summary: '@napi-rs/canvas is a Google Skia binding to Node.js via Node-API, with 0 system dependencies.'
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source"]
external_ids: {npm_package: "@napi-rs/canvas", github_repo: "Brooooooklyn/canvas"}
links:
  official_site: null
  documentation: "https://github.com/Brooooooklyn/canvas/blob/HEAD/README.md"
  repository: "https://github.com/Brooooooklyn/canvas"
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
  note: "Listed on the npm registry at version 1.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-03-27"}, {major: "1", status: "current", released_at: "2026-05-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Canvas for Node.js with skia backend."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@napi-rs/canvas is a Canvas implementation for Node.js shown creating a canvas with createCanvas in Node usage examples.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:sharp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "@napi-rs/canvas provides a Skia-backed Canvas API for Node.js rendering, while Sharp processes images using libvips.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:html2canvas", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "@napi-rs/canvas provides server-side Canvas rendering in Node.js, while html2canvas renders DOM content to canvas in browsers.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in Brooooooklyn/canvas at HEAD contains the MIT License terms for @napi-rs/canvas.", source_url: "https://github.com/Brooooooklyn/canvas/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.2.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Brooooooklyn/canvas README describes a Google Skia binding to Node.js via Node-API with no system dependencies.", source_url: "https://github.com/Brooooooklyn/canvas/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: @napi-rs/canvas is a Canvas implementation for Node.js shown creating a canvas with createCanvas in Node usage examples.", "source_url": "https://github.com/Brooooooklyn/canvas", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in Brooooooklyn/canvas at HEAD declares @napi-rs/canvas with main entry index.js and description Canvas for Node.js with skia backend.", source_url: "https://github.com/Brooooooklyn/canvas/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "1.2.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Brooooooklyn/canvas release v1.2.1 is published upstream for the @napi-rs/canvas package."
    source_url: "https://github.com/Brooooooklyn/canvas/releases/tag/v1.2.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.1"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Brooooooklyn/canvas). README: ''Google Skia binding to Node.js via Node-API, 0 System dependencies!'''
    source_url: https://github.com/Brooooooklyn/canvas
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@napi-rs/canvas"
  install_command: "npm install @napi-rs/canvas"
  module_formats: ["cjs"]
maintainer:
  name: broooooklyn
  type: unknown
---

# @napi-rs/canvas

## Overview
Canvas for Node.js with skia backend.

## When to use
- You are working on a npm project and need: Canvas for Node.js with skia backend.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @napi-rs/canvas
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
- Latest stable recorded at creation: 1.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @napi-rs/canvas version 1.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@napi-rs%2fcanvas | 2026-12-12 |
| `ev-002` | Demand evidence: 63,627,120 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@napi-rs/canvas | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
