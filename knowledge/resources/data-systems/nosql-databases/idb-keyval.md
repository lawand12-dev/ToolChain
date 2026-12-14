---
schema_version: "2.0.0"
id: "tech:idb-keyval"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists idb-keyval version 6.3.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/idb-keyval", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 17,772,327 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/idb-keyval", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms idb-keyval module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/idb-keyval","source_tier":"tier2_registry_advisory","version_scope":"6.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:idb-keyval: maintainer.name, maintainer.type (source: https://registry.npmjs.org/idb-keyval).'
    source_url: https://registry.npmjs.org/idb-keyval
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:idb for tech:idb-keyval: README references idb as the underlying IndexedDB promise wrapper this keyval store is built around (its first example creates an idb keyval store). (source:…'
    source_url: https://raw.githubusercontent.com/jakearchibald/idb-keyval/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/idb-keyval). npm time: major 1 last published 2016-08-11; major 3 first published 2018-03-21; zero publishes since || npm time: major 2 last publ…'
    source_url: https://registry.npmjs.org/idb-keyval
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jakearchibald/idb-keyval). README: ''This is a super-simple promise-based keyval store implemented with IndexedDB'' and ''It''s small and tree-shakeable. If you only use get…'
    source_url: https://github.com/jakearchibald/idb-keyval
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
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
