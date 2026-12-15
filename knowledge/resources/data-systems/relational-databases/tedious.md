---
schema_version: "2.0.0"
id: "tech:tedious"
record_revision: 3
kind: "library"
name: "Tedious (SQL Server)"
aliases: []
summary: "A TDS driver, for connecting to MS SQLServer databases."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {npm_package: "tedious", github_repo: "tediousjs/tedious"}
links:
  official_site: null
  documentation: "https://github.com/tediousjs/tedious/blob/HEAD/README.md"
  repository: "https://github.com/tediousjs/tedious"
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
  note: "Listed on the npm registry at version 20.4.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"20.4.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-12-04"},{"major":"1","status":"eol","released_at":"2014-07-03","snapshot_path":"knowledge/versions/tech-tedious/1.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"2","status":"eol","released_at":"2017-03-28","snapshot_path":"knowledge/versions/tech-tedious/2.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"3","status":"eol","released_at":"2018-09-24","snapshot_path":"knowledge/versions/tech-tedious/3.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"4","status":"eol","released_at":"2018-10-26","snapshot_path":"knowledge/versions/tech-tedious/4.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"5","status":"eol","released_at":"2019-01-16","snapshot_path":"knowledge/versions/tech-tedious/5.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"6","status":"eol","released_at":"2019-02-09","snapshot_path":"knowledge/versions/tech-tedious/6.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"7","status":"eol","released_at":"2020-01-02","snapshot_path":"knowledge/versions/tech-tedious/7.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"8","status":"eol","released_at":"2020-01-02","snapshot_path":"knowledge/versions/tech-tedious/8.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"9","status":"eol","released_at":"2020-06-23","snapshot_path":"knowledge/versions/tech-tedious/9.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"10","status":"eol","released_at":"2021-01-13","snapshot_path":"knowledge/versions/tech-tedious/10.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"11","status":"eol","released_at":"2021-01-13","snapshot_path":"knowledge/versions/tech-tedious/11.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"12","status":"eol","released_at":"2021-08-15","snapshot_path":"knowledge/versions/tech-tedious/12.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"13","status":"eol","released_at":"2021-09-12","snapshot_path":"knowledge/versions/tech-tedious/13.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"14","status":"eol","released_at":"2021-10-08","snapshot_path":"knowledge/versions/tech-tedious/14.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"15","status":"eol","released_at":"2022-07-11","snapshot_path":"knowledge/versions/tech-tedious/15.md","migration_url":"https://registry.npmjs.org/tedious"},{"major":"16","status":"unknown","released_at":"2023-04-07"},{"major":"17","status":"unknown","released_at":"2024-02-11"},{"major":"18","status":"unknown","released_at":"2024-02-28"},{"major":"19","status":"unknown","released_at":"2024-08-22"},{"major":"20","status":"current","released_at":"2026-06-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A TDS driver, for connecting to MS SQLServer databases."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:azure-identity
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "tedious is a Node.js driver for SQL Server databases."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the tedious repository states MIT terms.", source_url: "https://github.com/tediousjs/tedious/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tedious repository README describes tedious and its usage.", source_url: "https://github.com/tediousjs/tedious/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the tedious repository declares the tedious package.", source_url: "https://github.com/tediousjs/tedious/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tediousjs/tedious releases page lists published tedious releases."
    source_url: "https://github.com/tediousjs/tedious/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the tedious repository declares the tedious package and its dependencies."
    source_url: "https://github.com/tediousjs/tedious/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tedious repository README describes tedious usage and integration."
    source_url: "https://github.com/tediousjs/tedious/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tediousjs/tedious release v20.4.4 confirms tedious version 20.4.4 published."
    source_url: "https://github.com/tediousjs/tedious/releases/tag/v20.4.4"
    source_tier: "tier1_official_primary"
    version_scope: "20.4.4"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tedious"
  install_command: "npm install tedious"
  module_formats: ["cjs"]
maintainer:
  name: pekim
  type: unknown
---

# Tedious (SQL Server)

## Overview
A TDS driver, for connecting to MS SQLServer databases.

## When to use
- You are working on a npm project and need: A TDS driver, for connecting to MS SQLServer databases.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tedious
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
- Latest stable recorded at creation: 20.4.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tedious version 20.4.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tedious | 2026-12-12 |
| `ev-002` | Demand evidence: 9,622,262 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tedious | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
