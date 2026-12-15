---
schema_version: "2.0.0"
id: "tech:plotly-js"
record_revision: 3
kind: "library"
name: "Plotly.js"
aliases: []
summary: "Interactive charting library supporting statistical, geographic and 3D plots."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "plotly.js", github_repo: "plotly/plotly"}
links:
  official_site: null
  documentation: https://github.com/plotly/plotly.js#readme
  repository: "https://github.com/plotly/plotly"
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
  note: "Listed on the npm registry at version 4.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-11-17"},{"major":"2","status":"unknown","released_at":"2021-06-07"},{"major":"3","status":"unknown","released_at":"2025-01-27"},{"major":"4","status":"current","released_at":"2026-08-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Interactive charting library supporting statistical, geographic and 3D plots."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:culori
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:maplibre-gl
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:chart-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Plotly.js and Chart.js both render interactive charts in browsers, while Plotly.js also covers statistical, geographic, and 3D plots."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official plotly/plotly.js LICENSE file states the MIT license terms for Plotly.js.", source_url: "https://raw.githubusercontent.com/plotly/plotly.js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official plotly/plotly.js README presents the Plotly.js project.", source_url: "https://raw.githubusercontent.com/plotly/plotly.js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official plotly/plotly.js release v4.3.1 confirms Plotly.js version 4.3.1.", source_url: "https://github.com/plotly/plotly.js/releases/tag/v4.3.1", source_tier: "tier1_official_primary", version_scope: "4.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official plotly/plotly.js repository presents the Plotly.js project and its source code."
    source_url: "https://github.com/plotly/plotly.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official plotly/plotly.js package.json lists culori among the Plotly.js dependencies."
    source_url: "https://raw.githubusercontent.com/plotly/plotly.js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official plotly/plotly.js package.json lists maplibre-gl among the Plotly.js dependencies."
    source_url: "https://raw.githubusercontent.com/plotly/plotly.js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official plotly/plotly.js releases page lists versioned releases of Plotly.js."
    source_url: "https://github.com/plotly/plotly.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official chartjs/Chart.js repository presents Chart.js."
    source_url: "https://github.com/chartjs/Chart.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "plotly.js"
  install_command: "npm install plotly.js"
  module_formats: ["cjs"]
maintainer:
  name: chriddyp
  type: unknown
---

# Plotly.js

## Overview
Interactive charting library supporting statistical, geographic and 3D plots.

## When to use
- You are working on a npm project and need: Interactive charting library supporting statistical, geographic and 3D plots.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install plotly.js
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
- Latest stable recorded at creation: 4.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists plotly.js version 4.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/plotly.js | 2026-12-12 |
| `ev-002` | Demand evidence: 1,037,004 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/plotly.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
