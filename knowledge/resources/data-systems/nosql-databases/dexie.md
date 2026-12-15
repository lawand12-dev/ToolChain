---
schema_version: "2.0.0"
id: "tech:dexie"
record_revision: 3
kind: "library"
name: "Dexie"
aliases: []
summary: "Dexie.js IndexedDB wrapper with declarative queries."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["open-source"]
external_ids: {npm_package: "dexie", github_repo: "dexie/Dexie"}
links:
  official_site: "https://dexie.org"
  documentation: https://dexie.org/docs
  repository: "https://github.com/dexie/Dexie"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.4.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.4.7","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-08-21"},{"major":"1","status":"eol","released_at":"2014-11-15","snapshot_path":"knowledge/versions/tech-dexie/1.md","migration_url":"https://registry.npmjs.org/dexie"},{"major":"2","status":"eol","released_at":"2017-09-22","snapshot_path":"knowledge/versions/tech-dexie/2.md","migration_url":"https://registry.npmjs.org/dexie"},{"major":"3","status":"unknown","released_at":"2020-05-03"},{"major":"4","status":"current","released_at":"2024-03-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Dexie.js IndexedDB wrapper with declarative queries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:idb"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dexie and idb both wrap IndexedDB in browsers, with Dexie providing declarative queries over relational-style tables."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dexie ships TypeScript typings for its IndexedDB wrapper API."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dexie/Dexie.js LICENSE file states the Apache-2.0 license terms for Dexie.", source_url: "https://raw.githubusercontent.com/dexie/Dexie.js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dexie/Dexie.js repository presents the Dexie project and its source code.", source_url: "https://github.com/dexie/Dexie.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official dexie/Dexie.js release v4.4.7 confirms Dexie version 4.4.7.", source_url: "https://github.com/dexie/Dexie.js/releases/tag/v4.4.7", source_tier: "tier1_official_primary", version_scope: "4.4.7", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dexie/Dexie.js repository contains the Dexie source code and project files."
    source_url: "https://github.com/dexie/Dexie.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official Dexie documentation site presents Dexie."
    source_url: "https://dexie.org/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Dexie tutorial Get started with Dexie in React documents using Dexie with React components and useLiveQuery."
    source_url: "https://dexie.org/docs/Tutorial/React"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dexie/Dexie.js releases page lists versioned releases of Dexie."
    source_url: "https://github.com/dexie/Dexie.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jakearchibald/idb repository presents idb."
    source_url: "https://github.com/jakearchibald/idb"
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
  package_name: "dexie"
  install_command: "npm install dexie"
  module_formats: ["esm", "cjs"]
maintainer:
  name: anders.ekdahl
  type: unknown
---

# Dexie

## Overview
Dexie.js IndexedDB wrapper with declarative queries.

## When to use
- You are working on a npm project and need: Dexie.js IndexedDB wrapper with declarative queries.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dexie
```

## Configuration and usage
See the upstream documentation at https://dexie.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.4.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dexie version 4.4.7 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/dexie | 2026-12-12 |
| `ev-002` | Demand evidence: 3,843,053 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dexie | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
