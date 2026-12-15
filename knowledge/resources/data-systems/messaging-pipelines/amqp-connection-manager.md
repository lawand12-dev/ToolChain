---
schema_version: "2.0.0"
id: "tech:amqp-connection-manager"
record_revision: 3
kind: "library"
name: "amqp-connection-manager"
aliases: []
summary: "Auto-reconnect and round robin support for amqplib."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "amqp-connection-manager", github_repo: "jwalton/node-amqp-connection-manager"}
links:
  official_site: null
  documentation: "https://github.com/jwalton/node-amqp-connection-manager/blob/HEAD/README.md"
  repository: "https://github.com/jwalton/node-amqp-connection-manager"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.1", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": "2025-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Auto-reconnect and round robin support for amqplib."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:amqplib
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:rabbitmq"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "amqp-connection-manager maintains resilient AMQP connections to RabbitMQ brokers."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "amqp-connection-manager runs in Node.js applications using amqplib."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jwalton/node-amqp-connection-manager package.json declares license MIT for amqp-connection-manager.", source_url: "https://raw.githubusercontent.com/jwalton/node-amqp-connection-manager/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jwalton/node-amqp-connection-manager release v5.0.1 confirms latest stable amqp-connection-manager version 5.0.1.", source_url: "https://github.com/jwalton/node-amqp-connection-manager/releases/tag/v5.0.1", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jwalton/node-amqp-connection-manager release v5.0.1 is a 5.x release of amqp-connection-manager used for tracked majors.", source_url: "https://github.com/jwalton/node-amqp-connection-manager/releases/tag/v5.0.1", source_tier: "tier1_official_primary", version_scope: "5.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official jwalton/node-amqp-connection-manager package.json declares the package name amqp-connection-manager.", source_url: "https://raw.githubusercontent.com/jwalton/node-amqp-connection-manager/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official jwalton/node-amqp-connection-manager repository hosts the amqp-connection-manager source code."
    source_url: "https://github.com/jwalton/node-amqp-connection-manager"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jwalton/node-amqp-connection-manager package.json declares a peer dependency on amqplib for amqp-connection-manager."
    source_url: "https://raw.githubusercontent.com/jwalton/node-amqp-connection-manager/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "amqp-connection-manager"
  install_command: "npm install amqp-connection-manager"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jwalton
  type: unknown
---

# amqp-connection-manager

## Overview
Auto-reconnect and round robin support for amqplib.

## When to use
- You are working on a npm project and need: Auto-reconnect and round robin support for amqplib.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install amqp-connection-manager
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
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists amqp-connection-manager version 5.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/amqp-connection-manager | 2026-12-12 |
| `ev-002` | Demand evidence: 1,355,447 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/amqp-connection-manager | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
