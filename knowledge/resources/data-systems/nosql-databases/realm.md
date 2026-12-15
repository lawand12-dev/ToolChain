---
schema_version: "2.0.0"
id: tech:realm
record_revision: 2
kind: database_engine
name: "Realm"
aliases: ["Realm Database"]
summary: "Embedded local object database for mobile and desktop applications providing offline-first storage, object transactions, and optional sync."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "embedded", "mobile", "local-first", "open-source"]
maintainer:
  name: "MongoDB"
  type: company
  url: "https://www.mongodb.com"
external_ids:
  github_repo: realm/realm-core
links:
  official_site: "https://realm.io/"
  documentation: "https://www.mongodb.com/docs/realm/"
  repository: "https://github.com/realm/realm-core"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Realm local SDKs are open source; MongoDB Atlas Device Sync and related hosted services are billed separately and were not verified here."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/hour; free forever. 512MB storage, shared RAM, and shared vCPU.
    - name: Flex
      price_usd_month: null
      summary: $0.011/hour, usage-based, up to $30/month. 5GB storage, shared RAM, shared vCPU.
    - name: Dedicated
      price_usd_month: null
      summary: $0.08/hour; starts at $56.94/month. 10GB–4TB storage, 2GB–768GB RAM, and 2–96 vCPUs.
    - name: Atlas Infinite
      price_usd_month: null
      summary: $0.09/hour. Up to 128TB storage per HA shard, 1M+ IOPS burst performance; available on M10+ dedicated clusters.
    - name: MongoDB Enterprise Advanced
      price_usd_month: null
      summary: Self-managed offering; pricing is not shown. Includes MongoDB Enterprise Server, Ops Manager and Cloud Manager, Kubernetes Operator, enterprise security features, and support.
platforms: ["ios", "android", "macos", "windows", "linux"]
languages: ["Swift", "Kotlin", "Java", "JavaScript", "C++"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "14.14.0"
  lts: null
  tracked_majors:
    - major: '13'
      status: unknown
      released_at: "2023-03-20"
    - major: '14'
      status: current
      released_at: "2024-02-23"
    - major: '20'
      status: unknown
      released_at: "2024-09-20"
fit:
  use_when:
    - {statement: "Mobile and desktop apps needing embedded, offline-first object storage with reactive change notifications on device.", evidence_ids: ["ev-002"]}
    - {statement: "Offline-first clients where local writes must persist immediately and reconcile with a backend when connectivity returns.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a server database for shared ad hoc SQL analytics across many tenants rather than per-device embedded storage.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Embedded object storage removes network latency for local data, at the cost of device database management and sync conflict design.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: works_with, status: conditional, conditions: "MongoDB stewards Realm and offers Atlas Device Sync for Realm-based local databases; sync behaviour depends on current MongoDB Realm product terms.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: alternative_to, status: conditional, conditions: "Both embed storage in applications; Realm provides an object database with change notifications and sync options while SQLite provides relational SQL files.", evidence_ids: ["ev-002"]}
  - target_id: "tech:swift"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Realm provides an official Swift SDK, so Swift applications can use Realm as their local object database where that SDK is used."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Realm databases store application data on user devices; encrypt sensitive Realm files where supported and never embed sync credentials in shipped apps."
lock_in:
  level: medium
  notes: "Open-source local engine, but Realm object schemas, migrations, and MongoDB sync services shape exit cost."
evidence:
  - {id: ev-001, claim: "Realm Core GitHub repository publishes the Realm Core database under the Apache License 2.0.", source_url: https://github.com/realm/realm-core, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Realm documentation, now under MongoDB, covers local Realm databases, object schemas, migrations, and Atlas Device Sync.", source_url: https://www.mongodb.com/docs/realm/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official realm/realm-core release v14.14.0 confirms Realm Core version 14.14.0 in this record.", source_url: "https://github.com/realm/realm-core/releases/tag/v14.14.0", source_tier: "tier1_official_primary", version_scope: "14.14.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official realm/realm-core releases page publishes the Realm Core release history used for tracked majors."
    source_url: "https://github.com/realm/realm-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:realm: pricing.tiers (source: https://www.mongodb.com/pricing).'
    source_url: https://www.mongodb.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official realm/realm-swift repository publishes the Realm database SDK for Swift and Objective-C applications."
    source_url: "https://github.com/realm/realm-swift"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "MongoDB stewardship terms for Realm: which SDKs and Atlas Device Sync features remain supported was not verified in this record."
  - "Per-SDK license terms, including Swift and other client SDKs, were not verified beyond Realm Core."
spec:
  data_model: "embedded_object_store"
  query_languages: ["Realm predicate queries", "Object API"]
  acid_support: true
  deployment_modes: ["embedded", "managed"]
---

# Realm

## Overview
Realm is an embedded object database for mobile and desktop clients, storing typed objects locally with ACID transactions and change notifications. MongoDB acquired Realm in 2019 and now stewards the products; local SDKs remain open source while hosted sync lives in MongoDB Atlas Device Sync, whose current support should be verified before adopting sync.

## When to use
- Mobile and desktop apps needing embedded, offline-first object storage with reactive change notifications on device.
- Offline-first clients where local writes must persist immediately and reconcile with a backend when connectivity returns.

## When to avoid
- You need a server database for shared ad hoc SQL analytics across many tenants rather than per-device embedded storage.

## Installation and setup
```bash
npm install realm
```

## Configuration and usage
```javascript
const Realm = require("realm");
const realm = new Realm({ schema: [{ name: "Task", properties: { _id: "objectId", name: "string", done: "bool" } }] });
realm.write(() => realm.create("Task", { _id: new Realm.BSON.ObjectId(), name: "Ship", done: false }));
```

## Limitations and trade-offs
- Embedded object storage removes network latency for local data, at the cost of device database management and sync conflict design.
- Device databases need schema migration planning and storage quotas; sync conflict resolution is application design work, not automatic merge.

## Security and trust
- Realm databases store application data on user devices; encrypt sensitive Realm files where supported and never embed sync credentials in shipped apps.
- Treat Realm files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. MongoDB stewardship terms for Realm: which SDKs and Atlas Device Sync features remain supported was not verified in this record. Per-SDK license terms, including Swift and other client SDKs, were not verified beyond Realm Core.
