---
schema_version: "2.0.0"
id: "tech:idb"
record_revision: 3
kind: "library"
name: "idb"
aliases: []
summary: "A small wrapper that makes IndexedDB usable."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["open-source"]
external_ids: {npm_package: "idb", github_repo: "jakearchibald/idb"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/idb
  repository: "https://github.com/jakearchibald/idb"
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
  note: "Listed on the npm registry at version 8.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-08-25"},{"major":"2","status":"eol","released_at":"2016-12-13","snapshot_path":"knowledge/versions/tech-idb/2.md","migration_url":"https://registry.npmjs.org/idb"},{"major":"3","status":"eol","released_at":"2019-01-11","snapshot_path":"knowledge/versions/tech-idb/3.md","migration_url":"https://registry.npmjs.org/idb"},{"major":"4","status":"eol","released_at":"2019-03-15","snapshot_path":"knowledge/versions/tech-idb/4.md","migration_url":"https://registry.npmjs.org/idb"},{"major":"5","status":"eol","released_at":"2020-01-09","snapshot_path":"knowledge/versions/tech-idb/5.md","migration_url":"https://registry.npmjs.org/idb"},{"major":"6","status":"eol","released_at":"2021-01-06","snapshot_path":"knowledge/versions/tech-idb/6.md","migration_url":"https://registry.npmjs.org/idb"},{"major":"7","status":"eol","released_at":"2021-11-22","snapshot_path":"knowledge/versions/tech-idb/7.md","migration_url":"https://registry.npmjs.org/idb"},{"major":"8","status":"current","released_at":"2023-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A small wrapper that makes IndexedDB usable."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:idb-keyval
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:dexie"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "idb and Dexie both wrap IndexedDB in browsers, with Dexie providing declarative queries over relational-style tables."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "idb ships TypeScript declarations for its IndexedDB wrapper API."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jakearchibald/idb LICENSE file states the ISC license terms for idb.", source_url: "https://raw.githubusercontent.com/jakearchibald/idb/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jakearchibald/idb README presents the idb project.", source_url: "https://raw.githubusercontent.com/jakearchibald/idb/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jakearchibald/idb release v8.0.4 confirms idb version 8.0.4.", source_url: "https://github.com/jakearchibald/idb/releases/tag/v8.0.4", source_tier: "tier1_official_primary", version_scope: "8.0.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jakearchibald/idb repository contains the idb source code and project files."
    source_url: "https://github.com/jakearchibald/idb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jakearchibald/idb repository presents the idb project and its source code."
    source_url: "https://github.com/jakearchibald/idb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jakearchibald/idb releases page lists versioned releases of idb."
    source_url: "https://github.com/jakearchibald/idb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official idb-keyval README recommends IDB for more complex things like iteration and indexing."
    source_url: "https://github.com/jakearchibald/idb-keyval/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official dexie/Dexie.js repository presents Dexie, an IndexedDB wrapper with declarative queries."
    source_url: "https://github.com/dexie/Dexie.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official microsoft/TypeScript repository presents TypeScript."
    source_url: "https://github.com/microsoft/TypeScript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "idb"
  install_command: "npm install idb"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jaffathecake
  type: unknown
---

# idb

## Overview
A small wrapper that makes IndexedDB usable.

## When to use
- You are working on a npm project and need: A small wrapper that makes IndexedDB usable.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install idb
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
- Latest stable recorded at creation: 8.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists idb version 8.0.4 under license ISC (accessed 2026-12-12). | registry.npmjs.org/idb | 2026-12-12 |
| `ev-002` | Demand evidence: 41,193,752 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/idb | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
