---
schema_version: "2.0.0"
id: "tech:cassandra-driver"
record_revision: 1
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.10.0", lts: null, tracked_majors: []}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cassandra-driver version 4.10.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cassandra-driver", "source_tier": "tier2_registry_advisory", "version_scope": "4.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 436,635 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cassandra-driver", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:cassandra-driver: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/apache/cassandra-nodejs-driver).'
    source_url: https://github.com/apache/cassandra-nodejs-driver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship integrates_with tech:cassandra for tech:cassandra-driver: README title: "Node.js Driver for Apache Cassandra" - client library for Apache Cassandra. (source:…'
    source_url: https://raw.githubusercontent.com/apache/cassandra-nodejs-driver/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
