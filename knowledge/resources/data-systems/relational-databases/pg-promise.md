---
schema_version: "2.0.0"
id: "tech:pg-promise"
record_revision: 3
kind: "library"
name: "pg-promise"
aliases: []
summary: pg-promise is a PostgreSQL interface for Node.js built on node-postgres, adding automatic connections and transactions and a powerful query-formatting engine.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {npm_package: "pg-promise", github_repo: "vitaly-t/pg-promise"}
links:
  official_site: null
  documentation: https://vitaly-t.github.io/pg-promise
  repository: "https://github.com/vitaly-t/pg-promise"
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
  note: "Listed on the npm registry at version 12.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.9.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-03"},{"major":"1","status":"eol","released_at":"2015-04-17","snapshot_path":"knowledge/versions/tech-pg-promise/1.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"2","status":"eol","released_at":"2015-07-19","snapshot_path":"knowledge/versions/tech-pg-promise/2.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"3","status":"eol","released_at":"2015-11-12","snapshot_path":"knowledge/versions/tech-pg-promise/3.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"4","status":"eol","released_at":"2016-04-24","snapshot_path":"knowledge/versions/tech-pg-promise/4.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"5","status":"eol","released_at":"2016-06-24","snapshot_path":"knowledge/versions/tech-pg-promise/5.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"6","status":"eol","released_at":"2017-05-31","snapshot_path":"knowledge/versions/tech-pg-promise/6.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"7","status":"eol","released_at":"2017-10-08","snapshot_path":"knowledge/versions/tech-pg-promise/7.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"8","status":"eol","released_at":"2018-02-25","snapshot_path":"knowledge/versions/tech-pg-promise/8.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"9","status":"eol","released_at":"2019-07-27","snapshot_path":"knowledge/versions/tech-pg-promise/9.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"10","status":"eol","released_at":"2019-11-10","snapshot_path":"knowledge/versions/tech-pg-promise/10.md","migration_url":"https://registry.npmjs.org/pg-promise"},{"major":"11","status":"unknown","released_at":"2022-12-29"},{"major":"12","status":"current","released_at":"2025-08-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PostgreSQL interface for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:postgresql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pg-promise is described in its package.json as a PostgreSQL interface for Node.js."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:prisma"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pg-promise and Prisma both access PostgreSQL from Node.js; pg-promise is a query interface built on node-postgres while Prisma is a schema-first ORM."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vitaly-t/pg-promise release 12.9.0 confirms latest stable version 12.9.0.", source_url: "https://github.com/vitaly-t/pg-promise/releases/tag/12.9.0", source_tier: "tier1_official_primary", version_scope: "12.9.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vitaly-t/pg-promise LICENSE states The MIT License (MIT) terms.", source_url: "https://raw.githubusercontent.com/vitaly-t/pg-promise/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD lists pg-promise version 12.9.0 with description PostgreSQL interface for Node.js.", source_url: "https://raw.githubusercontent.com/vitaly-t/pg-promise/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "12.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vitaly-t/pg-promise repository contains the pg-promise source code."
    source_url: "https://github.com/vitaly-t/pg-promise"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vitaly-t/pg-promise releases page publishes the 12.x release history."
    source_url: "https://github.com/vitaly-t/pg-promise/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README describes pg-promise as a PostgreSQL interface for Node.js built on top of node-postgres."
    source_url: "https://raw.githubusercontent.com/vitaly-t/pg-promise/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for pg-promise is published at https://vitaly-t.github.io/pg-promise."
    source_url: "https://vitaly-t.github.io/pg-promise"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/vitaly-t/pg-promise). README.rst: ''PostgreSQL interface for Node.js'' and ''Built on top of node-postgres, this library adds the following: Automatic connections, Automati…'
    source_url: https://github.com/vitaly-t/pg-promise
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "pg-promise"
  install_command: "npm install pg-promise"
  module_formats: ["cjs"]
maintainer:
  name: vitaly.tomilov
  type: unknown
---

# pg-promise

## Overview
PostgreSQL interface for Node.js.

## When to use
- You are working on a npm project and need: PostgreSQL interface for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pg-promise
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
- Latest stable recorded at creation: 12.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pg-promise version 12.9.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/pg-promise | 2026-12-12 |
| `ev-002` | Demand evidence: 1,132,208 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pg-promise | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
