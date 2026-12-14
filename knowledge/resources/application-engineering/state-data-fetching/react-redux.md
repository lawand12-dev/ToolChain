---
schema_version: "2.0.0"
id: "tech:react-redux"
record_revision: 2
kind: "library"
name: "react-redux"
aliases: []
summary: React Redux provides the official React bindings for Redux, described as performant and flexible.
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "react-redux", github_repo: "reduxjs/react-redux"}
links:
  official_site: null
  documentation: https://redux.js.org/react-redux
  repository: "https://github.com/reduxjs/react-redux"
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
  note: "Listed on the npm registry at version 9.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-07-11"},{"major":"1","status":"eol","released_at":"2015-08-24","snapshot_path":"knowledge/versions/tech-react-redux/1.md","migration_url":"https://registry.npmjs.org/react-redux"},{"major":"2","status":"eol","released_at":"2015-09-01","snapshot_path":"knowledge/versions/tech-react-redux/2.md","migration_url":"https://registry.npmjs.org/react-redux"},{"major":"3","status":"eol","released_at":"2015-09-24","snapshot_path":"knowledge/versions/tech-react-redux/3.md","migration_url":"https://registry.npmjs.org/react-redux"},{"major":"4","status":"eol","released_at":"2015-10-15","snapshot_path":"knowledge/versions/tech-react-redux/4.md","migration_url":"https://registry.npmjs.org/react-redux"},{"major":"5","status":"eol","released_at":"2016-12-14","snapshot_path":"knowledge/versions/tech-react-redux/5.md","migration_url":"https://registry.npmjs.org/react-redux"},{"major":"6","status":"eol","released_at":"2018-12-05","snapshot_path":"knowledge/versions/tech-react-redux/6.md","migration_url":"https://registry.npmjs.org/react-redux"},{"major":"7","status":"unknown","released_at":"2019-04-09"},{"major":"8","status":"unknown","released_at":"2022-04-16"},{"major":"9","status":"current","released_at":"2023-12-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official React bindings for Redux."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:redux
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-redux version 9.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-redux", "source_tier": "tier2_registry_advisory", "version_scope": "9.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 66,944,017 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-redux", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-redux module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-redux","source_tier":"tier2_registry_advisory","version_scope":"9.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-redux: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-redux).'
    source_url: https://registry.npmjs.org/react-redux
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-redux: links.documentation (source: https://github.com/reduxjs/react-redux).'
    source_url: https://github.com/reduxjs/react-redux
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-redux: npm registry peerDependencies of react-redux@9.3.1: react@^18.0 || ^19 (source: https://registry.npmjs.org/react-redux).'
    source_url: https://registry.npmjs.org/react-redux
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:redux for tech:react-redux: npm registry marks optional peerDependency redux@^5.0.0 for react-redux@9.3.1 (explicitly supported framework integration) (source: https://registry.npmjs.org/react-redux).'
    source_url: https://registry.npmjs.org/react-redux
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:types-react for tech:react-redux: npm registry marks optional peerDependency @types/react@^18.2.25 || ^19 for react-redux@9.3.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/react-redux
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-redux). npm time: major 0 last published 2015-08-17; major 6 first published 2018-09-20; zero publishes since || npm time: major 1 last pub…'
    source_url: https://registry.npmjs.org/react-redux
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/reduxjs/react-redux). README: ''Official React bindings for Redux. Performant and flexible.'''
    source_url: https://github.com/reduxjs/react-redux
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-redux"
  install_command: "npm install react-redux"
  module_formats: ["esm", "cjs"]
maintainer:
  name: gaearon
  type: unknown
---

# react-redux

## Overview
Official React bindings for Redux.

## When to use
- You are working on a npm project and need: Official React bindings for Redux.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-redux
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
- Latest stable recorded at creation: 9.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-redux version 9.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-redux | 2026-12-12 |
| `ev-002` | Demand evidence: 66,944,017 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-redux | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
