---
schema_version: "2.0.0"
id: "tech:conf"
record_revision: 3
kind: "library"
name: "conf"
aliases: []
summary: "Simple config handling for your app or module."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "conf", github_repo: "sindresorhus/conf"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/conf/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/conf"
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
  note: "Listed on the npm registry at version 16.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"16.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-27"},{"major":"1","status":"eol","released_at":"2017-04-30","snapshot_path":"knowledge/versions/tech-conf/1.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"2","status":"eol","released_at":"2018-05-27","snapshot_path":"knowledge/versions/tech-conf/2.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"3","status":"eol","released_at":"2019-03-04","snapshot_path":"knowledge/versions/tech-conf/3.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"4","status":"eol","released_at":"2019-04-02","snapshot_path":"knowledge/versions/tech-conf/4.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"5","status":"eol","released_at":"2019-06-20","snapshot_path":"knowledge/versions/tech-conf/5.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"6","status":"eol","released_at":"2019-09-09","snapshot_path":"knowledge/versions/tech-conf/6.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"7","status":"eol","released_at":"2020-07-03","snapshot_path":"knowledge/versions/tech-conf/7.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"8","status":"eol","released_at":"2021-01-07","snapshot_path":"knowledge/versions/tech-conf/8.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"9","status":"eol","released_at":"2021-01-22","snapshot_path":"knowledge/versions/tech-conf/9.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"10","status":"eol","released_at":"2021-04-19","snapshot_path":"knowledge/versions/tech-conf/10.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"11","status":"eol","released_at":"2023-01-16","snapshot_path":"knowledge/versions/tech-conf/11.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"12","status":"eol","released_at":"2023-10-25","snapshot_path":"knowledge/versions/tech-conf/12.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"13","status":"unknown","released_at":"2024-06-14"},{"major":"14","status":"unknown","released_at":"2025-06-05"},{"major":"15","status":"unknown","released_at":"2025-09-27"},{"major":"16","status":"current","released_at":"2026-10-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple config handling for your app or module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dot-prop
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:env-paths
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/conf license file states MIT license terms for conf.", source_url: "https://github.com/sindresorhus/conf/blob/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/conf README presents conf: Simple config handling for your app or module.", source_url: "https://github.com/sindresorhus/conf/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sindresorhus/conf release v16.0.0 confirms version 16.0.0 of conf.", source_url: "https://github.com/sindresorhus/conf/releases/tag/v16.0.0", source_tier: "tier1_official_primary", version_scope: "16.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/conf repository presents conf under the sindresorhus account."
    source_url: "https://github.com/sindresorhus/conf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/conf package.json lists ajv among the dependencies of conf."
    source_url: "https://github.com/sindresorhus/conf/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/conf package.json lists ajv-formats among the dependencies of conf."
    source_url: "https://github.com/sindresorhus/conf/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sindresorhus/conf package.json lists dot-prop among the dependencies of conf."
    source_url: "https://github.com/sindresorhus/conf/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sindresorhus/conf package.json lists env-paths among the dependencies of conf."
    source_url: "https://github.com/sindresorhus/conf/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official sindresorhus/conf package.json lists semver among the dependencies of conf."
    source_url: "https://github.com/sindresorhus/conf/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official sindresorhus/conf releases page lists published releases and their dates for conf."
    source_url: "https://github.com/sindresorhus/conf/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "conf"
  install_command: "npm install conf"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# conf

## Overview
Simple config handling for your app or module.

## When to use
- You are working on a npm project and need: Simple config handling for your app or module.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install conf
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
- Latest stable recorded at creation: 16.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists conf version 16.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/conf | 2026-12-12 |
| `ev-002` | Demand evidence: 30,592,114 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/conf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
