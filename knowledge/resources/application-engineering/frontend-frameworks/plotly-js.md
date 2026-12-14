---
schema_version: "2.0.0"
id: "tech:plotly-js"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists plotly.js version 4.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/plotly.js", "source_tier": "tier2_registry_advisory", "version_scope": "4.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,037,004 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/plotly.js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms plotly.js module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/plotly.js","source_tier":"tier2_registry_advisory","version_scope":"4.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:plotly-js: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/plotly.js).'
    source_url: https://registry.npmjs.org/plotly.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:culori for tech:plotly-js: npm registry dependencies of plotly.js@4.3.1: ^4.0.2 (source: https://registry.npmjs.org/plotly.js).'
    source_url: https://registry.npmjs.org/plotly.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:maplibre-gl for tech:plotly-js: npm registry dependencies of plotly.js@4.3.1: 6.20.0 (source: https://registry.npmjs.org/plotly.js).'
    source_url: https://registry.npmjs.org/plotly.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/plotly.js). npm time: major 1 last published 2021-07-06; major 3 first published 2024-11-12; zero publishes since'
    source_url: https://registry.npmjs.org/plotly.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
