---
schema_version: "2.0.0"
id: "tech:mqtt-packet"
record_revision: 2
kind: "library"
name: "MQTT Packet"
aliases: []
summary: "MQTT packet encoding and decoding library underpinning MQTT.js."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["open-source"]
external_ids: {npm_package: "mqtt-packet", github_repo: "mqttjs/mqtt-packet"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mqttjs/mqtt-packet"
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
  note: "Listed on the npm registry at version 10.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-10-31"},{"major":"2","status":"eol","released_at":"2014-12-17","snapshot_path":"knowledge/versions/tech-mqtt-packet/2.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"3","status":"eol","released_at":"2015-01-09","snapshot_path":"knowledge/versions/tech-mqtt-packet/3.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"4","status":"eol","released_at":"2015-10-21","snapshot_path":"knowledge/versions/tech-mqtt-packet/4.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"5","status":"eol","released_at":"2016-09-07","snapshot_path":"knowledge/versions/tech-mqtt-packet/5.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"6","status":"eol","released_at":"2018-06-03","snapshot_path":"knowledge/versions/tech-mqtt-packet/6.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"7","status":"eol","released_at":"2021-06-07","snapshot_path":"knowledge/versions/tech-mqtt-packet/7.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"8","status":"eol","released_at":"2022-02-21","snapshot_path":"knowledge/versions/tech-mqtt-packet/8.md","migration_url":"https://registry.npmjs.org/mqtt-packet"},{"major":"9","status":"unknown","released_at":"2023-11-08"},{"major":"10","status":"current","released_at":"2026-11-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MQTT packet encoding and decoding library underpinning MQTT.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mqtt-packet version 10.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mqtt-packet", "source_tier": "tier2_registry_advisory", "version_scope": "10.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,611,742 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mqtt-packet", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms mqtt-packet module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/mqtt-packet","source_tier":"tier2_registry_advisory","version_scope":"10.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mqtt-packet: maintainer.name, maintainer.type (source: https://registry.npmjs.org/mqtt-packet).'
    source_url: https://registry.npmjs.org/mqtt-packet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:mqtt-packet: npm registry dependencies of mqtt-packet@10.0.0: ^4.3.4 (source: https://registry.npmjs.org/mqtt-packet).'
    source_url: https://registry.npmjs.org/mqtt-packet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/mqtt-packet). npm time: major 1 last published 2014-11-11; major 5 first published 2016-09-07; zero publishes since || npm time: major 2 last pub…'
    source_url: https://registry.npmjs.org/mqtt-packet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mqtt-packet"
  install_command: "npm install mqtt-packet"
  module_formats: ["esm"]
maintainer:
  name: matteo.collina
  type: unknown
---

# MQTT Packet

## Overview
MQTT packet encoding and decoding library underpinning MQTT.js.

## When to use
- You are working on a npm project and need: MQTT packet encoding and decoding library underpinning MQTT.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mqtt-packet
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
- Latest stable recorded at creation: 10.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mqtt-packet version 10.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mqtt-packet | 2026-12-12 |
| `ev-002` | Demand evidence: 4,611,742 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mqtt-packet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
