---
schema_version: "2.0.0"
id: "tech:kafkajs"
record_revision: 3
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
  documentation: "https://kafka.js.org/docs/getting-started"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official tulios/kafkajs LICENSE at v2.2.4 states MIT license terms.", source_url: "https://github.com/tulios/kafkajs/blob/v2.2.4/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.2.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tulios/kafkajs releases page publishes versioned releases and release activity for Kafkajs.", source_url: "https://github.com/tulios/kafkajs/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tulios/kafkajs release v2.2.4 confirms latest stable version 2.2.4.", source_url: "https://github.com/tulios/kafkajs/releases/tag/v2.2.4", source_tier: "tier1_official_primary", version_scope: "2.2.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tulios/kafkajs repository contains the Kafkajs source code and project documentation."
    source_url: "https://github.com/tulios/kafkajs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tulios/kafkajs README lists support for AWS IAM authentication."
    source_url: "https://raw.githubusercontent.com/tulios/kafkajs/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tulios/kafkajs README lists a Prometheus metrics integration through instrumentation events."
    source_url: "https://raw.githubusercontent.com/tulios/kafkajs/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tulios/kafkajs README describes KafkaJS as a modern Apache Kafka client for Node.js."
    source_url: "https://raw.githubusercontent.com/tulios/kafkajs/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tulios/kafkajs releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/tulios/kafkajs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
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
