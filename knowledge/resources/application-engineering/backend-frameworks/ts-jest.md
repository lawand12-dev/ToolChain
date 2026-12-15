---
schema_version: "2.0.0"
id: "tech:ts-jest"
record_revision: 4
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
  documentation: "https://github.com/kulshekhar/ts-jest/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official kulshekhar/ts-jest LICENSE.md file states MIT license terms.", source_url: "https://raw.githubusercontent.com/kulshekhar/ts-jest/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "29.4.15", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kulshekhar/ts-jest repository contains the ts-jest source code.", source_url: "https://github.com/kulshekhar/ts-jest", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official kulshekhar/ts-jest release v29.4.15 confirms version 29.4.15.", source_url: "https://github.com/kulshekhar/ts-jest/releases/tag/v29.4.15", source_tier: "tier1_official_primary", version_scope: "29.4.15", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kulshekhar/ts-jest repository is the source repository for ts-jest."
    source_url: "https://github.com/kulshekhar/ts-jest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kulshekhar/ts-jest package.json at tag v29.4.15 lists handlebars ^4.7.10 as a dependency."
    source_url: "https://raw.githubusercontent.com/kulshekhar/ts-jest/v29.4.15/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "29.4.15"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official kulshekhar/ts-jest package.json at tag v29.4.15 lists semver ^7.8.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/kulshekhar/ts-jest/v29.4.15/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "29.4.15"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official kulshekhar/ts-jest package.json at tag v29.4.15 lists type-fest ^4.41.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/kulshekhar/ts-jest/v29.4.15/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "29.4.15"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official kulshekhar/ts-jest releases page publishes the release history for tracked majors."
    source_url: "https://github.com/kulshekhar/ts-jest/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
