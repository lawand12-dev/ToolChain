---
schema_version: "2.0.0"
id: "tech:upstash-redis"
record_revision: 3
kind: "library"
name: "Upstash Redis"
aliases: []
summary: "An HTTP/REST based Redis client built on top of Upstash REST API."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "@upstash/redis", github_repo: "upstash/redis-js"}
links:
  official_site: null
  documentation: https://github.com/upstash/upstash-redis#readme
  repository: "https://github.com/upstash/redis-js"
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
  note: "Listed on the npm registry at version 1.41.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.41.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-10-24"}, {major: "1", status: "current", released_at: "2022-03-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: An HTTP/REST based Redis client built on top of Upstash REST API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:redis
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:cloudflare-workers
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:valkey
    relation: alternative_to
    conditions: "Both provide Redis-compatible in-memory data access; @upstash/redis is a hosted HTTP/REST client while Valkey is a self-hosted Redis fork server."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official upstash/redis-js LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/upstash/redis-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official upstash/redis-js release @upstash/redis@1.41.1 confirms version 1.41.1 of @upstash/redis is published.", source_url: "https://github.com/upstash/redis-js/releases/tag/%40upstash%2Fredis%401.41.1", source_tier: "tier1_official_primary", version_scope: "1.41.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official upstash/redis-js README describes @upstash/redis as an HTTP/REST based Redis client for TypeScript built on the Upstash REST API.", source_url: "https://raw.githubusercontent.com/upstash/redis-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official upstash/redis-js repository is the source repository for the @upstash/redis client."
    source_url: "https://github.com/upstash/redis-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official upstash/redis-js releases page publishes the 1.x release history for @upstash/redis."
    source_url: "https://github.com/upstash/redis-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official upstash/redis-js tags page lists the @upstash/redis@1.41.1 tag for @upstash/redis."
    source_url: "https://github.com/upstash/redis-js/tags"
    source_tier: "tier1_official_primary"
    version_scope: "1.41.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official valkey-io/valkey repository presents Valkey as a high-performance key-value database forked from Redis."
    source_url: "https://github.com/valkey-io/valkey"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@upstash/redis"
  install_command: "npm install @upstash/redis"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mdogan
  type: unknown
---

# Upstash Redis

## Overview
An HTTP/REST based Redis client built on top of Upstash REST API.

## When to use
- You are working on a npm project and need: An HTTP/REST based Redis client built on top of Upstash REST API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @upstash/redis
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
- Latest stable recorded at creation: 1.41.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @upstash/redis version 1.41.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@upstash%2fredis | 2026-12-12 |
| `ev-002` | Demand evidence: 8,398,810 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@upstash%2Fredis | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
