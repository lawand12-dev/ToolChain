---
schema_version: "2.0.0"
id: "tech:firebase-admin"
record_revision: 2
kind: "library"
name: "Firebase Admin SDK"
aliases: []
summary: The Firebase Admin Node.js SDK enables access to Firebase services from privileged environments.
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "firebase-admin", github_repo: "firebase/firebase-admin-node"}
links:
  official_site: "https://firebase.google.com/"
  documentation: null
  repository: "https://github.com/firebase/firebase-admin-node"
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
  note: "Listed on the npm registry at version 14.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.6.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-07-16"},{"major":"2","status":"eol","released_at":"2014-09-17","snapshot_path":"knowledge/versions/tech-firebase-admin/2.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"3","status":"eol","released_at":"2016-02-22","snapshot_path":"knowledge/versions/tech-firebase-admin/3.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"4","status":"eol","released_at":"2016-11-07","snapshot_path":"knowledge/versions/tech-firebase-admin/4.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"5","status":"eol","released_at":"2017-05-17","snapshot_path":"knowledge/versions/tech-firebase-admin/5.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"6","status":"eol","released_at":"2018-08-09","snapshot_path":"knowledge/versions/tech-firebase-admin/6.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"7","status":"eol","released_at":"2019-01-31","snapshot_path":"knowledge/versions/tech-firebase-admin/7.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"8","status":"eol","released_at":"2019-05-23","snapshot_path":"knowledge/versions/tech-firebase-admin/8.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"9","status":"eol","released_at":"2020-07-14","snapshot_path":"knowledge/versions/tech-firebase-admin/9.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"10","status":"eol","released_at":"2021-10-14","snapshot_path":"knowledge/versions/tech-firebase-admin/10.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"11","status":"eol","released_at":"2022-06-16","snapshot_path":"knowledge/versions/tech-firebase-admin/11.md","migration_url":"https://registry.npmjs.org/firebase-admin"},{"major":"12","status":"unknown","released_at":"2023-12-07"},{"major":"13","status":"unknown","released_at":"2024-11-12"},{"major":"14","status":"current","released_at":"2026-06-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Firebase admin SDK for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:google-auth-library
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jsonwebtoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists firebase-admin version 14.6.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/firebase-admin", "source_tier": "tier2_registry_advisory", "version_scope": "14.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 16,397,974 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/firebase-admin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms firebase-admin module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/firebase-admin","source_tier":"tier2_registry_advisory","version_scope":"14.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:firebase-admin: maintainer.name, maintainer.type (source: https://registry.npmjs.org/firebase-admin).'
    source_url: https://registry.npmjs.org/firebase-admin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:firebase-admin: npm registry dependencies of firebase-admin@14.6.0: ^3.1.1 (source: https://registry.npmjs.org/firebase-admin).'
    source_url: https://registry.npmjs.org/firebase-admin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:google-auth-library for tech:firebase-admin: npm registry dependencies of firebase-admin@14.6.0: ^11.1.0 (source: https://registry.npmjs.org/firebase-admin).'
    source_url: https://registry.npmjs.org/firebase-admin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jsonwebtoken for tech:firebase-admin: npm registry dependencies of firebase-admin@14.6.0: ^9.0.0 (source: https://registry.npmjs.org/firebase-admin).'
    source_url: https://registry.npmjs.org/firebase-admin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/firebase-admin). npm time: major 1 last published 2014-09-10; major 3 first published 2016-02-22; zero publishes since || npm time: major 2 last…'
    source_url: https://registry.npmjs.org/firebase-admin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/firebase/firebase-admin-node). README: ''The Firebase Admin Node.js SDK enables access to Firebase services from privileged environments'''
    source_url: https://github.com/firebase/firebase-admin-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "firebase-admin"
  install_command: "npm install firebase-admin"
  module_formats: ["esm", "cjs"]
maintainer:
  name: firebase-ops
  type: unknown
---

# Firebase Admin SDK

## Overview
Firebase admin SDK for Node.js.

## When to use
- You are working on a npm project and need: Firebase admin SDK for Node.js.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install firebase-admin
```

## Configuration and usage
See the upstream documentation at https://firebase.google.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 14.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists firebase-admin version 14.6.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/firebase-admin | 2026-12-12 |
| `ev-002` | Demand evidence: 16,397,974 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/firebase-admin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
