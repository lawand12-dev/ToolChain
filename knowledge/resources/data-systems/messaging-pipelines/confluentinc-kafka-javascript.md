---
schema_version: "2.0.0"
id: "tech:confluentinc-kafka-javascript"
record_revision: 4
kind: "library"
name: "@confluentinc/kafka-javascript"
aliases: []
summary: '@confluentinc/kafka-javascript is Confluent''s JavaScript client for Apache Kafka, aiming to be highly performant, reliable and easy to use while based on node-rdkafka and API compatible with KafkaJS.'
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "@confluentinc/kafka-javascript", github_repo: "confluentinc/confluent-kafka-javascript"}
links:
  official_site: null
  documentation: "https://github.com/confluentinc/confluent-kafka-javascript/blob/master/INTRODUCTION.md"
  repository: "https://github.com/confluentinc/confluent-kafka-javascript"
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
  note: "Listed on the npm registry at version 1.11.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.11.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-09-25"}, {major: "1", status: "current", released_at: "2024-12-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js bindings for librdkafka."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:kafka", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes confluent-kafka-javascript as Confluent's JavaScript client for Apache Kafka based on librdkafka.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:confluent", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes the client as a JavaScript client for Apache Kafka and the Confluent Platform.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:kafkajs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are JavaScript Apache Kafka clients, with this client providing an API compatible with KafkaJS to streamline migrations per the evidence and the KafkaJS catalog record describing a modern Apache Kafka client for Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official confluentinc/confluent-kafka-javascript package.json lists @confluentinc/kafka-javascript version 1.11.1 under the MIT license.", source_url: "https://github.com/confluentinc/confluent-kafka-javascript/blob/v1.11.1/package.json", source_tier: "tier1_official_primary", version_scope: "1.11.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official confluentinc/confluent-kafka-javascript release v1.11.1 confirms version 1.11.1 of @confluentinc/kafka-javascript.", source_url: "https://github.com/confluentinc/confluent-kafka-javascript/releases/tag/v1.11.1", source_tier: "tier1_official_primary", version_scope: "1.11.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:kafka documented: The repository describes confluent-kafka-javascript as Confluent's JavaScript client for Apache Kafka based on librdkafka.", "source_url": "https://github.com/confluentinc/confluent-kafka-javascript", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official confluentinc/confluent-kafka-javascript package.json at v1.11.1 defines the CJS entry point for @confluentinc/kafka-javascript through its main lib/index.js field.", source_url: "https://github.com/confluentinc/confluent-kafka-javascript/blob/v1.11.1/package.json", source_tier: "tier1_official_primary", version_scope: "1.11.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official confluentinc/confluent-kafka-javascript repository contains the @confluentinc/kafka-javascript source and documentation."
    source_url: "https://github.com/confluentinc/confluent-kafka-javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official confluentinc/confluent-kafka-javascript package.json lists js-yaml ^4.3.2 as a dependency of @confluentinc/kafka-javascript."
    source_url: "https://github.com/confluentinc/confluent-kafka-javascript/blob/v1.11.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/confluentinc/confluent-kafka-javascript). README: ''Confluent''s JavaScript Client for Apache Kafka'' and ''The goal is to provide an highly performant, reliable and easy to…'
    source_url: https://github.com/confluentinc/confluent-kafka-javascript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@confluentinc/kafka-javascript"
  install_command: "npm install @confluentinc/kafka-javascript"
  module_formats: ["cjs"]
maintainer:
  name: confluent-npm
  type: unknown
---

# @confluentinc/kafka-javascript

## Overview
Node.js bindings for librdkafka.

## When to use
- You are working on a npm project and need: Node.js bindings for librdkafka.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @confluentinc/kafka-javascript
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
- Latest stable recorded at creation: 1.11.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @confluentinc/kafka-javascript version 1.11.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@confluentinc%2fkafka-javascript | 2026-12-12 |
| `ev-002` | Demand evidence: 1,814,604 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@confluentinc%2Fkafka-javascript | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
