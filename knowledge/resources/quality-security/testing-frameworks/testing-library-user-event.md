---
schema_version: "2.0.0"
id: "tech:testing-library-user-event"
record_revision: 2
kind: "library"
name: "@testing-library/user-event"
aliases: []
summary: '@testing-library/user-event fires events the same way the user does, simulating the real browser events that happen as a user interacts with the page, beyond fireEvent.'
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/user-event", github_repo: "testing-library/user-event"}
links:
  official_site: null
  documentation: https://testing-library.com/user-event
  repository: "https://github.com/testing-library/user-event"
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
  note: "Listed on the npm registry at version 14.6.15 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.6.15","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2019-06-06"},{"major":"5","status":"eol","released_at":"2019-08-27","snapshot_path":"knowledge/versions/tech-testing-library-user-event/5.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"6","status":"eol","released_at":"2019-08-27","snapshot_path":"knowledge/versions/tech-testing-library-user-event/6.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"7","status":"eol","released_at":"2019-08-28","snapshot_path":"knowledge/versions/tech-testing-library-user-event/7.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"8","status":"eol","released_at":"2019-12-19","snapshot_path":"knowledge/versions/tech-testing-library-user-event/8.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"9","status":"eol","released_at":"2020-02-17","snapshot_path":"knowledge/versions/tech-testing-library-user-event/9.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"10","status":"eol","released_at":"2020-02-17","snapshot_path":"knowledge/versions/tech-testing-library-user-event/10.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"11","status":"eol","released_at":"2020-06-02","snapshot_path":"knowledge/versions/tech-testing-library-user-event/11.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event"},{"major":"12","status":"unknown","released_at":"2020-06-15"},{"major":"13","status":"unknown","released_at":"2021-03-16"},{"major":"14","status":"current","released_at":"2022-03-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fire events the same way the user does."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:testing-library-dom
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @testing-library/user-event version 14.6.15 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@testing-library%2fuser-event", "source_tier": "tier2_registry_advisory", "version_scope": "14.6.15", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 100,819,029 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@testing-library/user-event", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @testing-library/user-event module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40testing-library%2Fuser-event","source_tier":"tier2_registry_advisory","version_scope":"14.6.15","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-user-event: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40testing-library%2Fuser-event).'
    source_url: https://registry.npmjs.org/%40testing-library%2Fuser-event
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-user-event: links.documentation (source: https://github.com/testing-library/user-event).'
    source_url: https://github.com/testing-library/user-event
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:testing-library-dom for tech:testing-library-user-event: npm registry peerDependencies of @testing-library/user-event@14.6.15: @testing-library/dom@>=7.21.4 (source:…'
    source_url: https://registry.npmjs.org/%40testing-library%2Fuser-event
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40testing-library%2Fuser-event). npm time: major 4 last published 2019-07-29; major 13 first published 2021-03-16; zero publishes since || npm t…'
    source_url: https://registry.npmjs.org/%40testing-library%2Fuser-event
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/testing-library/user-event). README: ''<p>Fire events the same way the user does</p>''; ''`user-event` tries to simulate the real events that would happen in the browser as…'
    source_url: https://github.com/testing-library/user-event
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@testing-library/user-event"
  install_command: "npm install @testing-library/user-event"
  module_formats: ["esm", "cjs"]
maintainer:
  name: testing-library-bot
  type: unknown
---

# @testing-library/user-event

## Overview
Fire events the same way the user does.

## When to use
- You are working on a npm project and need: Fire events the same way the user does.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/user-event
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
- Latest stable recorded at creation: 14.6.15 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/user-event version 14.6.15 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2fuser-event | 2026-12-12 |
| `ev-002` | Demand evidence: 100,819,029 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library/user-event | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
