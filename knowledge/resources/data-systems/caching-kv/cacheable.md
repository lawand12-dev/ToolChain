---
schema_version: "2.0.0"
id: "tech:cacheable"
record_revision: 3
kind: "library"
name: "cacheable"
aliases: []
summary: "High Performance Layer 1 / Layer 2 Caching with Keyv Storage."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "cacheable", github_repo: "jaredwray/cacheable"}
links:
  official_site: null
  documentation: https://cacheable.org
  repository: "https://github.com/jaredwray/cacheable"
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
  note: "Listed on the npm registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-02-23"}, {major: "1", status: "unknown", released_at: "2024-09-17"}, {major: "2", status: "current", released_at: "2025-09-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: High Performance Layer 1 / Layer 2 Caching with Keyv Storage."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:keyv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lru-cache
    relation: alternative_to
    conditions: "Both cache data in Node.js; Cacheable layers pluggable storage backends such as Keyv while lru-cache is a single in-memory least-recently-used cache."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:nodejs
    relation: works_with
    conditions: "Cacheable provides layered caching for Node.js applications on top of Keyv storage."
    status: verified
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jaredwray/cacheable LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/jaredwray/cacheable/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jaredwray/cacheable release 2.5.0 confirms version 2.5.0 of cacheable is published.", source_url: "https://github.com/jaredwray/cacheable/releases/tag/2.5.0", source_tier: "tier1_official_primary", version_scope: "2.5.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jaredwray/cacheable README presents Cacheable as caching for Node.js based on Keyv.", source_url: "https://raw.githubusercontent.com/jaredwray/cacheable/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Cacheable site presents Cacheable as high-performance layered caching built on Keyv storage."
    source_url: "https://cacheable.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jaredwray/cacheable releases page publishes the 2.x release history for cacheable."
    source_url: "https://github.com/jaredwray/cacheable/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jaredwray/cacheable tags page lists the 2.5.0 tag for cacheable."
    source_url: "https://github.com/jaredwray/cacheable/tags"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official isaacs/node-lru-cache repository presents lru-cache as a cache object that deletes the least-recently-used items."
    source_url: "https://github.com/isaacs/node-lru-cache"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cacheable"
  install_command: "npm install cacheable"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jaredwray
  type: unknown
---

# cacheable

## Overview
High Performance Layer 1 / Layer 2 Caching with Keyv Storage.

## When to use
- You are working on a npm project and need: High Performance Layer 1 / Layer 2 Caching with Keyv Storage.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cacheable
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cacheable version 2.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cacheable | 2026-12-12 |
| `ev-002` | Demand evidence: 58,966,305 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cacheable | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
