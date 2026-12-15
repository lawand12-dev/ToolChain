---
schema_version: "2.0.0"
id: "tech:ioredis"
record_revision: 3
kind: "library"
name: "ioredis"
aliases: []
summary: "Feature-complete, high-performance Redis client for Node with cluster and streams support."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: [open-source]
external_ids: {npm_package: "ioredis", github_repo: "redis/ioredis"}
links:
  official_site: null
  documentation: "https://github.com/redis/ioredis/blob/HEAD/README.md"
  repository: "https://github.com/redis/ioredis"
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
  note: "Listed on the npm registry at version 6.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-04-02"},{"major":"1","status":"eol","released_at":"2015-03-28","snapshot_path":"knowledge/versions/tech-ioredis/1.md","migration_url":"https://registry.npmjs.org/ioredis"},{"major":"2","status":"eol","released_at":"2016-05-29","snapshot_path":"knowledge/versions/tech-ioredis/2.md","migration_url":"https://registry.npmjs.org/ioredis"},{"major":"3","status":"eol","released_at":"2017-05-18","snapshot_path":"knowledge/versions/tech-ioredis/3.md","migration_url":"https://registry.npmjs.org/ioredis"},{"major":"4","status":"unknown","released_at":"2018-08-14"},{"major":"5","status":"unknown","released_at":"2022-03-26"},{"major":"6","status":"current","released_at":"2026-07-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Feature-complete, high-performance Redis client for Node with cluster and streams support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ioredis is a Redis client for Node.js with cluster and sentinel support."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ioredis ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - {"target_id": "tech:redis", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "ioredis supports Redis >= 2.6.12 and is completely compatible with Redis 7.x as a Redis client for Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official redis/ioredis LICENSE file states MIT License terms for ioredis.", source_url: "https://raw.githubusercontent.com/redis/ioredis/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official redis/ioredis release v6.1.1 publishes ioredis version 6.1.1.", source_url: "https://github.com/redis/ioredis/releases/tag/v6.1.1", source_tier: "tier1_official_primary", version_scope: "6.1.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:redis documented: ioredis supports Redis >= 2.6.12 and is completely compatible with Redis 7.x as a Redis client for Node.js.", "source_url": "https://github.com/redis/ioredis/blob/main/README.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official redis/ioredis package.json at HEAD defines the ioredis package metadata.", source_url: "https://raw.githubusercontent.com/redis/ioredis/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official redis/ioredis repository hosts the ioredis source code."
    source_url: "https://github.com/redis/ioredis"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official redis/ioredis releases page publishes the ioredis release history."
    source_url: "https://github.com/redis/ioredis/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ioredis"
  install_command: "npm install ioredis"
  module_formats: ["cjs"]
maintainer:
  name: ioredis-robot
  type: unknown
---

# ioredis

## Overview
Feature-complete, high-performance Redis client for Node with cluster and streams support.

## When to use
- You are working on a npm project and need: Feature-complete, high-performance Redis client for Node with cluster and streams support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ioredis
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
- Latest stable recorded at creation: 6.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ioredis version 6.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ioredis | 2026-12-12 |
| `ev-002` | Demand evidence: 47,851,969 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ioredis | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
