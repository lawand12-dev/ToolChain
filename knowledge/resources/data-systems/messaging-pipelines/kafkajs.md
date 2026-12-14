---
schema_version: "2.0.0"
id: "tech:kafkajs"
record_revision: 2
kind: "library"
name: "Kafkajs"
aliases: []
summary: "KafkaJS modern Apache Kafka client for Node.js."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "kafkajs", github_repo: "tulios/kafkajs"}
links:
  official_site: "https://kafka.js.org"
  documentation: null
  repository: "https://github.com/tulios/kafkajs"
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
  note: "Listed on the npm registry at version 2.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-10-15"},{"major":"1","status":"unknown","released_at":"2018-05-14"},{"major":"2","status":"current","released_at":"2022-05-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: KafkaJS modern Apache Kafka client for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aws
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:prometheus
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:kafka
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists kafkajs version 2.2.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/kafkajs", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,640,497 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/kafkajs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms kafkajs module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/kafkajs","source_tier":"tier2_registry_advisory","version_scope":"2.2.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kafkajs: maintainer.name, maintainer.type (source: https://registry.npmjs.org/kafkajs).'
    source_url: https://registry.npmjs.org/kafkajs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:aws for tech:kafkajs: README feature list includes "Support for AWS IAM authentication". (source: https://raw.githubusercontent.com/tulios/kafkajs/master/README.md).'
    source_url: https://raw.githubusercontent.com/tulios/kafkajs/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:prometheus for tech:kafkajs: README feature list includes a Prometheus metrics integration ("Integrate with Prometheus"). (source: https://raw.githubusercontent.com/tulios/kafkajs/master/README.md).'
    source_url: https://raw.githubusercontent.com/tulios/kafkajs/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:kafka for tech:kafkajs: README tagline: "A modern Apache Kafka client for Node.js". (source: https://raw.githubusercontent.com/tulios/kafkajs/master/README.md).'
    source_url: https://raw.githubusercontent.com/tulios/kafkajs/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/kafkajs). npm time: major 0 last published 2018-04-11; major 2 first published 2022-05-06; zero publishes since'
    source_url: https://registry.npmjs.org/kafkajs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "kafkajs"
  install_command: "npm install kafkajs"
  module_formats: ["cjs"]
maintainer:
  name: nevon
  type: unknown
---

# Kafkajs

## Overview
KafkaJS modern Apache Kafka client for Node.js.

## When to use
- You are working on a npm project and need: KafkaJS modern Apache Kafka client for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install kafkajs
```

## Configuration and usage
See the upstream documentation at https://kafka.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.2.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists kafkajs version 2.2.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/kafkajs | 2026-12-12 |
| `ev-002` | Demand evidence: 5,640,497 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/kafkajs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
