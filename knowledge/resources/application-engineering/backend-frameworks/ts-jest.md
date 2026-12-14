---
schema_version: "2.0.0"
id: "tech:ts-jest"
record_revision: 2
kind: "library"
name: "ts-jest"
aliases: []
summary: "A Jest transformer with source map support that lets you use Jest to test projects written in TypeScript."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "ts-jest", github_repo: "kulshekhar/ts-jest"}
links:
  official_site: "https://kulshekhar.github.io/ts-jest"
  documentation: null
  repository: "https://github.com/kulshekhar/ts-jest"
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
  note: "Listed on the npm registry at version 29.4.15 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"29.4.15","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-08-31"},{"major":"17","status":"eol","released_at":"2016-11-09","snapshot_path":"knowledge/versions/tech-ts-jest/17.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"18","status":"eol","released_at":"2016-12-23","snapshot_path":"knowledge/versions/tech-ts-jest/18.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"19","status":"eol","released_at":"2017-02-21","snapshot_path":"knowledge/versions/tech-ts-jest/19.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"20","status":"eol","released_at":"2017-05-06","snapshot_path":"knowledge/versions/tech-ts-jest/20.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"21","status":"eol","released_at":"2017-09-05","snapshot_path":"knowledge/versions/tech-ts-jest/21.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"22","status":"eol","released_at":"2017-12-18","snapshot_path":"knowledge/versions/tech-ts-jest/22.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"23","status":"eol","released_at":"2018-06-30","snapshot_path":"knowledge/versions/tech-ts-jest/23.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"24","status":"eol","released_at":"2019-02-18","snapshot_path":"knowledge/versions/tech-ts-jest/24.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"25","status":"eol","released_at":"2020-01-23","snapshot_path":"knowledge/versions/tech-ts-jest/25.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"26","status":"eol","released_at":"2020-05-15","snapshot_path":"knowledge/versions/tech-ts-jest/26.md","migration_url":"https://registry.npmjs.org/ts-jest"},{"major":"27","status":"unknown","released_at":"2021-05-25"},{"major":"28","status":"unknown","released_at":"2022-05-03"},{"major":"29","status":"current","released_at":"2022-09-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Jest transformer with source map support that lets you use Jest to test projects written in TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:handlebars
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ts-jest version 29.4.15 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ts-jest", "source_tier": "tier2_registry_advisory", "version_scope": "29.4.15", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 35,902,675 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ts-jest", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms ts-jest module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ts-jest","source_tier":"tier2_registry_advisory","version_scope":"29.4.15","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ts-jest: maintainer.name, maintainer.type (source: https://registry.npmjs.org/ts-jest).'
    source_url: https://registry.npmjs.org/ts-jest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:handlebars for tech:ts-jest: npm registry dependencies of ts-jest@29.4.15: ^4.7.10 (source: https://registry.npmjs.org/ts-jest).'
    source_url: https://registry.npmjs.org/ts-jest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:ts-jest: npm registry dependencies of ts-jest@29.4.15: ^7.8.5 (source: https://registry.npmjs.org/ts-jest).'
    source_url: https://registry.npmjs.org/ts-jest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:type-fest for tech:ts-jest: npm registry dependencies of ts-jest@29.4.15: ^4.41.0 (source: https://registry.npmjs.org/ts-jest).'
    source_url: https://registry.npmjs.org/ts-jest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/ts-jest). npm time: major 0 last published 2016-11-07; major 22 first published 2017-12-18; zero publishes since || npm time: major 17 last publi…'
    source_url: https://registry.npmjs.org/ts-jest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ts-jest"
  install_command: "npm install ts-jest"
  module_formats: ["cjs"]
maintainer:
  name: kul
  type: unknown
---

# ts-jest

## Overview
A Jest transformer with source map support that lets you use Jest to test projects written in TypeScript.

## When to use
- You are working on a npm project and need: A Jest transformer with source map support that lets you use Jest to test projects written in TypeScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ts-jest
```

## Configuration and usage
See the upstream documentation at https://kulshekhar.github.io/ts-jest; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 29.4.15 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ts-jest version 29.4.15 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ts-jest | 2026-12-12 |
| `ev-002` | Demand evidence: 35,902,675 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ts-jest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
