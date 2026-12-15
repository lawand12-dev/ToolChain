---
schema_version: "2.0.0"
id: "tech:redux-thunk"
record_revision: 3
kind: "library"
name: "redux-thunk"
aliases: []
summary: Redux Thunk is thunk middleware for Redux, allowing writing functions with logic inside that can interact with a Redux store's dispatch and getState methods.
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "redux-thunk", github_repo: "reduxjs/redux-thunk"}
links:
  official_site: null
  documentation: "https://github.com/reduxjs/redux-thunk/blob/HEAD/README.md"
  repository: "https://github.com/reduxjs/redux-thunk"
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
  note: "Listed on the npm registry at version 3.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-07-13"},{"major":"1","status":"eol","released_at":"2015-09-17","snapshot_path":"knowledge/versions/tech-redux-thunk/1.md","migration_url":"https://registry.npmjs.org/redux-thunk"},{"major":"2","status":"unknown","released_at":"2016-03-06"},{"major":"3","status":"current","released_at":"2023-12-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Thunk middleware for Redux."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:redux
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:redux-toolkit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Redux Toolkit includes thunk support for Redux, complementing the standalone redux-thunk middleware."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:react-redux"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "redux-thunk is Redux middleware that works alongside react-redux when dispatching async actions in React."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official reduxjs/redux-thunk LICENSE.md file is the license text for redux-thunk (MIT).", source_url: "https://github.com/reduxjs/redux-thunk/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official reduxjs/redux-thunk release v3.1.0 confirms version 3.1.0 of redux-thunk.", source_url: "https://github.com/reduxjs/redux-thunk/releases/tag/v3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares redux-thunk: Thunk middleware for Redux.", source_url: "https://github.com/reduxjs/redux-thunk/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository reduxjs/redux-thunk is the upstream source repository for redux-thunk."
    source_url: "https://github.com/reduxjs/redux-thunk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists redux among redux-thunk's dependency fields."
    source_url: "https://github.com/reduxjs/redux-thunk/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for redux-thunk in the reduxjs/redux-thunk repository."
    source_url: "https://github.com/reduxjs/redux-thunk/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/reduxjs/redux-thunk). README: ''Thunk middleware for Redux. It allows writing functions with logic inside that can interact with a Redux store''s dispatch and getState met…'
    source_url: https://github.com/reduxjs/redux-thunk
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "redux-thunk"
  install_command: "npm install redux-thunk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: gaearon
  type: unknown
---

# redux-thunk

## Overview
Thunk middleware for Redux.

## When to use
- You are working on a npm project and need: Thunk middleware for Redux.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install redux-thunk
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
- Latest stable recorded at creation: 3.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists redux-thunk version 3.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/redux-thunk | 2026-12-12 |
| `ev-002` | Demand evidence: 55,950,444 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/redux-thunk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
