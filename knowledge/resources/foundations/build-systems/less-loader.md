---
schema_version: "2.0.0"
id: "tech:less-loader"
record_revision: 3
kind: "runtime_toolchain"
name: "less-loader"
aliases: []
summary: "A Less loader for webpack. Compiles Less to CSS."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "less-loader", github_repo: "webpack/less-loader"}
links:
  official_site: null
  documentation: "https://github.com/webpack/less-loader/blob/HEAD/README.md"
  repository: "https://github.com/webpack/less-loader"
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
  note: "Listed on the npm registry at version 13.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.1.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2015-03-22"},{"major":"3","status":"eol","released_at":"2017-03-08","snapshot_path":"knowledge/versions/tech-less-loader/3.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"4","status":"eol","released_at":"2017-03-20","snapshot_path":"knowledge/versions/tech-less-loader/4.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"5","status":"eol","released_at":"2019-04-29","snapshot_path":"knowledge/versions/tech-less-loader/5.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"6","status":"eol","released_at":"2020-04-24","snapshot_path":"knowledge/versions/tech-less-loader/6.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"7","status":"eol","released_at":"2020-08-25","snapshot_path":"knowledge/versions/tech-less-loader/7.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"8","status":"eol","released_at":"2021-02-01","snapshot_path":"knowledge/versions/tech-less-loader/8.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"9","status":"eol","released_at":"2021-05-13","snapshot_path":"knowledge/versions/tech-less-loader/9.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"10","status":"eol","released_at":"2021-06-17","snapshot_path":"knowledge/versions/tech-less-loader/10.md","migration_url":"https://registry.npmjs.org/less-loader"},{"major":"11","status":"unknown","released_at":"2022-05-17"},{"major":"12","status":"unknown","released_at":"2024-01-15"},{"major":"13","status":"current","released_at":"2026-05-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Less loader for webpack. Compiles Less to CSS."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:less
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:webpack
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:rspack
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official webpack/less-loader LICENSE at v13.1.2 states MIT license terms.", source_url: "https://github.com/webpack/less-loader/blob/v13.1.2/LICENSE", source_tier: "tier1_official_primary", version_scope: "13.1.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official webpack/less-loader releases page publishes versioned releases and release activity for less-loader.", source_url: "https://github.com/webpack/less-loader/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official webpack/less-loader repository contains the less-loader source code and project documentation."
    source_url: "https://github.com/webpack/less-loader"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official webpack/less-loader releases page publishes the 13.x release history used for tracked majors."
    source_url: "https://github.com/webpack/less-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official webpack/less-loader package.json at v13.1.2 declares less as a peer dependency of less-loader@13.1.2."
    source_url: "https://github.com/webpack/less-loader/blob/v13.1.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official webpack/less-loader package.json at v13.1.2 declares webpack as an optional peer dependency of less-loader@13.1.2."
    source_url: "https://github.com/webpack/less-loader/blob/v13.1.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official webpack/less-loader package.json at v13.1.2 declares @rspack/core as an optional peer dependency of less-loader@13.1.2."
    source_url: "https://github.com/webpack/less-loader/blob/v13.1.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/less-loader). README for webpack/less-loader describes “A Less loader for webpack. Compiles Less to CSS.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/less-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official webpack/less-loader releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/webpack/less-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpack
  type: company
  url: https://github.com/webpack
spec:
  role: compiler
  target_languages:
    - Less
    - CSS
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack loader API
    - Less compilation to CSS
  native_targets:
    - node
---

# less-loader

## Overview
A Less loader for webpack. Compiles Less to CSS.

## When to use
- You are working on a npm project and need: A Less loader for webpack. Compiles Less to CSS.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install less-loader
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
- Latest stable recorded at creation: 13.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists less-loader version 13.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/less-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 8,800,932 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/less-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
