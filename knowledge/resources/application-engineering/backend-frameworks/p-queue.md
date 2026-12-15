---
schema_version: "2.0.0"
id: "tech:p-queue"
record_revision: 4
kind: "library"
name: "p-queue"
aliases: []
summary: p-queue is a promise queue with concurrency control, with highlights including concurrency limits, priorities, rate limiting, timeouts and cancellation.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "p-queue", github_repo: "sindresorhus/p-queue"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/p-queue/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/p-queue"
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
  note: "Listed on the npm registry at version 10.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-10-28"},{"major":"1","status":"eol","released_at":"2017-01-13","snapshot_path":"knowledge/versions/tech-p-queue/1.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"2","status":"eol","released_at":"2017-08-29","snapshot_path":"knowledge/versions/tech-p-queue/2.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"3","status":"eol","released_at":"2018-08-29","snapshot_path":"knowledge/versions/tech-p-queue/3.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"4","status":"eol","released_at":"2019-03-08","snapshot_path":"knowledge/versions/tech-p-queue/4.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"5","status":"eol","released_at":"2019-04-06","snapshot_path":"knowledge/versions/tech-p-queue/5.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"6","status":"eol","released_at":"2019-06-05","snapshot_path":"knowledge/versions/tech-p-queue/6.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"7","status":"eol","released_at":"2021-03-31","snapshot_path":"knowledge/versions/tech-p-queue/7.md","migration_url":"https://registry.npmjs.org/p-queue"},{"major":"8","status":"unknown","released_at":"2023-12-07"},{"major":"9","status":"unknown","released_at":"2025-10-01"},{"major":"10","status":"current","released_at":"2026-10-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Promise queue with concurrency control."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:p-limit", relation: "alternative_to", status: "conditional", conditions: "P-Queue is a promise queue with concurrency control, while p-limit runs multiple promise-returning and async functions with limited concurrency.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "conditional", conditions: "p-queue is an ESM Node package (type module, engines node >=22) providing a promise queue.", evidence_ids: ["ev-004"]}
  - {target_id: "tech:bottleneck", relation: "alternative_to", status: "conditional", conditions: "p-queue queues promises with concurrency control while Bottleneck throttles execution against rate limits; both pace async work.", evidence_ids: ["ev-002", "ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/p-queue license file states MIT license terms for p-queue.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-queue/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official p-queue package.json describes p-queue as a promise queue with concurrency control.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-queue/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official p-queue package.json sets type module for the p-queue package.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-queue/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official p-queue package.json declares engines node >=22 for p-queue."
    source_url: "https://raw.githubusercontent.com/sindresorhus/p-queue/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/p-queue releases page publishes the p-queue release history used to track current majors."
    source_url: "https://github.com/sindresorhus/p-queue/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/p-queue). README (repository page excerpt): ''Promise queue with concurrency control'' and Highlights list ''Concurrency limit'', ''Priorities'', ''Rate limiting'',…'
    source_url: https://github.com/sindresorhus/p-queue
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Bottleneck GitHub repository describes Bottleneck as a rate limiter that throttles requests and jobs."
    source_url: "https://github.com/SGrondin/bottleneck"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "p-queue"
  install_command: "npm install p-queue"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# p-queue

## Overview
Promise queue with concurrency control.

## When to use
- You are working on a npm project and need: Promise queue with concurrency control.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install p-queue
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
- Latest stable recorded at creation: 10.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists p-queue version 10.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/p-queue | 2026-12-12 |
| `ev-002` | Demand evidence: 63,697,645 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/p-queue | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
