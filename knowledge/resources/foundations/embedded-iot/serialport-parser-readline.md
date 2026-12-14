---
schema_version: "2.0.0"
id: "tech:serialport-parser-readline"
record_revision: 2
kind: "library"
name: "Parser Readline"
aliases: []
summary: "SerialPort readline parser splitting serial data by lines."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["open-source"]
external_ids: {npm_package: "@serialport/parser-readline", github_repo: "serialport/node-serialport"}
links:
  official_site: null
  documentation: https://serialport.io
  repository: "https://github.com/serialport/node-serialport"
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
  note: "Listed on the npm registry at version 13.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-05-05"},{"major":"2","status":"eol","released_at":"2018-08-29","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/2.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"3","status":"eol","released_at":"2019-05-16","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/3.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"8","status":"eol","released_at":"2019-09-18","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/8.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"9","status":"eol","released_at":"2020-05-10","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/9.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"10","status":"eol","released_at":"2021-12-11","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/10.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"11","status":"eol","released_at":"2023-04-29","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/11.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"12","status":"eol","released_at":"2023-08-29","snapshot_path":"knowledge/versions/tech-serialport-parser-readline/12.md","migration_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline"},{"major":"13","status":"current","released_at":"2024-12-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SerialPort readline parser splitting serial data by lines."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @serialport/parser-readline version 13.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@serialport%2fparser-readline", "source_tier": "tier2_registry_advisory", "version_scope": "13.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 897,985 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@serialport/parser-readline", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @serialport/parser-readline module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40serialport%2Fparser-readline","source_tier":"tier2_registry_advisory","version_scope":"13.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:serialport-parser-readline: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40serialport%2Fparser-readline).'
    source_url: https://registry.npmjs.org/%40serialport%2Fparser-readline
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:serialport-parser-readline: links.documentation (source: https://github.com/serialport/node-serialport).'
    source_url: https://github.com/serialport/node-serialport
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40serialport%2Fparser-readline). npm time: major 1 last published 2018-05-06; major 3 first published 2019-05-16; zero publishes since || npm ti…'
    source_url: https://registry.npmjs.org/%40serialport%2Fparser-readline
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@serialport/parser-readline"
  install_command: "npm install @serialport/parser-readline"
  module_formats: ["cjs"]
maintainer:
  name: reconbot
  type: unknown
---

# Parser Readline

## Overview
SerialPort readline parser splitting serial data by lines.

## When to use
- You are working on a npm project and need: SerialPort readline parser splitting serial data by lines.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @serialport/parser-readline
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
- Latest stable recorded at creation: 13.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @serialport/parser-readline version 13.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@serialport%2fparser-readline | 2026-12-12 |
| `ev-002` | Demand evidence: 897,985 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@serialport/parser-readline | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
