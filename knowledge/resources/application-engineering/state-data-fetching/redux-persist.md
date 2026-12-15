---
schema_version: "2.0.0"
id: "tech:redux-persist"
record_revision: 3
kind: "library"
name: "Redux Persist"
aliases: []
summary: "Redux state persistence into storage for React apps."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "redux-persist", github_repo: "rt2zz/redux-persist"}
links:
  official_site: null
  documentation: "https://github.com/rt2zz/redux-persist/blob/HEAD/README.md"
  repository: "https://github.com/rt2zz/redux-persist"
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
  note: "Listed on the npm registry at version 6.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-07-27"},{"major":"1","status":"eol","released_at":"2015-09-15","snapshot_path":"knowledge/versions/tech-redux-persist/1.md","migration_url":"https://registry.npmjs.org/redux-persist"},{"major":"2","status":"eol","released_at":"2016-02-23","snapshot_path":"knowledge/versions/tech-redux-persist/2.md","migration_url":"https://registry.npmjs.org/redux-persist"},{"major":"3","status":"eol","released_at":"2016-04-27","snapshot_path":"knowledge/versions/tech-redux-persist/3.md","migration_url":"https://registry.npmjs.org/redux-persist"},{"major":"4","status":"eol","released_at":"2016-12-18","snapshot_path":"knowledge/versions/tech-redux-persist/4.md","migration_url":"https://registry.npmjs.org/redux-persist"},{"major":"5","status":"eol","released_at":"2017-10-24","snapshot_path":"knowledge/versions/tech-redux-persist/5.md","migration_url":"https://registry.npmjs.org/redux-persist"},{"major":"6","status":"current","released_at":"2019-09-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Redux state persistence into storage for React apps."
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
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "redux-persist declares react as a peer dependency for React integrations."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:redux-toolkit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "redux-persist persists and rehydrates Redux store state created with libraries such as Redux Toolkit."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rt2zz/redux-persist LICENSE file is the license text for Redux Persist (MIT).", source_url: "https://github.com/rt2zz/redux-persist/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rt2zz/redux-persist release v6.0.0 confirms version 6.0.0 of Redux Persist.", source_url: "https://github.com/rt2zz/redux-persist/releases/tag/v6.0.0", source_tier: "tier1_official_primary", version_scope: "6.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares Redux Persist: persist and rehydrate redux stores.", source_url: "https://github.com/rt2zz/redux-persist/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository rt2zz/redux-persist is the upstream source repository for Redux Persist."
    source_url: "https://github.com/rt2zz/redux-persist"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists redux among Redux Persist's dependency fields."
    source_url: "https://github.com/rt2zz/redux-persist/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for Redux Persist in the rt2zz/redux-persist repository."
    source_url: "https://github.com/rt2zz/redux-persist/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "redux-persist"
  install_command: "npm install redux-persist"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rt2zz
  type: unknown
---

# Redux Persist

## Overview
Redux state persistence into storage for React apps.

## When to use
- You are working on a npm project and need: Redux state persistence into storage for React apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install redux-persist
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
- Latest stable recorded at creation: 6.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists redux-persist version 6.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/redux-persist | 2026-12-12 |
| `ev-002` | Demand evidence: 2,303,642 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/redux-persist | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
