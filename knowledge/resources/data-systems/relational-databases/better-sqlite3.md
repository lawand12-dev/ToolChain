---
schema_version: "2.0.0"
id: "tech:better-sqlite3"
record_revision: 3
kind: "library"
name: "better-sqlite3"
aliases: []
summary: "Fast, synchronous SQLite3 bindings for Node with a simple API."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: [open-source]
external_ids: {npm_package: "better-sqlite3", github_repo: "WiseLibs/better-sqlite3"}
links:
  official_site: null
  documentation: "https://github.com/WiseLibs/better-sqlite3/blob/HEAD/README.md"
  repository: "https://github.com/WiseLibs/better-sqlite3"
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
  note: "Listed on the npm registry at version 13.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-09-07"},{"major":"1","status":"eol","released_at":"2016-09-13","snapshot_path":"knowledge/versions/tech-better-sqlite3/1.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"2","status":"eol","released_at":"2017-03-01","snapshot_path":"knowledge/versions/tech-better-sqlite3/2.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"3","status":"eol","released_at":"2017-06-06","snapshot_path":"knowledge/versions/tech-better-sqlite3/3.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"4","status":"eol","released_at":"2017-08-29","snapshot_path":"knowledge/versions/tech-better-sqlite3/4.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"5","status":"eol","released_at":"2018-10-09","snapshot_path":"knowledge/versions/tech-better-sqlite3/5.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"6","status":"eol","released_at":"2020-02-24","snapshot_path":"knowledge/versions/tech-better-sqlite3/6.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"7","status":"eol","released_at":"2020-04-25","snapshot_path":"knowledge/versions/tech-better-sqlite3/7.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"8","status":"eol","released_at":"2022-11-22","snapshot_path":"knowledge/versions/tech-better-sqlite3/8.md","migration_url":"https://registry.npmjs.org/better-sqlite3"},{"major":"9","status":"unknown","released_at":"2023-10-10"},{"major":"10","status":"unknown","released_at":"2024-05-12"},{"major":"11","status":"unknown","released_at":"2024-05-31"},{"major":"12","status":"unknown","released_at":"2025-06-21"},{"major":"13","status":"current","released_at":"2026-07-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast, synchronous SQLite3 bindings for Node with a simple API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "better-sqlite3 installation requires a currently supported Node.js version.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:sqlite", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "better-sqlite3 is a synchronous SQLite3 library for Node.js with transaction support and a simple API.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:libsql-client", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "better-sqlite3 provides synchronous SQLite bindings for Node.js, while @libsql/client provides JavaScript and TypeScript libSQL access.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in WiseLibs/better-sqlite3 at HEAD contains the MIT License terms for better-sqlite3.", source_url: "https://github.com/WiseLibs/better-sqlite3/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "13.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official better-sqlite3 README describes better-sqlite3 as the fastest and simplest library for SQLite in Node.js.", source_url: "https://github.com/WiseLibs/better-sqlite3/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:nodejs documented: better-sqlite3 installation requires a currently supported Node.js version.", "source_url": "https://github.com/WiseLibs/better-sqlite3/blob/master/README.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in WiseLibs/better-sqlite3 at HEAD declares main entry lib/index.js for the better-sqlite3 package.", source_url: "https://github.com/WiseLibs/better-sqlite3/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "13.2.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official WiseLibs/better-sqlite3 release v13.2.0 is published upstream for the better-sqlite3 package."
    source_url: "https://github.com/WiseLibs/better-sqlite3/releases/tag/v13.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "13.2.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official WiseLibs/better-sqlite3 releases page lists the upstream releases of the better-sqlite3 package."
    source_url: "https://github.com/WiseLibs/better-sqlite3/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "better-sqlite3"
  install_command: "npm install better-sqlite3"
  module_formats: ["cjs"]
maintainer:
  name: joshuawise
  type: unknown
---

# better-sqlite3

## Overview
Fast, synchronous SQLite3 bindings for Node with a simple API.

## When to use
- You are working on a npm project and need: Fast, synchronous SQLite3 bindings for Node with a simple API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install better-sqlite3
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
- Latest stable recorded at creation: 13.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists better-sqlite3 version 13.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/better-sqlite3 | 2026-12-12 |
| `ev-002` | Demand evidence: 18,516,323 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/better-sqlite3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
