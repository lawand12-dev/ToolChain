---
schema_version: "2.0.0"
id: tech:accumulo
record_revision: 2
kind: database_engine
name: "Apache Accumulo"
aliases: []
summary: "Apache distributed key-value database storing sorted cell-level data with per-cell security labels on top of Hadoop infrastructure."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "open-source", "self-hosted", "java", "security"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://accumulo.apache.org"
external_ids:
  github_repo: apache/accumulo
links:
  official_site: "https://accumulo.apache.org/"
  documentation: "https://accumulo.apache.org/docs/current/"
  repository: "https://github.com/apache/accumulo"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Accumulo is Apache-2.0 open source; Hadoop infrastructure and operations are provided separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Java"]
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
  latest_stable: "3.0.0"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Large sorted key-value datasets needing cell-level security labels and server-side iterators over Hadoop storage.", evidence_ids: ["ev-002"]}
    - {statement: "Government and intelligence-style workloads where fine-grained authorization at the cell level is a core requirement.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a document API, SQL analytics, or a database without Hadoop and ZooKeeper operations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cell-level security is Accumulo-unique, at the cost of Hadoop operations, Java-centric APIs, and specialized skills.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:cassandra, relation: alternative_to, status: conditional, conditions: "Both are distributed wide-column stores; Accumulo adds cell-level security labels on Hadoop while Cassandra uses peer replication without that model.", evidence_ids: ["ev-002"]}
  - {target_id: tech:zookeeper, relation: works_with, status: conditional, conditions: "Apache Accumulo uses ZooKeeper for coordination of tablet servers and metadata in a cluster.", evidence_ids: ["ev-002"]}
  - target_id: "tech:hbase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are distributed wide-column stores on Hadoop; Accumulo adds cell-level security labels that HBase does not provide."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Accumulo security labels only help with disciplined authorizations; protect ZooKeeper, HDFS, and Accumulo credentials together."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but Accumulo iterators, label semantics, and Hadoop coupling shape migration effort."
evidence:
  - {id: ev-001, claim: "Apache Accumulo GitHub repository publishes Accumulo under the Apache License 2.0.", source_url: https://github.com/apache/accumulo, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Apache Accumulo documentation covers installation, security labels, iterators, and administration.", source_url: https://accumulo.apache.org/docs/current/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.0.0 confirmed via Official Apache Accumulo downloads page: 'Accumulo 3.0.0 (Latest non-LTM)'; 4.0.0-alpha-1 is listed as Alpha and excluded. The 2.1.6 line is labelled 'Latest LTM'. (accessed 2026-12-12).", "source_url": "https://accumulo.apache.org/downloads/", "source_tier": "tier1_official_primary", "version_scope": "3.0.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Accumulo release support windows and Hadoop and ZooKeeper version compatibility were not verified in this record."
spec:
  data_model: "wide_column_key_value"
  query_languages: ["Java API", "Accumulo Shell"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
---

# Apache Accumulo

## Overview
Apache Accumulo is a sorted, distributed key-value store built on Hadoop with HDFS storage and ZooKeeper coordination. Its distinguishing feature is security labels attached to every cell, enforced during scans, alongside server-side iterators for custom processing.

## When to use
- Large sorted key-value datasets needing cell-level security labels and server-side iterators over Hadoop storage.
- Government and intelligence-style workloads where fine-grained authorization at the cell level is a core requirement.

## When to avoid
- You need a document API, SQL analytics, or a database without Hadoop and ZooKeeper operations.

## Installation and setup
```bash
# Download Accumulo from Apache, unpack, configure with ACCUMULO_HOME, then initialize a standalone instance:
tar xzf accumulo-*.tar.gz && cd accumulo-*/ && bin/accumulo init --instance-name test
```

## Configuration and usage
```text
table orders
create orders
put -t orders orders row-1 cf amount 19.99
scan -t orders orders
```

## Limitations and trade-offs
- Cell-level security is Accumulo-unique, at the cost of Hadoop operations, Java-centric APIs, and specialized skills.
- Accumulo demands Hadoop expertise; ingest design and iterator code are Java work, not simple application writes.

## Security and trust
- Accumulo security labels only help with disciplined authorizations; protect ZooKeeper, HDFS, and Accumulo credentials together.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Accumulo release support windows and Hadoop and ZooKeeper version compatibility were not verified in this record.
