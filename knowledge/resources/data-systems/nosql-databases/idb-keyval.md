---
schema_version: "2.0.0"
id: "tech:idb-keyval"
record_revision: 3
kind: "library"
name: "Idb Keyval"
aliases: []
summary: Idb Keyval is a super-simple promise-based key-value store implemented with IndexedDB, small and tree-shakeable at 295 bytes for get/set.
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["open-source"]
external_ids: {npm_package: "idb-keyval", github_repo: "jakearchibald/idb-keyval"}
links:
  official_site: null
  documentation: "https://github.com/jakearchibald/idb-keyval/blob/HEAD/README.md"
  repository: "https://github.com/jakearchibald/idb-keyval"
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
  note: "Listed on the npm registry at version 6.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-08-11"},{"major":"2","status":"eol","released_at":"2016-08-11","snapshot_path":"knowledge/versions/tech-idb-keyval/2.md","migration_url":"https://registry.npmjs.org/idb-keyval"},{"major":"3","status":"eol","released_at":"2018-03-21","snapshot_path":"knowledge/versions/tech-idb-keyval/3.md","migration_url":"https://registry.npmjs.org/idb-keyval"},{"major":"4","status":"unknown","released_at":"2021-01-11"},{"major":"5","status":"unknown","released_at":"2021-01-13"},{"major":"6","status":"current","released_at":"2021-09-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tiny IndexedDB key-value store wrapper."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:idb
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:localforage"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both store key-value data over IndexedDB, while the idb-keyval README notes localForage supports older browsers with absent IDB implementations."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:dexie"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both wrap IndexedDB in JavaScript, while idb-keyval stays a tiny promise key-value store and Dexie provides a fuller database API."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official idb-keyval LICENCE file states Apache License Version 2.0 terms for the project.", source_url: "https://raw.githubusercontent.com/jakearchibald/idb-keyval/HEAD/LICENCE", source_tier: "tier1_official_primary", version_scope: "6.3.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official idb-keyval README describes a super-simple promise-based key-value store implemented with IndexedDB.", source_url: "https://github.com/jakearchibald/idb-keyval/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official idb-keyval package.json defines idb-keyval version 6.3.0 with Apache-2.0 license metadata.", source_url: "https://raw.githubusercontent.com/jakearchibald/idb-keyval/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "6.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jakearchibald/idb-keyval releases page publishes the project versioned release history."
    source_url: "https://github.com/jakearchibald/idb-keyval/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official idb-keyval README points readers to IDB on NPM for heavier IndexedDB use beyond a simple key-value store."
    source_url: "https://raw.githubusercontent.com/jakearchibald/idb-keyval/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jakearchibald/idb-keyval releases page lists published releases used to track the current release line."
    source_url: "https://github.com/jakearchibald/idb-keyval/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jakearchibald/idb-keyval). README: ''This is a super-simple promise-based keyval store implemented with IndexedDB'' and ''It''s small and tree-shakeable. If you only use get…'
    source_url: https://github.com/jakearchibald/idb-keyval
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official localForage website presents localForage as a JavaScript library with a simple localStorage-like API over offline storage."
    source_url: "https://localforage.github.io/localForage/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Dexie website presents Dexie.js for building offline-first web applications."
    source_url: "https://dexie.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "idb-keyval"
  install_command: "npm install idb-keyval"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jaffathecake
  type: unknown
---

# Idb Keyval

## Overview
Tiny IndexedDB key-value store wrapper.

## When to use
- You are working on a npm project and need: Tiny IndexedDB key-value store wrapper.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install idb-keyval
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
- Latest stable recorded at creation: 6.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists idb-keyval version 6.3.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/idb-keyval | 2026-12-12 |
| `ev-002` | Demand evidence: 17,772,327 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/idb-keyval | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
