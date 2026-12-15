---
schema_version: "2.0.0"
id: "tech:typegoose-typegoose"
record_revision: 4
kind: "library"
name: "@typegoose/typegoose"
aliases: []
summary: "Define Mongoose models using TypeScript classes."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source"]
external_ids: {npm_package: "@typegoose/typegoose", github_repo: "typegoose/typegoose"}
links:
  official_site: "https://typegoose.github.io/typegoose/"
  documentation: "https://github.com/typegoose/typegoose/blob/HEAD/README.md"
  repository: "https://github.com/typegoose/typegoose"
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
  note: "Listed on the npm registry at version 13.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.6.0","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2019-09-27"},{"major":"6","status":"eol","released_at":"2019-09-30","snapshot_path":"knowledge/versions/tech-typegoose-typegoose/6.md","migration_url":"https://registry.npmjs.org/%40typegoose%2Ftypegoose"},{"major":"7","status":"eol","released_at":"2020-04-22","snapshot_path":"knowledge/versions/tech-typegoose-typegoose/7.md","migration_url":"https://registry.npmjs.org/%40typegoose%2Ftypegoose"},{"major":"8","status":"eol","released_at":"2021-07-28","snapshot_path":"knowledge/versions/tech-typegoose-typegoose/8.md","migration_url":"https://registry.npmjs.org/%40typegoose%2Ftypegoose"},{"major":"9","status":"eol","released_at":"2021-09-22","snapshot_path":"knowledge/versions/tech-typegoose-typegoose/9.md","migration_url":"https://registry.npmjs.org/%40typegoose%2Ftypegoose"},{"major":"10","status":"unknown","released_at":"2022-12-12"},{"major":"11","status":"unknown","released_at":"2023-03-27"},{"major":"12","status":"unknown","released_at":"2023-11-25"},{"major":"13","status":"current","released_at":"2025-12-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Define Mongoose models using TypeScript classes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official typegoose/typegoose LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/typegoose/typegoose/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "13.6.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official typegoose/typegoose repository contains the @typegoose/typegoose source code.", source_url: "https://github.com/typegoose/typegoose", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official typegoose/typegoose release v13.6.0 confirms version 13.6.0.", source_url: "https://github.com/typegoose/typegoose/releases/tag/v13.6.0", source_tier: "tier1_official_primary", version_scope: "13.6.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official typegoose/typegoose repository is the source repository for @typegoose/typegoose."
    source_url: "https://github.com/typegoose/typegoose"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official typegoose/typegoose package.json at tag v13.6.0 lists lodash ^4.17.20 as a dependency."
    source_url: "https://raw.githubusercontent.com/typegoose/typegoose/v13.6.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "13.6.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official typegoose/typegoose package.json at tag v13.6.0 lists semver ^7.8.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/typegoose/typegoose/v13.6.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "13.6.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official typegoose/typegoose package.json at tag v13.6.0 lists tslib ^2.8.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/typegoose/typegoose/v13.6.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "13.6.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official typegoose/typegoose releases page publishes the release history for tracked majors."
    source_url: "https://github.com/typegoose/typegoose/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@typegoose/typegoose"
  install_command: "npm install @typegoose/typegoose"
  module_formats: ["cjs"]
maintainer:
  name: hasezoey
  type: unknown
---

# @typegoose/typegoose

## Overview
Define Mongoose models using TypeScript classes.

## When to use
- You are working on a npm project and need: Define Mongoose models using TypeScript classes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @typegoose/typegoose
```

## Configuration and usage
See the upstream documentation at https://typegoose.github.io/typegoose/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 13.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @typegoose/typegoose version 13.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@typegoose%2ftypegoose | 2026-12-12 |
| `ev-002` | Demand evidence: 301,320 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@typegoose%2Ftypegoose | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
