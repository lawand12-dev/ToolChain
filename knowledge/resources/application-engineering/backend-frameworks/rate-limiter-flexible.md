---
schema_version: "2.0.0"
id: "tech:rate-limiter-flexible"
record_revision: 2
kind: "library"
name: "Rate Limiter Flexible"
aliases: []
summary: "Rate limiter flexible for Node.js protecting endpoints and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "rate-limiter-flexible", github_repo: "animir/node-rate-limiter-flexible"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/animir/node-rate-limiter-flexible"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 11.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.7.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-05-06"},{"major":"1","status":"eol","released_at":"2019-04-20","snapshot_path":"knowledge/versions/tech-rate-limiter-flexible/1.md","migration_url":"https://registry.npmjs.org/rate-limiter-flexible"},{"major":"2","status":"eol","released_at":"2020-02-09","snapshot_path":"knowledge/versions/tech-rate-limiter-flexible/2.md","migration_url":"https://registry.npmjs.org/rate-limiter-flexible"},{"major":"3","status":"eol","released_at":"2023-08-29","snapshot_path":"knowledge/versions/tech-rate-limiter-flexible/3.md","migration_url":"https://registry.npmjs.org/rate-limiter-flexible"},{"major":"4","status":"unknown","released_at":"2023-12-16"},{"major":"5","status":"unknown","released_at":"2024-02-15"},{"major":"6","status":"unknown","released_at":"2025-03-12"},{"major":"7","status":"unknown","released_at":"2025-04-05"},{"major":"8","status":"unknown","released_at":"2025-09-25"},{"major":"9","status":"unknown","released_at":"2025-11-29"},{"major":"10","status":"unknown","released_at":"2026-03-14"},{"major":"11","status":"current","released_at":"2026-04-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rate limiter flexible for Node.js protecting endpoints and APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:redis
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:postgresql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:mysql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:mongodb
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:express
    relation: works_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:koa
    relation: works_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:prisma
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:memcached
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists rate-limiter-flexible version 11.7.1 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/rate-limiter-flexible", "source_tier": "tier2_registry_advisory", "version_scope": "11.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,750,553 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/rate-limiter-flexible", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms rate-limiter-flexible module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/rate-limiter-flexible","source_tier":"tier2_registry_advisory","version_scope":"11.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rate-limiter-flexible: maintainer.name, maintainer.type (source: https://registry.npmjs.org/rate-limiter-flexible).'
    source_url: https://registry.npmjs.org/rate-limiter-flexible
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:redis for tech:rate-limiter-flexible: README states "It works with Valkey, Redis, Upstash Redis, Prisma, DynamoDB..." for store backends. (source:…'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:postgresql for tech:rate-limiter-flexible: README wiki links list Postgres store support (support Sequelize, TypeORM and Knex). (source:…'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:mysql for tech:rate-limiter-flexible: README wiki links list MySQL store support (support Sequelize and Knex). (source:…'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:mongodb for tech:rate-limiter-flexible: README wiki links list Mongo store support with sharding support. (source: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md).'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:express for tech:rate-limiter-flexible: README lists an Express middleware wiki page for this library. (source: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md).'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship works_with tech:koa for tech:rate-limiter-flexible: README lists a Koa middleware wiki page for this library. (source: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md).'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:prisma for tech:rate-limiter-flexible: README states it works with Prisma among its store backends. (source: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md).'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:memcached for tech:rate-limiter-flexible: README lists memcached among supported store drivers. (source: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md).'
    source_url: https://raw.githubusercontent.com/animir/node-rate-limiter-flexible/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/rate-limiter-flexible). npm time: major 0 last published 2019-04-11; major 3 first published 2023-08-29; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/rate-limiter-flexible
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "rate-limiter-flexible"
  install_command: "npm install rate-limiter-flexible"
  module_formats: ["cjs"]
maintainer:
  name: animir
  type: unknown
---

# Rate Limiter Flexible

## Overview
Rate limiter flexible for Node.js protecting endpoints and APIs.

## When to use
- You are working on a npm project and need: Rate limiter flexible for Node.js protecting endpoints and APIs.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rate-limiter-flexible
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
- Latest stable recorded at creation: 11.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rate-limiter-flexible version 11.7.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/rate-limiter-flexible | 2026-12-12 |
| `ev-002` | Demand evidence: 5,750,553 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rate-limiter-flexible | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
