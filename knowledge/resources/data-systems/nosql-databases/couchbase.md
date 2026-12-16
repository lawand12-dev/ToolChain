---
schema_version: 2.0.0
id: tech:couchbase
record_revision: 3
kind: database_engine
name: Couchbase
summary: Distributed document and key-value database combining JSON documents, SQL++ querying, and in-memory caching with multi-document transactions.
primary_category: data-systems
subcategory: nosql-databases
tags:
  - nosql
  - distributed-systems
  - source-available
  - self-hosted
maintainer:
  name: Couchbase, Inc.
  type: company
  url: https://www.couchbase.com
external_ids:
  github_repo: couchbase/couchbase
links:
  official_site: https://www.couchbase.com/products/server
  documentation: https://docs.couchbase.com/
  repository: https://github.com/couchbase/couchbase
license:
  spdx: BUSL-1.1
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Couchbase Server offers community and enterprise editions under separate license terms; exact terms were not verified in this record.
  status: unknown
  evidence_ids:
    - ev-001
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Capella free tier; includes 1 node and 8GB, with forum support.
    - name: Basic
      price_usd_month: null
      summary: Capella, from $0.15 per node per hour (usage-based, not a fixed monthly price); 1-node minimum, with a 24-hour backup interval and 99.5% uptime SLA for multi-node clusters.
    - name: Developer Pro
      price_usd_month: null
      summary: Capella, from $0.19 per node per hour (usage-based, not a fixed monthly price); 1-node minimum, three nodes for multiple availability zones, and up to 1-hour backup interval.
    - name: Enterprise
      price_usd_month: null
      summary: Capella, from $0.49 per node per hour (usage-based, not a fixed monthly price); 3-node cluster minimum, multiple availability zones, and up to 1-hour backup interval.
    - name: Couchbase Enterprise
      price_usd_month: null
      summary: Server enterprise clusters; from $0.66 per node per hour via cloud marketplaces (usage-based, not a fixed monthly price).
    - name: Operational Insights Enterprise
      price_usd_month: null
      summary: Real-time operational analytics for JSON; from $0.67 per node per hour via cloud marketplaces (usage-based, not a fixed monthly price).
    - name: Couchbase Mobile
      price_usd_month: null
      summary: Mobile subscription; no fixed monthly price shown; includes Sync Gateway license and Couchbase Lite, with no data syncing fees.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - SQL++
  - Java
  - Go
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
  latest_stable: 8.0.4
  lts: null
  tracked_majors:
    - major: '8'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Document workloads need a flexible JSON model with SQL-like querying and caching in one system.
      evidence_ids:
        - ev-002
    - statement: You need a distributed database with replication across data centers.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You want a permissively licensed open-source database with no edition or licensing review required.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Community versus enterprise edition boundaries affect features such as cross-data-center replication and security; verify edition terms before production.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:mongodb
    relation: alternative_to
    status: conditional
    conditions: Both store JSON documents; Couchbase adds integrated caching and SQL++ over buckets and collections.
    evidence_ids:
      - ev-002
  - target_id: tech:redis
    relation: alternative_to
    status: conditional
    conditions: Both serve cached key-value access; Couchbase is a broader document database with SQL++ and persistence.
    evidence_ids:
      - ev-002
  - target_id: tech:cassandra
    relation: alternative_to
    status: conditional
    conditions: Couchbase stores JSON documents with integrated caching while Cassandra is a wide-column distributed database.
    evidence_ids:
      - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - network_socket
    - persistent_storage
  trust_notes: Enable encryption, authentication, and RBAC; Couchbase web console and query endpoints must not be exposed unauthenticated.
lock_in:
  level: medium
  notes: SQL++ and document modeling are portable in spirit, but buckets, collections, and indexes are Couchbase-specific.
evidence:
  - id: ev-001
    claim: Couchbase Server GitHub repository is a primary source for the distributed document database implementation.
    source_url: https://github.com/couchbase/couchbase
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Couchbase documentation covers buckets, collections, SQL++ queries, indexes, and replication.
    source_url: https://docs.couchbase.com/
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official couchbase/docker repository contains an enterprise/couchbase-server/8.0.4 directory for the Couchbase Server 8.0.4 image.
    source_url: https://github.com/couchbase/docker/tree/master/enterprise/couchbase-server/8.0.4
    source_tier: tier1_official_primary
    version_scope: 8.0.4
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:couchbase: pricing.tiers (source: https://www.couchbase.com/pricing/).'
    source_url: https://www.couchbase.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: The official Couchbase Server Docker Hub page describes Enterprise and Community editions and links to Couchbase licensing information.
    source_url: https://hub.docker.com/_/couchbase
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact latest stable version not verified in this record; versions.latest_stable is intentionally null.
  - Exact Couchbase community versus enterprise license terms were not verified in this record.
spec:
  data_model: document_key_value_and_cache
  query_languages:
    - SQL++ (N1QL)
    - Key-Value API
  acid_support: true
  deployment_modes:
    - self_hosted
    - managed
    - distributed
---

# Couchbase

## Overview
Couchbase is a distributed document and key-value database that stores JSON documents in buckets and collections. It combines an in-memory working set with SQL++ querying, secondary indexes, full-text search, and multi-document transactions in one cluster.

## When to use
- Document workloads need a flexible JSON model with SQL-like querying and caching in one system.
- You need a distributed database with replication across data centers.

## When to avoid
- You want a permissively licensed open-source database with no edition or licensing review required.

## Installation and setup
```bash
docker run -d --name couchbase -p 8091:8091 -p 8093:8093 -p 11210:11210 couchbase:latest
```

## Configuration and usage
```sql
SELECT name, email
FROM `default`.`users`
LIMIT 10;
```

## Limitations and trade-offs
- Community versus enterprise edition boundaries affect features such as cross-data-center replication and security; verify edition terms before production.
- Memory quota per node sizes the working set in RAM; undersized quotas spill to disk and slow queries.

## Security and trust
- Enable encryption, authentication, and RBAC; Couchbase web console and query endpoints must not be exposed unauthenticated.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Couchbase community versus enterprise license terms were not verified in this record.
