---
schema_version: "2.0.0"
id: "tech:async-mutex"
record_revision: 3
kind: "library"
name: "Async Mutex"
aliases: []
summary: "AsyncMutex semaphore and mutex utilities for JavaScript."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "async-mutex", github_repo: "DirtyHairy/async-mutex"}
links:
  official_site: null
  documentation: "https://github.com/DirtyHairy/async-mutex/blob/HEAD/README.md"
  repository: "https://github.com/DirtyHairy/async-mutex"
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
  note: "Listed on the npm registry at version 0.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.5.0", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2016-10-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: AsyncMutex semaphore and mutex utilities for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "async-mutex is a TypeScript mutex implementation for asynchronous JavaScript code."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "async-mutex provides async locking primitives for Node.js applications."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official DirtyHairy/async-mutex LICENSE contains the license text for async-mutex.", source_url: "https://raw.githubusercontent.com/DirtyHairy/async-mutex/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official DirtyHairy/async-mutex release v0.5.0 confirms latest stable async-mutex version 0.5.0.", source_url: "https://github.com/DirtyHairy/async-mutex/releases/tag/v0.5.0", source_tier: "tier1_official_primary", version_scope: "0.5.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official DirtyHairy/async-mutex release v0.5.0 is a 0.x release of async-mutex used for tracked majors.", source_url: "https://github.com/DirtyHairy/async-mutex/releases/tag/v0.5.0", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official DirtyHairy/async-mutex package.json declares the package name async-mutex.", source_url: "https://raw.githubusercontent.com/DirtyHairy/async-mutex/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official DirtyHairy/async-mutex repository hosts the async-mutex source code."
    source_url: "https://github.com/DirtyHairy/async-mutex"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official DirtyHairy/async-mutex package.json declares a dependency on tslib for async-mutex."
    source_url: "https://raw.githubusercontent.com/DirtyHairy/async-mutex/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "async-mutex"
  install_command: "npm install async-mutex"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dirtyhairy
  type: unknown
---

# Async Mutex

## Overview
AsyncMutex semaphore and mutex utilities for JavaScript.

## When to use
- You are working on a npm project and need: AsyncMutex semaphore and mutex utilities for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install async-mutex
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
- Latest stable recorded at creation: 0.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists async-mutex version 0.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/async-mutex | 2026-12-12 |
| `ev-002` | Demand evidence: 20,114,797 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/async-mutex | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
