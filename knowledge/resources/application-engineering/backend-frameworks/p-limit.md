---
schema_version: "2.0.0"
id: "tech:p-limit"
record_revision: 2
kind: "library"
name: "p-limit"
aliases: []
summary: "Run multiple promise-returning & async functions with limited concurrency."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "p-limit", github_repo: "sindresorhus/p-limit"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/p-limit"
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
  note: "Listed on the npm registry at version 7.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.3.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-21"},{"major":"2","status":"eol","released_at":"2018-06-14","snapshot_path":"knowledge/versions/tech-p-limit/2.md","migration_url":"https://registry.npmjs.org/p-limit"},{"major":"3","status":"eol","released_at":"2020-06-06","snapshot_path":"knowledge/versions/tech-p-limit/3.md","migration_url":"https://registry.npmjs.org/p-limit"},{"major":"4","status":"eol","released_at":"2021-08-12","snapshot_path":"knowledge/versions/tech-p-limit/4.md","migration_url":"https://registry.npmjs.org/p-limit"},{"major":"5","status":"eol","released_at":"2023-11-01","snapshot_path":"knowledge/versions/tech-p-limit/5.md","migration_url":"https://registry.npmjs.org/p-limit"},{"major":"6","status":"unknown","released_at":"2024-07-04"},{"major":"7","status":"current","released_at":"2025-08-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Run multiple promise-returning & async functions with limited concurrency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:p-queue", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "P-limit runs multiple promise-returning and async functions with limited concurrency, while p-queue is a promise queue with concurrency control.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists p-limit version 7.3.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/p-limit", "source_tier": "tier2_registry_advisory", "version_scope": "7.3.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 489,464,873 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/p-limit", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:p-queue documented: P-limit runs multiple promise-returning and async functions with limited concurrency, while p-queue is a promise queue with concurrency control.", "source_url": "https://github.com/sindresorhus/p-limit", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms p-limit module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/p-limit","source_tier":"tier2_registry_advisory","version_scope":"7.3.3","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:p-limit: maintainer.name, maintainer.type (source: https://registry.npmjs.org/p-limit).'
    source_url: https://registry.npmjs.org/p-limit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/p-limit). npm time: major 1 last published 2018-06-06; major 3 first published 2020-06-06; zero publishes since || npm time: major 2 last publish…'
    source_url: https://registry.npmjs.org/p-limit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "p-limit"
  install_command: "npm install p-limit"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# p-limit

## Overview
Run multiple promise-returning & async functions with limited concurrency.

## When to use
- You are working on a npm project and need: Run multiple promise-returning & async functions with limited concurrency.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install p-limit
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
- Latest stable recorded at creation: 7.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists p-limit version 7.3.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/p-limit | 2026-12-12 |
| `ev-002` | Demand evidence: 489,464,873 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/p-limit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
