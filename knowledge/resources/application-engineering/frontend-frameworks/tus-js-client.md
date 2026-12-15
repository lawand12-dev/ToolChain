---
schema_version: "2.0.0"
id: "tech:tus-js-client"
record_revision: 3
kind: "library"
name: "Tus JS Client"
aliases: []
summary: "Tus resumable upload client for JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "tus-js-client", github_repo: "tus/tus-js-client"}
links:
  official_site: null
  documentation: https://tus.io/
  repository: "https://github.com/tus/tus-js-client"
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
  note: "Listed on the npm registry at version 4.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-08-20"},{"major":"2","status":"eol","released_at":"2020-05-07","snapshot_path":"knowledge/versions/tech-tus-js-client/2.md","migration_url":"https://registry.npmjs.org/tus-js-client"},{"major":"3","status":"eol","released_at":"2022-08-03","snapshot_path":"knowledge/versions/tech-tus-js-client/3.md","migration_url":"https://registry.npmjs.org/tus-js-client"},{"major":"4","status":"current","released_at":"2023-12-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tus resumable upload client for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-native
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:cordova
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:deno"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The tus-js-client README states it can be used inside Deno applications."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tus/tus-js-client LICENSE file contains The MIT License text.", source_url: "https://raw.githubusercontent.com/tus/tus-js-client/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tus/tus-js-client release v4.3.1 is the tus-js-client 4.3.1 release recorded for this package.", source_url: "https://github.com/tus/tus-js-client/releases/tag/v4.3.1", source_tier: "tier1_official_primary", version_scope: "4.3.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v4.3.1 sets name tus-js-client, version 4.3.1, license MIT and description a pure JavaScript client for the tus resumable upload protocol.", source_url: "https://raw.githubusercontent.com/tus/tus-js-client/v4.3.1/package.json", source_tier: "tier1_official_primary", version_scope: "4.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tus-js-client README describes a pure JavaScript client for the tus resumable upload protocol usable in browsers, Node.js, Deno, Bun, React Native and Cordova."
    source_url: "https://raw.githubusercontent.com/tus/tus-js-client/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tus project documentation is published at tus.io."
    source_url: "https://tus.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tus-js-client README states tus-js-client can be used inside React Native applications."
    source_url: "https://raw.githubusercontent.com/tus/tus-js-client/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tus-js-client README states tus-js-client can be used inside Apache Cordova applications."
    source_url: "https://raw.githubusercontent.com/tus/tus-js-client/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tus/tus-js-client releases page lists the 4.x release history for this package."
    source_url: "https://github.com/tus/tus-js-client/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tus-js-client"
  install_command: "npm install tus-js-client"
  module_formats: ["esm", "cjs"]
maintainer:
  name: acconut
  type: unknown
---

# Tus JS Client

## Overview
Tus resumable upload client for JavaScript.

## When to use
- You are working on a npm project and need: Tus resumable upload client for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tus-js-client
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
- Latest stable recorded at creation: 4.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tus-js-client version 4.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tus-js-client | 2026-12-12 |
| `ev-002` | Demand evidence: 3,692,122 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tus-js-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
