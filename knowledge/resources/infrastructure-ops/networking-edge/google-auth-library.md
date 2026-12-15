---
schema_version: "2.0.0"
id: "tech:google-auth-library"
record_revision: 3
kind: "library"
name: "google-auth-library"
aliases: []
summary: "Google APIs Authentication Client Library for Node.js."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source"]
external_ids: {npm_package: "google-auth-library", github_repo: "googleapis/google-cloud-node"}
links:
  official_site: null
  documentation: https://github.com/googleapis/google-cloud-node/tree/main/core/packages/google-auth-library-nodejs
  repository: "https://github.com/googleapis/google-cloud-node"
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
  note: "Listed on the npm registry at version 11.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-02-24"},{"major":"1","status":"eol","released_at":"2018-01-09","snapshot_path":"knowledge/versions/tech-google-auth-library/1.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"2","status":"eol","released_at":"2018-08-30","snapshot_path":"knowledge/versions/tech-google-auth-library/2.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"3","status":"eol","released_at":"2019-01-16","snapshot_path":"knowledge/versions/tech-google-auth-library/3.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"4","status":"eol","released_at":"2019-05-08","snapshot_path":"knowledge/versions/tech-google-auth-library/4.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"5","status":"eol","released_at":"2019-07-23","snapshot_path":"knowledge/versions/tech-google-auth-library/5.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"6","status":"eol","released_at":"2020-03-26","snapshot_path":"knowledge/versions/tech-google-auth-library/6.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"7","status":"eol","released_at":"2021-02-08","snapshot_path":"knowledge/versions/tech-google-auth-library/7.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"8","status":"eol","released_at":"2022-04-20","snapshot_path":"knowledge/versions/tech-google-auth-library/8.md","migration_url":"https://registry.npmjs.org/google-auth-library"},{"major":"9","status":"unknown","released_at":"2023-07-20"},{"major":"10","status":"unknown","released_at":"2025-06-11"},{"major":"11","status":"current","released_at":"2026-07-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Google APIs Authentication Client Library for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:googleapis
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:firebase-admin
    relation: works_with
    conditions: "google-auth-library provides the Google authentication client used by the Firebase Admin Node.js SDK."
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: tech:authlib
    relation: alternative_to
    conditions: "Both are authentication client libraries; google-auth-library targets Google APIs from Node.js while Authlib implements OAuth and OpenID Connect primarily for Python."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official googleapis/google-cloud-node LICENSE file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/googleapis/google-cloud-node/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official googleapis/google-cloud-node release google-auth-library-v11.4.0 confirms version 11.4.0 of google-auth-library is published.", source_url: "https://github.com/googleapis/google-cloud-node/releases/tag/google-auth-library-v11.4.0", source_tier: "tier1_official_primary", version_scope: "11.4.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official google-cloud-node directory contains the google-auth-library Node.js package, the Google APIs authentication client library.", source_url: "https://github.com/googleapis/google-cloud-node/tree/main/core/packages/google-auth-library-nodejs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official googleapis/google-cloud-node repository is the monorepo source for Google Cloud Node.js client libraries, including google-auth-library."
    source_url: "https://github.com/googleapis/google-cloud-node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official googleapis/google-cloud-node releases page publishes the 11.x release history for google-auth-library."
    source_url: "https://github.com/googleapis/google-cloud-node/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official googleapis/google-cloud-node tags page lists the google-auth-library-v11.4.0 tag for google-auth-library."
    source_url: "https://github.com/googleapis/google-cloud-node/tags"
    source_tier: "tier1_official_primary"
    version_scope: "11.4.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official authlib/authlib repository presents Authlib as a Python library for OAuth and OpenID Connect."
    source_url: "https://github.com/authlib/authlib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "google-auth-library"
  install_command: "npm install google-auth-library"
  module_formats: ["cjs"]
maintainer:
  name: google-wombot
  type: unknown
---

# google-auth-library

## Overview
Google APIs Authentication Client Library for Node.js.

## When to use
- You are working on a npm project and need: Google APIs Authentication Client Library for Node.js.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install google-auth-library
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
- Latest stable recorded at creation: 11.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists google-auth-library version 11.4.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/google-auth-library | 2026-12-12 |
| `ev-002` | Demand evidence: 161,481,863 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/google-auth-library | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
