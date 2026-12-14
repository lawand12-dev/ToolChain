---
schema_version: "2.0.0"
id: tech:datomic
record_revision: 1
kind: database_engine
name: "Datomic"
aliases: []
summary: "Immutable transactional database storing facts with Datalog queries, point-in-time history, and ACID commits across peers."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "acid", "distributed-systems", "self-hosted"]
maintainer:
  name: "Cognitect"
  type: company
  url: "https://www.datomic.com"
links:
  official_site: "https://www.datomic.com/"
  documentation: "https://docs.datomic.com/"
  repository: null
license:
  spdx: Apache-2.0
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "Datomic is proprietary software sold by subscription for On-Prem and Cloud; pricing terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Datomic Free Edition
      price_usd_month: 0
      summary: Free and redistributable.
    - name: Datomic Pro
      price_usd_month: null
      summary: Perpetual license, priced yearly and paid upfront based on production processes (transactors + peers); development and testing do not count. First 12 months of maintenance included; subsequent maintenance is approximately 50% of the license
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Clojure", "Datalog"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Domains needing immutable history, point-in-time queries, and auditable fact commits with Datalog expressive joins.", evidence_ids: ["ev-002"]}
    - {statement: "Clojure systems and event-sourced applications where every transaction must remain queryable as-of past times.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need standard SQL, a document API, or a fully open-source database you can embed without a commercial subscription.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Immutable facts and time-travel queries simplify audits, at the cost of the Datalog learning curve and proprietary licensing.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:xtdb, relation: alternative_to, status: conditional, conditions: "Both are immutable bitemporal databases queried declaratively; Datomic uses Datalog over facts while XTDB adds SQL and XTQL access.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both provide ACID persistence; Datomic is an immutable fact store queried with Datalog while PostgreSQL is a mutable relational SQL database.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect transactor and peer credentials, scope database access per application, and treat the transaction log as sensitive audit data."
lock_in:
  level: high
  notes: "Proprietary Datomic APIs, Datalog schemas, and peer libraries create high exit cost despite standard fact exports."
evidence:
  - {id: ev-001, claim: "Datomic official site describes Datomic as a database built on immutable facts with point-in-time querying.", source_url: https://www.datomic.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Datomic documentation covers peers, transactors, transactions, Datalog queries, and history APIs.", source_url: https://docs.datomic.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:datomic: license.spdx (source: https://building.nu.com/datomic-is-available-free-of-licensing-fees/).'
    source_url: https://building.nu.com/datomic-is-available-free-of-licensing-fees/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:datomic: pricing.tiers (source: https://blog.datomic.com/2012/07/editions-and-pricing.html).'
    source_url: https://blog.datomic.com/2012/07/editions-and-pricing.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Datomic subscription pricing, supported storage backends per edition, and peer language coverage were not verified in this record."
spec:
  data_model: "immutable_fact_store"
  query_languages: ["Datalog"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Datomic

## Overview
Datomic stores immutable facts asserted by transactions rather than mutating rows. Peers query the fact store with Datalog, and every database value retains full history so applications can query state as of any past transaction time.

## When to use
- Domains needing immutable history, point-in-time queries, and auditable fact commits with Datalog expressive joins.
- Clojure systems and event-sourced applications where every transaction must remain queryable as-of past times.

## When to avoid
- You need standard SQL, a document API, or a fully open-source database you can embed without a commercial subscription.

## Installation and setup
```bash
# Download Datomic On-Prem from https://www.datomic.com/get-datomic.html, then start the sample transactor:
unzip datomic-pro-*.zip && cd datomic-pro-*/ && bin/transactor config/samples/sqlite-sample.properties
```

## Configuration and usage
```clojure
(d/q '[:find ?name :where [_ :user/name ?name]] db)
;; db is an immutable database value at a point in time.
```

## Limitations and trade-offs
- Immutable facts and time-travel queries simplify audits, at the cost of the Datalog learning curve and proprietary licensing.
- Datalog declarative set logic suits complex joins but differs from SQL and ORM patterns most teams already know.

## Security and trust
- Protect transactor and peer credentials, scope database access per application, and treat the transaction log as sensitive audit data.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Datomic subscription pricing, supported storage backends per edition, and peer language coverage were not verified in this record.
