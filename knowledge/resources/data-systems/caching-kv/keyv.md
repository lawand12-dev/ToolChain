---
schema_version: "2.0.0"
id: "tech:keyv"
record_revision: 3
kind: "library"
name: "keyv"
aliases: []
summary: "Simple key-value storage with support for multiple backends."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "keyv", github_repo: "jaredwray/keyv"}
links:
  official_site: null
  documentation: "https://github.com/jaredwray/keyv/blob/HEAD/README.md"
  repository: "https://github.com/jaredwray/keyv"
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
  note: "Listed on the npm registry at version 6.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-07-07"},{"major":"1","status":"eol","released_at":"2017-08-02","snapshot_path":"knowledge/versions/tech-keyv/1.md","migration_url":"https://registry.npmjs.org/keyv"},{"major":"2","status":"eol","released_at":"2017-08-11","snapshot_path":"knowledge/versions/tech-keyv/2.md","migration_url":"https://registry.npmjs.org/keyv"},{"major":"3","status":"eol","released_at":"2017-10-03","snapshot_path":"knowledge/versions/tech-keyv/3.md","migration_url":"https://registry.npmjs.org/keyv"},{"major":"4","status":"eol","released_at":"2019-11-16","snapshot_path":"knowledge/versions/tech-keyv/4.md","migration_url":"https://registry.npmjs.org/keyv"},{"major":"5","status":"unknown","released_at":"2024-08-20"},{"major":"6","status":"current","released_at":"2026-10-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple key-value storage with support for multiple backends."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:redis", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Keyv provides a consistent key-value storage interface and its installation lines include the @keyv/redis adapter.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:memcached", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Keyv lists a memcache backend among its storage adapters for a consistent key-value interface.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:sqlite", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Keyv provides a consistent key-value interface and lists a SQLite storage backend among its adapters.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jaredwray/keyv LICENSE file is the MIT license text for keyv.", source_url: "https://github.com/jaredwray/keyv/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jaredwray/keyv release tag v6.2.0 confirms version 6.2.0 of keyv.", source_url: "https://github.com/jaredwray/keyv/releases/tag/v6.2.0", source_tier: "tier1_official_primary", version_scope: "6.2.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:redis documented: Keyv provides a consistent key-value storage interface and its installation lines include the @keyv/redis adapter.", "source_url": "https://github.com/jaredwray/keyv", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag v6.2.0 declares type module with main and module entries ./dist/index.mjs and types entry ./dist/index.d.mts.", source_url: "https://github.com/jaredwray/keyv/blob/v6.2.0/core/keyv/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag v6.2.0 declares keyv version 6.2.0 under the MIT license."
    source_url: "https://github.com/jaredwray/keyv/blob/v6.2.0/core/keyv/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official repository README describes Keyv as simple key-value storage with support for multiple backends."
    source_url: "https://github.com/jaredwray/keyv/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "keyv"
  install_command: "npm install keyv"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lukechilds
  type: unknown
---

# keyv

## Overview
Simple key-value storage with support for multiple backends.

## When to use
- You are working on a npm project and need: Simple key-value storage with support for multiple backends.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install keyv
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
- Latest stable recorded at creation: 6.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists keyv version 6.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/keyv | 2026-12-12 |
| `ev-002` | Demand evidence: 243,281,455 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/keyv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
