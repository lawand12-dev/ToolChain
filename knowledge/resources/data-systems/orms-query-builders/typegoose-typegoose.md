---
schema_version: "2.0.0"
id: "tech:typegoose-typegoose"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "npm registry lists @typegoose/typegoose version 13.6.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@typegoose%2ftypegoose", "source_tier": "tier2_registry_advisory", "version_scope": "13.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 301,320 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@typegoose%2Ftypegoose", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @typegoose/typegoose module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40typegoose%2Ftypegoose","source_tier":"tier2_registry_advisory","version_scope":"13.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:typegoose-typegoose: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40typegoose%2Ftypegoose).'
    source_url: https://registry.npmjs.org/%40typegoose%2Ftypegoose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:typegoose-typegoose: npm registry dependencies of @typegoose/typegoose@13.6.0: ^4.17.20 (source: https://registry.npmjs.org/%40typegoose%2Ftypegoose).'
    source_url: https://registry.npmjs.org/%40typegoose%2Ftypegoose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:typegoose-typegoose: npm registry dependencies of @typegoose/typegoose@13.6.0: ^7.8.6 (source: https://registry.npmjs.org/%40typegoose%2Ftypegoose).'
    source_url: https://registry.npmjs.org/%40typegoose%2Ftypegoose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:typegoose-typegoose: npm registry dependencies of @typegoose/typegoose@13.6.0: ^2.8.1 (source: https://registry.npmjs.org/%40typegoose%2Ftypegoose).'
    source_url: https://registry.npmjs.org/%40typegoose%2Ftypegoose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40typegoose%2Ftypegoose). npm time: major 5 last published 2019-09-27; major 8 first published 2021-03-03; zero publishes since || npm time: maj…'
    source_url: https://registry.npmjs.org/%40typegoose%2Ftypegoose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
