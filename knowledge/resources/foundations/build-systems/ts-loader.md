---
schema_version: "2.0.0"
id: "tech:ts-loader"
record_revision: 2
kind: "runtime_toolchain"
name: "ts-loader"
aliases: []
summary: ts-loader is the TypeScript loader for webpack, handling TypeScript compilation in the webpack build, including declaration (.d.ts) files and build-failure reporting.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "ts-loader", github_repo: "TypeStrong/ts-loader"}
links:
  official_site: null
  documentation: https://johnnyreilly.com/typescript-7-1-ts-loader-beta
  repository: "https://github.com/TypeStrong/ts-loader"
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
  note: "Listed on the npm registry at version 9.6.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.6.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-01-21"},{"major":"1","status":"eol","released_at":"2016-11-01","snapshot_path":"knowledge/versions/tech-ts-loader/1.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"2","status":"eol","released_at":"2017-01-21","snapshot_path":"knowledge/versions/tech-ts-loader/2.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"3","status":"eol","released_at":"2017-10-16","snapshot_path":"knowledge/versions/tech-ts-loader/3.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"4","status":"eol","released_at":"2018-02-25","snapshot_path":"knowledge/versions/tech-ts-loader/4.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"5","status":"eol","released_at":"2018-09-03","snapshot_path":"knowledge/versions/tech-ts-loader/5.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"6","status":"eol","released_at":"2019-05-06","snapshot_path":"knowledge/versions/tech-ts-loader/6.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"7","status":"eol","released_at":"2020-04-15","snapshot_path":"knowledge/versions/tech-ts-loader/7.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"8","status":"eol","released_at":"2020-07-08","snapshot_path":"knowledge/versions/tech-ts-loader/8.md","migration_url":"https://registry.npmjs.org/ts-loader"},{"major":"9","status":"current","released_at":"2021-04-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript loader for webpack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:webpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ts-loader is the TypeScript loader for webpack."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official TypeStrong/ts-loader LICENSE file states the MIT license terms for ts-loader.", source_url: "https://raw.githubusercontent.com/TypeStrong/ts-loader/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official TypeStrong/ts-loader README presents the ts-loader project.", source_url: "https://raw.githubusercontent.com/TypeStrong/ts-loader/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official TypeStrong/ts-loader repository contains the ts-loader source code and project files."
    source_url: "https://github.com/TypeStrong/ts-loader"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official TypeStrong/ts-loader package.json lists chalk among the ts-loader dependencies."
    source_url: "https://raw.githubusercontent.com/TypeStrong/ts-loader/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TypeStrong/ts-loader package.json lists picomatch among the ts-loader dependencies."
    source_url: "https://raw.githubusercontent.com/TypeStrong/ts-loader/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official TypeStrong/ts-loader releases page publishes the versioned release history for ts-loader."
    source_url: "https://github.com/TypeStrong/ts-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/TypeStrong/ts-loader). README for TypeStrong/ts-loader describes “TypeScript loader for webpack.”; install tokens seen: npm, yarn.'
    source_url: https://github.com/TypeStrong/ts-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official TypeStrong/ts-loader releases page lists versioned releases of ts-loader."
    source_url: "https://github.com/TypeStrong/ts-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/TypeStrong/ts-loader). README: ''This is the TypeScript loader for webpack.''; table of contents lists ''Declarations (.d.ts)'' and ''Failing the build on TypeScript compilat…'
    source_url: https://github.com/TypeStrong/ts-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: TypeStrong
  type: company
  url: https://github.com/TypeStrong
spec:
  role: compiler
  target_languages:
    - TypeScript
    - JavaScript
  install_methods:
    - npm
    - yarn
  lockfile_formats: []
  supported_specs:
    - webpack loader API
    - TypeScript compilation via tsconfig.json
  native_targets:
    - node
---

# ts-loader

## Overview
TypeScript loader for webpack.

## When to use
- You are working on a npm project and need: TypeScript loader for webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ts-loader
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
- Latest stable recorded at creation: 9.6.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ts-loader version 9.6.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ts-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 17,148,035 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ts-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
