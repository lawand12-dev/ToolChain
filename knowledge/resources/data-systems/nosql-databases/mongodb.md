---
schema_version: 2.0.0
id: tech:mongodb
record_revision: 3
kind: database_engine
name: MongoDB
aliases:
- mongo
- mongod
- mongosh
summary: Document-oriented NoSQL database storing JSON-like BSON documents with flexible schemas, horizontal sharding, and replica-set high availability, licensed source-available under SSPL-1.0.
primary_category: data-systems
subcategory: nosql-databases
tags:
- nosql
- distributed-systems
- sspl
- self-hosted
maintainer:
  name: MongoDB, Inc.
  type: company
  url: https://www.mongodb.com
external_ids:
  purl: pkg:docker/library/mongo
  github_repo: mongodb/mongo
links:
  official_site: https://www.mongodb.com
  documentation: https://www.mongodb.com/docs/manual/
  repository: https://github.com/mongodb/mongo
  changelog: https://www.mongodb.com/docs/manual/release-notes/
  security_advisories: https://github.com/mongodb/mongo/security/advisories
license:
  spdx: SSPL-1.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: free
  summary: Source-available under the Server Side Public License 1.0 (SSPL-1.0) for the Community Server; MongoDB Atlas managed clusters and Enterprise Advanced are commercial.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- JavaScript
