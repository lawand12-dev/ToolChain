---
schema_version: "2.0.0"
id: "tech:rate-limiter-flexible"
record_revision: 3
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
  documentation: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official animir/node-rate-limiter-flexible LICENSE.md file presents the license terms for Rate Limiter Flexible.", source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official animir/node-rate-limiter-flexible README describes Rate Limiter Flexible and its usage.", source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official animir/node-rate-limiter-flexible release v11.7.1 confirms version 11.7.1 of Rate Limiter Flexible.", source_url: "https://github.com/animir/node-rate-limiter-flexible/releases/tag/v11.7.1", source_tier: "tier1_official_primary", version_scope: "11.7.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official animir/node-rate-limiter-flexible repository presents the source code and project information for Rate Limiter Flexible."
    source_url: "https://github.com/animir/node-rate-limiter-flexible"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists redis as a dependency, supporting the integrates_with relationship with tech:redis."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official animir/node-rate-limiter-flexible README mentions postgresql in presenting Rate Limiter Flexible and its integrations."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists mysql as a dependency, supporting the integrates_with relationship with tech:mysql."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists mongodb as a dependency, supporting the integrates_with relationship with tech:mongodb."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists express as a dependency, supporting the works_with relationship with tech:express."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists koa as a dependency, supporting the works_with relationship with tech:koa."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists prisma as a dependency, supporting the integrates_with relationship with tech:prisma."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official animir/node-rate-limiter-flexible package.json manifest lists memcached as a dependency, supporting the integrates_with relationship with tech:memcached."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official animir/node-rate-limiter-flexible releases page lists versioned Rate Limiter Flexible releases across its history."
    source_url: "https://github.com/animir/node-rate-limiter-flexible/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
