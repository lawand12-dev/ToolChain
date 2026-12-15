---
schema_version: "2.0.0"
id: "tech:culori"
record_revision: 3
kind: "library"
name: "Culori"
aliases: []
summary: "Culori color library handling many color spaces in TypeScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "culori", github_repo: "Evercoder/culori"}
links:
  official_site: null
  documentation: https://culorijs.org
  repository: "https://github.com/Evercoder/culori"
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
  note: "Listed on the npm registry at version 4.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-27"},{"major":"1","status":"eol","released_at":"2021-10-01","snapshot_path":"knowledge/versions/tech-culori/1.md","migration_url":"https://registry.npmjs.org/culori"},{"major":"2","status":"unknown","released_at":"2021-10-13"},{"major":"3","status":"unknown","released_at":"2023-02-23"},{"major":"4","status":"current","released_at":"2024-01-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Culori color library handling many color spaces in TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:plotly-js
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:preline
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: "tech:colord"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "culori and Colord are both JavaScript color libraries; culori covers many color spaces with interpolation while Colord emphasises a small immutable API."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official danburzo/culori LICENSE file contains the MIT License text for culori.", source_url: "https://raw.githubusercontent.com/danburzo/culori/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official danburzo/culori release v4.0.2 is the culori 4.0.2 release recorded for this package.", source_url: "https://github.com/danburzo/culori/releases/tag/v4.0.2", source_tier: "tier1_official_primary", version_scope: "4.0.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v4.0.2 sets name culori, version 4.0.2, license MIT, type module, main ./bundled/culori.cjs and module ./bundled/culori.min.mjs.", source_url: "https://raw.githubusercontent.com/danburzo/culori/v4.0.2/package.json", source_tier: "tier1_official_primary", version_scope: "4.0.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package.json at tag v4.0.2 lists Dan Burzo as the culori author."
    source_url: "https://raw.githubusercontent.com/danburzo/culori/v4.0.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official culori project site is published at culorijs.org."
    source_url: "https://culorijs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official danburzo/culori releases page lists the 4.x release history for this package."
    source_url: "https://github.com/danburzo/culori/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official plotly.js package.json at HEAD lists culori ^4.0.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/plotly/plotly.js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official preline package.json at HEAD lists culori ^4.0.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/htmlstreamofficial/preline/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.2"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official omgovich/colord repository describes Colord as a small, fast, immutable color library written in strict TypeScript."
    source_url: "https://github.com/omgovich/colord"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "culori"
  install_command: "npm install culori"
  module_formats: ["esm", "cjs"]
maintainer:
  name: danburzo
  type: unknown
---

# Culori

## Overview
Culori color library handling many color spaces in TypeScript.

## When to use
- You are working on a npm project and need: Culori color library handling many color spaces in TypeScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install culori
```

## Configuration and usage
See the upstream documentation at https://github.com/Evercoder/culori#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists culori version 4.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/culori | 2026-12-12 |
| `ev-002` | Demand evidence: 8,005,382 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/culori | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
