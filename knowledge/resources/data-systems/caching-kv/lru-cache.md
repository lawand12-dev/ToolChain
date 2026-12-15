---
schema_version: "2.0.0"
id: "tech:lru-cache"
record_revision: 3
kind: "library"
name: "lru-cache"
aliases: []
summary: "A cache object that deletes the least-recently-used items."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "lru-cache", github_repo: "isaacs/node-lru-cache"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/node-lru-cache/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/node-lru-cache"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BlueOak-1.0.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BlueOak-1.0.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 11.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.6.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-07-16"},{"major":"2","status":"eol","released_at":"2012-08-09","snapshot_path":"knowledge/versions/tech-lru-cache/2.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"3","status":"eol","released_at":"2015-11-27","snapshot_path":"knowledge/versions/tech-lru-cache/3.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"4","status":"eol","released_at":"2015-12-21","snapshot_path":"knowledge/versions/tech-lru-cache/4.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"5","status":"eol","released_at":"2018-11-21","snapshot_path":"knowledge/versions/tech-lru-cache/5.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"6","status":"eol","released_at":"2020-07-11","snapshot_path":"knowledge/versions/tech-lru-cache/6.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"7","status":"eol","released_at":"2022-02-08","snapshot_path":"knowledge/versions/tech-lru-cache/7.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"8","status":"eol","released_at":"2023-03-12","snapshot_path":"knowledge/versions/tech-lru-cache/8.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"9","status":"eol","released_at":"2023-04-09","snapshot_path":"knowledge/versions/tech-lru-cache/9.md","migration_url":"https://registry.npmjs.org/lru-cache"},{"major":"10","status":"unknown","released_at":"2023-06-15"},{"major":"11","status":"current","released_at":"2024-07-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A cache object that deletes the least-recently-used items."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:memory-cache"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "lru-cache and memory-cache are both in-memory caches for Node.js; lru-cache evicts least-recently-used entries while memory-cache is a simple fixed-size store."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "lru-cache ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Lru-cache usage shows require('lru-cache') for Node.js alongside a minified build for web browsers.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/node-lru-cache LICENSE.md file states Blue Oak Model License 1.0.0 terms for lru-cache.", source_url: "https://raw.githubusercontent.com/isaacs/node-lru-cache/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official isaacs/node-lru-cache release v11.6.0 publishes lru-cache version 11.6.0.", source_url: "https://github.com/isaacs/node-lru-cache/releases/tag/v11.6.0", source_tier: "tier1_official_primary", version_scope: "11.6.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Lru-cache usage shows require('lru-cache') for Node.js alongside a minified build for web browsers.", "source_url": "https://github.com/isaacs/node-lru-cache", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official isaacs/node-lru-cache package.json at HEAD defines the lru-cache package metadata.", source_url: "https://raw.githubusercontent.com/isaacs/node-lru-cache/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official isaacs/node-lru-cache repository hosts the lru-cache source code."
    source_url: "https://github.com/isaacs/node-lru-cache"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official isaacs/node-lru-cache releases page publishes the lru-cache release history."
    source_url: "https://github.com/isaacs/node-lru-cache/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "lru-cache"
  install_command: "npm install lru-cache"
  module_formats: ["esm"]
maintainer:
  name: isaacs
  type: unknown
---

# lru-cache

## Overview
A cache object that deletes the least-recently-used items.

## When to use
- You are working on a npm project and need: A cache object that deletes the least-recently-used items.

## When to avoid
- Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install lru-cache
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
- Latest stable recorded at creation: 11.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists lru-cache version 11.6.0 under license BlueOak-1.0.0 (accessed 2026-12-12). | registry.npmjs.org/lru-cache | 2026-12-12 |
| `ev-002` | Demand evidence: 869,234,177 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/lru-cache | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