- Python
- C++
- Go
- Java
software_status:
  state: active
  replaced_by: null
  note: MongoDB 9.0 series is the current stable release line with 9.0.9 tarballs published (verified on mongodb.com 2026-12-11); the GitHub repo publishes no GitHub Releases, and its LICENSE-Community.txt is SSPL-1.0 (GitHub license endpoint...
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 9.0.9
  lts: null
  tracked_majors:
  - major: '9'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
  - major: '8'
    status: supported
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: Your data is naturally document-shaped (catalogs, content, user profiles, event payloads) and you value flexible schemas plus built-in replica sets and sharding.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your workload needs strict relational integrity, multi-table joins, and ACID transactions as the default model (use PostgreSQL).
    evidence_ids:
    - ev-002
  - statement: Your compliance or redistribution model requires an OSI-approved license for the database server itself; SSPL-1.0 is source-available, not open source.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Fast document iteration and horizontal scaling, traded against SSPL licensing constraints and weaker cross-document consistency defaults than relational engines.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:postgresql
  relation: alternative_to
  source_version_range: null
  target_version_range: '>=19.0'
  conditions: Relational alternative when normalized tables, joins, and strict ACID are preferable to document modeling.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:prisma
  relation: works_with
  source_version_range: '>=9.0'
  target_version_range: '>=5.0'
  conditions: Prisma Client supports MongoDB as a first-class datasource for typed document access.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=9.0'
  target_version_range: null
  conditions: Official Docker image (mongo:9.0.9) bundles mongod and mongosh for local development.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 4.8
  permissions_required:
  - network_listener
  - filesystem_read_write
  - outbound_network
  trust_notes: SSPL-1.0 requires releasing modifications and service-mesh/management software if you offer MongoDB functionality as a service; enable authentication/authorization and TLS, and never expose mongod unauthenticated — Community edition lacks some enterprise auditing controls.
evidence:
- id: ev-001
  claim: MongoDB's release-notes page lists the 9.0 series as the current stable release (9.0.9 tarballs on mongodb.com download) and LICENSE-Community.txt is the Server Side Public License v1.0.
  source_url: https://www.mongodb.com/docs/manual/release-notes/
  source_tier: tier1_official_primary
  version_scope: 9.0.x
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official MongoDB manual documents BSON documents, replica sets, sharding, aggregation pipeline, transactions, and deployment models.
  source_url: https://www.mongodb.com/docs/manual/
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official MongoDB manual administration section documents deployment operations and management tasks for MongoDB servers."
  source_url: "https://www.mongodb.com/docs/manual/administration/"
  source_tier: "tier1_official_primary"
  version_scope: "9.x"
  observed_at: "2026-12-15"
unknowns:
- Exact SSPL obligations for a specific hosted/embedded offering require legal review against the LICENSE-Community.txt text.
spec:
  data_model: document
  query_languages:
  - MongoDB Query Language (MQL)
  - Aggregation Pipeline
  acid_support: true
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - B-tree indexes
  - compound/multikey indexes
  - text indexes
  - TTL and geospatial indexes
  - wildcard indexes
  replication_modes:
  - replica sets (single-primary Raft-style consensus/election)
  wire_protocol: MongoDB wire protocol (OP_MSG) over TCP, default port 27017
  extension_ecosystem: Atlas managed services, change streams, Atlas Search (Lucene), drivers for all major languages
  backup_pitr: true
---

# MongoDB

## Overview
MongoDB is a document database storing JSON-like BSON documents with flexible, per-collection schemas. It combines single-document atomicity with multi-document transactions, replica sets for high availability, and native sharding for horizontal scale. The Community Server is source-available under the Server Side Public License 1.0 (SSPL-1.0) — not an OSI-approved open-source license — while Atlas provides the managed cloud offering.

## When to use
- Document-shaped data: product catalogs, content/CMS payloads, user profiles, IoT/event payloads with evolving fields.
- Workloads needing replica-set HA and shard-key horizontal scaling without hand-rolled partitioning.
- Rapid schema evolution where migrations would otherwise dominate development.

## When to avoid
- Highly relational domains with many joins and strict referential integrity (use PostgreSQL instead).
- Distribution models requiring an OSI-approved database license; SSPL-1.0 imposes service-source obligations.

## Installation and setup
```bash
# Local development with the official pinned image (tag verified on Docker Hub):
docker run -d --name mongo -p 27017:27017 \
  -v mongodb_data:/data/db \
  mongo:9.0.9 mongod --auth

# Or install the official 9.0.9 tarball on Linux:
# https://www.mongodb.com/try/download/community  -> mongodb-linux-x86_64-<distro>-9.0.9.tgz
mongosh --version
```

## Configuration and usage
Harden a replica-set member in `mongod.conf` and model documents in `mongosh`:

```yaml
storage:
  dbPath: /var/lib/mongodb
net:
  port: 27017
  bindIp: 127.0.0.1
security:
  transitionToAuth: true
replication:
  replSetName: rs0
operationProfiling:
  mode: slowOp
  slowOpThresholdMs: 100
```

```javascript
db.products.insertOne({ sku: "KB-01", attrs: { layout: "75%", hotswap: true }, tags: ["mechanical"] })
db.products.createIndex({ sku: 1 }, { unique: true })
db.products.find({ "attrs.layout": "75%" }, { sku: 1 }).limit(20)
```

## Limitations and trade-offs
- Schema flexibility shifts validation burden to the app; use JSON Schema validators (`$jsonSchema`) for invariants.
- Cross-shard transactions and joins remain constrained; denormalize deliberately.
- SSPL-1.0: offering MongoDB functionality as a service triggers source-release duties for the surrounding service software — get legal review.

## Security and trust
- Always enable authentication (`--auth`), TLS, and least-privilege roles; the default bind is localhost for a reason.
- Audit Community vs Enterprise feature gaps (auditing, Kerberos/LDAP) before regulated deployments.
- Back up with `mongodump`/Atlas snapshots and test restores; replica sets are not backups.

## Version notes
- `9.0.9` (9.0 series) is the current stable line per mongodb.com release notes (observed 2026-12-11); 8.3/8.0 remain previous stable lines.
- GitHub `mongodb/mongo` publishes source, not GitHub Releases; pin versions from official tarballs/Docker tags.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Current `9.0` stable series (9.0.9) and SSPL-1.0 `LICENSE-Community.txt` | mongodb.com release notes + GitHub LICENSE-Community.txt | 2026-12-11 |
| `ev-002` | Documents, replica sets, sharding, aggregation | mongodb.com/docs/manual | 2026-12-11 |

**Unknowns:** SSPL obligations for a particular hosted offering require legal review of LICENSE-Community.txt.
