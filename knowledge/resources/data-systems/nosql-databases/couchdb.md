---
schema_version: "2.0.0"
id: tech:couchdb
record_revision: 2
kind: database_engine
name: "Apache CouchDB"
aliases: ["CouchDB"]
summary: "Document database storing JSON documents over HTTP with per-document atomicity, MapReduce views, and replication between instances."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "jsonb", "open-source", "self-hosted", "distributed-systems", "api-first"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://couchdb.apache.org"
external_ids:
  github_repo: apache/couchdb
links:
  official_site: "https://couchdb.apache.org/"
  documentation: "https://docs.couchdb.apache.org/"
  repository: "https://github.com/apache/couchdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache CouchDB is Apache-2.0 open source; managed CouchDB offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Erlang", "JavaScript", "JSON"]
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
  latest_stable: "3.5.4"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Applications model data as JSON documents edited independently and synced between servers or edge devices.", evidence_ids: ["ev-002"]}
    - {statement: "Offline-first or intermittently connected clients need document replication with conflict handling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your queries need multi-document joins and transactions, or ad hoc relational reporting over normalized tables.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Per-document atomicity and eventual replication simplify sync, but there are no multi-document transactions or server-side joins.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both store JSON documents; CouchDB exposes replication and MapReduce views over HTTP while MongoDB uses its own query language and drivers.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cosmosdb, relation: alternative_to, status: conditional, conditions: "Both are document stores with replication; CouchDB is self-hosted Apache-2.0 while Cosmos DB is a managed Azure service.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:couchbase", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are distributed document databases, with CouchDB using HTTP and MapReduce views and Couchbase using a bucket and N1QL query model.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Create admin users before exposing the HTTP API, enable TLS, and restrict replication credentials per database."
lock_in:
  level: low
  notes: "Apache-2.0 engine with a plain HTTP JSON API; MapReduce view definitions are portable JavaScript functions."
evidence:
  - {id: ev-001, claim: "Apache CouchDB GitHub repository publishes CouchDB under the Apache License 2.0.", source_url: "https://github.com/apache/couchdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official CouchDB documentation covers the HTTP API, documents, MapReduce views, and replication.", source_url: "https://docs.couchdb.apache.org/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.5.4 confirmed via Official Apache CouchDB homepage: 'DOWNLOAD 3.5.4 (2026-12-08)' with 3.5.4 source/packages. (accessed 2026-12-12).", "source_url": "https://couchdb.apache.org/", "source_tier": "tier1_official_primary", "version_scope": "3.5.4", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed CouchDB hosting offerings and support terms were not verified in this record."
spec:
  data_model: "document_json"
  query_languages: ["HTTP JSON API", "MapReduce views"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# Apache CouchDB

## Overview
Apache CouchDB is a document database accessed entirely over HTTP. Each record is a JSON document with atomic single-document updates, incremental MapReduce views provide queryable indexes, and built-in replication synchronizes databases between instances.

## When to use
- Applications model data as JSON documents edited independently and synced between servers or edge devices.
- Offline-first or intermittently connected clients need document replication with conflict handling.

## When to avoid
- Your queries need multi-document joins and transactions, or ad hoc relational reporting over normalized tables.

## Installation and setup
```bash
docker run -d --name couchdb -p 5984:5984 -e COUCHDB_USER=admin -e COUCHDB_PASSWORD=secret apache/couchdb:latest
```

## Configuration and usage
```sql
curl -X PUT http://admin:secret@localhost:5984/orders
curl -X POST http://admin:secret@localhost:5984/orders \
  -H 'Content-Type: application/json' \
  -d '{"customer_id": 42, "amount": 19.99}'
```

## Limitations and trade-offs
- Per-document atomicity and eventual replication simplify sync, but there are no multi-document transactions or server-side joins.
- Views must be designed ahead of query needs; CouchDB is not suited to arbitrary joins or global ad hoc aggregation.

## Security and trust
- Create admin users before exposing the HTTP API, enable TLS, and restrict replication credentials per database.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed CouchDB hosting offerings and support terms were not verified in this record.
