---
schema_version: "2.0.0"
id: "tech:sinonjs-fake-timers"
record_revision: 2
kind: "library"
name: "@sinonjs/fake-timers"
aliases: []
summary: '@sinonjs/fake-timers is a JavaScript implementation of the timer APIs along with a clock instance that controls the flow of time, used to simulate passing time in automated tests.'
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@sinonjs/fake-timers", github_repo: "sinonjs/fake-timers"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sinonjs/fake-timers"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 15.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.5.0","lts":null,"tracked_majors":[{"major":"6","status":"eol","released_at":"2020-02-04"},{"major":"7","status":"eol","released_at":"2021-01-12","snapshot_path":"knowledge/versions/tech-sinonjs-fake-timers/7.md","migration_url":"https://registry.npmjs.org/%40sinonjs%2Ffake-timers"},{"major":"8","status":"eol","released_at":"2021-09-15","snapshot_path":"knowledge/versions/tech-sinonjs-fake-timers/8.md","migration_url":"https://registry.npmjs.org/%40sinonjs%2Ffake-timers"},{"major":"9","status":"eol","released_at":"2022-01-28","snapshot_path":"knowledge/versions/tech-sinonjs-fake-timers/9.md","migration_url":"https://registry.npmjs.org/%40sinonjs%2Ffake-timers"},{"major":"10","status":"eol","released_at":"2022-11-08","snapshot_path":"knowledge/versions/tech-sinonjs-fake-timers/10.md","migration_url":"https://registry.npmjs.org/%40sinonjs%2Ffake-timers"},{"major":"11","status":"unknown","released_at":"2023-06-12"},{"major":"12","status":"unknown","released_at":"2024-08-24"},{"major":"13","status":"unknown","released_at":"2024-08-25"},{"major":"14","status":"unknown","released_at":"2024-12-10"},{"major":"15","status":"current","released_at":"2025-09-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fake JavaScript timers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sinon
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @sinonjs/fake-timers version 15.5.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@sinonjs%2ffake-timers", "source_tier": "tier2_registry_advisory", "version_scope": "15.5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 97,215,260 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@sinonjs/fake-timers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @sinonjs/fake-timers module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40sinonjs%2Ffake-timers","source_tier":"tier2_registry_advisory","version_scope":"15.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sinonjs-fake-timers: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40sinonjs%2Ffake-timers).'
    source_url: https://registry.npmjs.org/%40sinonjs%2Ffake-timers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40sinonjs%2Ffake-timers). npm time: major 6 last published 2020-03-24; major 8 first published 2021-09-15; zero publishes since || npm time: maj…'
    source_url: https://registry.npmjs.org/%40sinonjs%2Ffake-timers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:sinon for tech:sinonjs-fake-timers: README: ''`@sinonjs/fake-timers` is an integral part of [Sinon.JS](https://github.com/sinonjs/sinon.js) and targets the same runtimes'' (source:…'
    source_url: https://raw.githubusercontent.com/sinonjs/fake-timers/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sinonjs/fake-timers). README: ''JavaScript implementation of the timer APIs; setTimeout, clearTimeout, setImmediate... along with a clock instance that controls the flow…'
    source_url: https://github.com/sinonjs/fake-timers
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@sinonjs/fake-timers"
  install_command: "npm install @sinonjs/fake-timers"
  module_formats: ["cjs"]
maintainer:
  name: mrgnrdrck
  type: unknown
---

# @sinonjs/fake-timers

## Overview
Fake JavaScript timers.

## When to use
- You are working on a npm project and need: Fake JavaScript timers.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @sinonjs/fake-timers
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
- Latest stable recorded at creation: 15.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @sinonjs/fake-timers version 15.5.0 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/@sinonjs%2ffake-timers | 2026-12-12 |
| `ev-002` | Demand evidence: 97,215,260 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@sinonjs/fake-timers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
