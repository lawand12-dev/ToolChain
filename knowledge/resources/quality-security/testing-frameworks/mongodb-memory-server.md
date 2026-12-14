---
schema_version: "2.0.0"
id: "tech:mongodb-memory-server"
record_revision: 1
kind: "developer_tool"
name: "mongodb-memory-server"
aliases: []
summary: "MongoDB Server for testing (auto-download latest version). The server will allow you to connect your favourite ODM or client library to the MongoDB Server and run parallel integration tests isolated from each other."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "mongodb-memory-server", github_repo: "typegoose/mongodb-memory-server"}
links:
  official_site: null
  documentation: https://typegoose.github.io/mongodb-memory-server/
  repository: "https://github.com/typegoose/mongodb-memory-server"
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
  note: "Listed on the npm registry at version 12.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.0.0","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2019-09-11"},{"major":"6","status":"eol","released_at":"2019-10-22","snapshot_path":"knowledge/versions/tech-mongodb-memory-server/6.md","migration_url":"https://registry.npmjs.org/mongodb-memory-server"},{"major":"7","status":"eol","released_at":"2021-07-01","snapshot_path":"knowledge/versions/tech-mongodb-memory-server/7.md","migration_url":"https://registry.npmjs.org/mongodb-memory-server"},{"major":"8","status":"unknown","released_at":"2021-11-01"},{"major":"9","status":"unknown","released_at":"2023-10-06"},{"major":"10","status":"unknown","released_at":"2024-07-18"},{"major":"11","status":"current","released_at":"2025-12-15"},{"major":"12","status":"current","released_at":"2026-12-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MongoDB Server for testing (auto-download latest version). The server will allow you to connect your favourite ODM or client library to the MongoDB Server and run parallel integration tests isolated from each other."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mongodb-memory-server version 12.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mongodb-memory-server", "source_tier": "tier2_registry_advisory", "version_scope": "12.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,279,522 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mongodb-memory-server", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:mongodb-memory-server: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/typegoose/mongodb-memory-server).'
    source_url: https://github.com/typegoose/mongodb-memory-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:mongodb-memory-server: npm registry dependencies of mongodb-memory-server@12.0.0: tslib ^2.9.1 (source: https://registry.npmjs.org/mongodb-memory-server).'
    source_url: https://registry.npmjs.org/mongodb-memory-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mongodb-memory-server: versions.tracked_majors (source: https://github.com/typegoose/mongodb-memory-server/releases).'
    source_url: https://github.com/typegoose/mongodb-memory-server/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/typegoose/mongodb-memory-server). README for typegoose/mongodb-memory-server describes “MongoDB Server for testing (auto-download latest version). The server will…'
    source_url: https://github.com/typegoose/mongodb-memory-server
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/mongodb-memory-server). npm time: major 5 last published 2019-10-22; major 8 first published 2021-09-23; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/mongodb-memory-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/mongodb-memory-server). npm dist-tags.latest=12.0.0; major 12 is max tracked major'
    source_url: https://registry.npmjs.org/mongodb-memory-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: typegoose
  type: company
  url: https://github.com/typegoose
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - ephemeral_mongodb_for_tests
    - in_memory_database_testing
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# mongodb-memory-server

## Overview
MongoDB Server for testing (auto-download latest version). The server will allow you to connect your favourite ODM or client library to the MongoDB Server and run parallel integration tests isolated from each other.

## When to use
- You are working on a npm project and need: MongoDB Server for testing (auto-download latest version). The server will allow you to connect your favourite ODM or client library to the MongoDB Server and run parallel integration tests isolated from each other.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mongodb-memory-server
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
- Latest stable recorded at creation: 12.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mongodb-memory-server version 12.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mongodb-memory-server | 2026-12-12 |
| `ev-002` | Demand evidence: 3,279,522 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mongodb-memory-server | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
