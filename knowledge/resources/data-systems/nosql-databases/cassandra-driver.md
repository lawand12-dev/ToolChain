---
schema_version: "2.0.0"
id: "tech:cassandra-driver"
record_revision: 2
kind: "library"
name: "Cassandra Driver (Node)"
aliases: []
summary: The Cassandra Node.js driver is a modern, feature-rich and highly tunable client library for Apache Cassandra using exclusively Cassandra's binary protocol and Cassandra Query Language.
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["open-source"]
external_ids: {npm_package: "cassandra-driver", github_repo: "apache/cassandra-nodejs-driver"}
links:
  official_site: null
  documentation: "https://github.com/apache/cassandra-nodejs-driver/blob/HEAD/README.md"
  repository: "https://github.com/apache/cassandra-nodejs-driver"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.10.0", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Apache Cassandra Node.js Driver."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cassandra
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Cassandra Node.js driver runs in Node.js applications that issue CQL queries to Apache Cassandra."
    status: "verified"
    evidence_ids: ["ev-004", "ev-007"]
  - target_id: "tech:scylladb"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide Cassandra-compatible data stores; this driver targets Apache Cassandra while ScyllaDB offers a compatible alternative server."
    status: "conditional"
    evidence_ids: ["ev-004", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official apache/cassandra-nodejs-driver LICENSE.txt at master is the Apache License, Version 2.0 text.", source_url: "https://raw.githubusercontent.com/apache/cassandra-nodejs-driver/master/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official apache/cassandra-nodejs-driver README describes a Node.js client library for Apache Cassandra, DSE, and Astra DB.", source_url: "https://raw.githubusercontent.com/apache/cassandra-nodejs-driver/master/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official apache/cassandra-nodejs-driver repository presents the Node.js driver for Apache Cassandra."
    source_url: "https://github.com/apache/cassandra-nodejs-driver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official apache/cassandra-nodejs-driver README titles the project the Node.js Driver for Apache Cassandra, a client library for Apache Cassandra."
    source_url: "https://raw.githubusercontent.com/apache/cassandra-nodejs-driver/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/apache/cassandra-nodejs-driver). npm registry cassandra-driver@4.10.0 (main/types/exports inspected) plus README for apache/cassandra-nodejs-driver describing “Apa…'
    source_url: https://github.com/apache/cassandra-nodejs-driver
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/apache/cassandra-nodejs-driver). README: ''A modern, feature-rich and highly tunable Node.js client library for Apache Cassandra, [DSE], [HCD], and [Astra DB] using exclu…'
    source_url: https://github.com/apache/cassandra-nodejs-driver
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Node.js site presents Node.js as a JavaScript runtime built on the V8 JavaScript engine."
    source_url: "https://nodejs.org/en"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ScyllaDB site presents ScyllaDB as a Cassandra-compatible NoSQL database."
    source_url: "https://scylladb.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: apache
  type: company
  url: https://github.com/apache
spec:
  package_ecosystem: npm
  package_name: cassandra-driver
  install_command: npm install cassandra-driver
  module_formats:
    - cjs
  runtime_requirements: Node.js with an Apache Cassandra cluster
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# Cassandra Driver (Node)

## Overview
Apache Cassandra Node.js Driver.

## When to use
- You are working on a npm project and need: Apache Cassandra Node.js Driver.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cassandra-driver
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
- Latest stable recorded at creation: 4.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cassandra-driver version 4.10.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/cassandra-driver | 2026-12-12 |
| `ev-002` | Demand evidence: 436,635 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cassandra-driver | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
