---
schema_version: "2.0.0"
id: "tech:tus-js-client"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tus-js-client version 4.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tus-js-client", "source_tier": "tier2_registry_advisory", "version_scope": "4.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,692,122 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/tus-js-client", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms tus-js-client module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/tus-js-client","source_tier":"tier2_registry_advisory","version_scope":"4.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tus-js-client: maintainer.name, maintainer.type (source: https://registry.npmjs.org/tus-js-client).'
    source_url: https://registry.npmjs.org/tus-js-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:tus-js-client: links.documentation (source: https://github.com/tus/tus-js-client).'
    source_url: https://github.com/tus/tus-js-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:react-native for tech:tus-js-client: README states tus-js-client "can be used inside browsers, Node.js, Deno, Bun, React Native and Apache Cordova applications". (source:…'
    source_url: https://raw.githubusercontent.com/tus/tus-js-client/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cordova for tech:tus-js-client: README states tus-js-client "can be used inside browsers, Node.js, Deno, Bun, React Native and Apache Cordova applications". (source:…'
    source_url: https://raw.githubusercontent.com/tus/tus-js-client/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/tus-js-client). npm time: major 1 last published 2019-10-12; major 3 first published 2022-06-07; zero publishes since || npm time: major 2 last p…'
    source_url: https://registry.npmjs.org/tus-js-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
