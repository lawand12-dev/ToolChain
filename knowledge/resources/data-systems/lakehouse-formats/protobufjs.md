---
schema_version: "2.0.0"
id: "tech:protobufjs"
record_revision: 2
kind: "library"
name: "protobufjs"
aliases: []
summary: "Protocol Buffers for JavaScript & TypeScript."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "protobufjs", github_repo: "protobufjs/protobuf"}
links:
  official_site: null
  documentation: https://github.com/protobufjs/protobuf.js#readme
  repository: "https://github.com/protobufjs/protobuf"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 8.8.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.8.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-03-01"},{"major":"1","status":"eol","released_at":"2013-06-27","snapshot_path":"knowledge/versions/tech-protobufjs/1.md","migration_url":"https://registry.npmjs.org/protobufjs"},{"major":"2","status":"eol","released_at":"2013-12-18","snapshot_path":"knowledge/versions/tech-protobufjs/2.md","migration_url":"https://registry.npmjs.org/protobufjs"},{"major":"3","status":"eol","released_at":"2014-06-28","snapshot_path":"knowledge/versions/tech-protobufjs/3.md","migration_url":"https://registry.npmjs.org/protobufjs"},{"major":"4","status":"eol","released_at":"2015-06-25","snapshot_path":"knowledge/versions/tech-protobufjs/4.md","migration_url":"https://registry.npmjs.org/protobufjs"},{"major":"5","status":"eol","released_at":"2015-11-16","snapshot_path":"knowledge/versions/tech-protobufjs/5.md","migration_url":"https://registry.npmjs.org/protobufjs"},{"major":"6","status":"unknown","released_at":"2016-11-28"},{"major":"7","status":"unknown","released_at":"2022-07-08"},{"major":"8","status":"current","released_at":"2025-12-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Protocol Buffers for JavaScript & TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:protobuf
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists protobufjs version 8.8.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/protobufjs", "source_tier": "tier2_registry_advisory", "version_scope": "8.8.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 145,112,476 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/protobufjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms protobufjs module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/protobufjs","source_tier":"tier2_registry_advisory","version_scope":"8.8.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:protobufjs: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/protobufjs).'
    source_url: https://registry.npmjs.org/protobufjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:protobuf for tech:protobufjs: npm registry description for protobufjs: "Protocol Buffers for JavaScript & TypeScript". (source: https://registry.npmjs.org/protobufjs).'
    source_url: https://registry.npmjs.org/protobufjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/protobufjs). npm time: major 0 last published 2013-05-14; major 3 first published 2014-06-28; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/protobufjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "protobufjs"
  install_command: "npm install protobufjs"
  module_formats: ["cjs"]
maintainer:
  name: dcode
  type: unknown
---

# protobufjs

## Overview
Protocol Buffers for JavaScript & TypeScript.

## When to use
- You are working on a npm project and need: Protocol Buffers for JavaScript & TypeScript.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install protobufjs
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
- Latest stable recorded at creation: 8.8.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists protobufjs version 8.8.1 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/protobufjs | 2026-12-12 |
| `ev-002` | Demand evidence: 145,112,476 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/protobufjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
