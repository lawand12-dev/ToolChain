---
schema_version: "2.0.0"
id: "tech:immer"
record_revision: 3
kind: "library"
name: "Immer"
aliases: []
summary: "Create immutable state by writing simpler mutating-style code against a draft proxy."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: [open-source]
external_ids: {npm_package: "immer", github_repo: "immerjs/immer"}
links:
  official_site: null
  documentation: "https://github.com/immerjs/immer/blob/HEAD/readme.md"
  repository: "https://github.com/immerjs/immer"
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
  note: "Listed on the npm registry at version 11.2.14 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.2.14","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-10-07"},{"major":"1","status":"eol","released_at":"2018-01-31","snapshot_path":"knowledge/versions/tech-immer/1.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"2","status":"eol","released_at":"2019-02-02","snapshot_path":"knowledge/versions/tech-immer/2.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"3","status":"eol","released_at":"2019-04-17","snapshot_path":"knowledge/versions/tech-immer/3.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"4","status":"eol","released_at":"2019-09-11","snapshot_path":"knowledge/versions/tech-immer/4.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"5","status":"eol","released_at":"2019-10-30","snapshot_path":"knowledge/versions/tech-immer/5.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"6","status":"eol","released_at":"2020-03-03","snapshot_path":"knowledge/versions/tech-immer/6.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"7","status":"eol","released_at":"2020-06-10","snapshot_path":"knowledge/versions/tech-immer/7.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"8","status":"eol","released_at":"2020-11-17","snapshot_path":"knowledge/versions/tech-immer/8.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"9","status":"eol","released_at":"2021-03-19","snapshot_path":"knowledge/versions/tech-immer/9.md","migration_url":"https://registry.npmjs.org/immer"},{"major":"10","status":"unknown","released_at":"2023-04-17"},{"major":"11","status":"current","released_at":"2025-11-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Create immutable state by writing simpler mutating-style code against a draft proxy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Immer enables immutable state updates that are widely used in React applications, including via Redux Toolkit."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Immer ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - {"target_id": "tech:redux-toolkit", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Redux Toolkit's createReducer automatically uses the immer library to let reducers write simpler immutable updates with mutative code.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official immerjs/immer LICENSE file states MIT License terms for Immer.", source_url: "https://raw.githubusercontent.com/immerjs/immer/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official immerjs/immer release v11.2.14 publishes Immer version 11.2.14.", source_url: "https://github.com/immerjs/immer/releases/tag/v11.2.14", source_tier: "tier1_official_primary", version_scope: "11.2.14", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:redux-toolkit documented: Redux Toolkit's createReducer automatically uses the immer library to let reducers write simpler immutable updates with mutative code.", "source_url": "https://redux.js.org/toolkit/introduction/getting-started", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official immerjs/immer package.json at HEAD defines the Immer package metadata.", source_url: "https://raw.githubusercontent.com/immerjs/immer/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official immerjs/immer repository hosts the Immer source code."
    source_url: "https://github.com/immerjs/immer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official immerjs/immer releases page publishes the Immer release history."
    source_url: "https://github.com/immerjs/immer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "immer"
  install_command: "npm install immer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mweststrate
  type: unknown
---

# Immer

## Overview
Create immutable state by writing simpler mutating-style code against a draft proxy.

## When to use
- You are working on a npm project and need: Create immutable state by writing simpler mutating-style code against a draft proxy.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install immer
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
- Latest stable recorded at creation: 11.2.14 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists immer version 11.2.14 under license MIT (accessed 2026-12-12). | registry.npmjs.org/immer | 2026-12-12 |
| `ev-002` | Demand evidence: 101,134,457 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/immer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
