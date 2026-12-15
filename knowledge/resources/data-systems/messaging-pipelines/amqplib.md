---
schema_version: "2.0.0"
id: "tech:amqplib"
record_revision: 3
kind: "library"
name: "Amqplib"
aliases: []
summary: "AMQP client for RabbitMQ messaging in Node.js."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "amqplib", github_repo: "amqp-node/amqplib"}
links:
  official_site: null
  documentation: https://amqp-node.github.io/amqplib/
  repository: "https://github.com/amqp-node/amqplib"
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
  note: "Listed on the npm registry at version 2.4.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.4.4", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-05-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: AMQP client for RabbitMQ messaging in Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:rabbitmq
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "amqplib is an AMQP client for RabbitMQ messaging in Node.js."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:kafkajs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "amqplib and KafkaJS both provide JavaScript messaging clients, with amqplib speaking AMQP to RabbitMQ and KafkaJS producing and consuming Kafka topics."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official amqp-node/amqplib LICENSE file states the MIT license terms for Amqplib.", source_url: "https://raw.githubusercontent.com/amqp-node/amqplib/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official amqp-node/amqplib README presents the Amqplib project.", source_url: "https://raw.githubusercontent.com/amqp-node/amqplib/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official amqp-node/amqplib releases page lists versioned releases of Amqplib.", source_url: "https://github.com/amqp-node/amqplib/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official amqp-node/amqplib release v2.4.4 confirms Amqplib version 2.4.4.", source_url: "https://github.com/amqp-node/amqplib/releases/tag/v2.4.4", source_tier: "tier1_official_primary", version_scope: "2.4.4", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official amqp-node/amqplib repository contains the Amqplib source code and project files."
    source_url: "https://github.com/amqp-node/amqplib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "The official Amqplib documentation site presents Amqplib."
    source_url: "https://amqp-node.github.io/amqplib/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official amqp-node/amqplib README states this library is for RabbitMQ (AMQP 0-9-1)."
    source_url: "https://raw.githubusercontent.com/amqp-node/amqplib/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official nodejs/node repository presents Node.js."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official tulios/kafkajs repository presents Kafkajs."
    source_url: "https://github.com/tulios/kafkajs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "amqplib"
  install_command: "npm install amqplib"
  module_formats: ["cjs"]
maintainer:
  name: squaremo
  type: unknown
---

# Amqplib

## Overview
AMQP client for RabbitMQ messaging in Node.js.

## When to use
- You are working on a npm project and need: AMQP client for RabbitMQ messaging in Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install amqplib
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
- Latest stable recorded at creation: 2.4.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists amqplib version 2.4.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/amqplib | 2026-12-12 |
| `ev-002` | Demand evidence: 4,786,468 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/amqplib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
