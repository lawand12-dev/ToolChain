---
schema_version: "2.0.0"
id: tech:hbase
record_revision: 2
kind: database_engine
name: "Apache HBase"
aliases: []
summary: "Apache distributed wide-column database built on HDFS providing strong consistency per row and linear scaling for sparse big-data tables."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "open-source", "self-hosted", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://hbase.apache.org"
external_ids:
  github_repo: apache/hbase
links:
  official_site: "https://hbase.apache.org/"
  documentation: "https://hbase.apache.org/book.html"
  repository: "https://github.com/apache/hbase"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache HBase is Apache-2.0 open source; Hadoop infrastructure and managed offerings are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["Java"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 2.6.7
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Huge sparse wide-column tables needing strong per-row consistency and scans over HDFS-backed clusters.", evidence_ids: ["ev-002"]}
    - {statement: "Existing Hadoop estates storing write-heavy time-series, events, or key-based records at scale.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need ad-hoc SQL joins, flexible documents, or a small deployment without Hadoop operations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HBase scales writes linearly, at the cost of Hadoop operations, schema design for row keys, and limited secondary querying.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:cassandra, relation: alternative_to, status: conditional, conditions: "Both are distributed wide-column databases; HBase builds on HDFS with strong per-row consistency while Cassandra uses peer-to-peer replication.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dynamodb, relation: alternative_to, status: conditional, conditions: "Both scale key-based data; HBase is self-hosted on Hadoop while DynamoDB is an AWS managed key-document service.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mongodb", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "HBase and MongoDB are both distributed NoSQL databases; HBase builds on HDFS while MongoDB stores JSON-like documents.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable HBase authentication and authorizations where required, protect the HDFS layer, and restrict RegionServer ports to the cluster."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but row-key design, column families, and Hadoop coupling shape migration effort."
evidence:
  - {id: ev-001, claim: "Apache HBase GitHub repository publishes HBase under the Apache License 2.0.", source_url: https://github.com/apache/hbase, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Apache HBase documentation covers architecture, schema design, shell commands, and administration.", source_url: https://hbase.apache.org/book.html, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Apache archive directory for HBase 2.6.7 lists the hbase-2.6.7 binary distribution."
    source_url: "https://archive.apache.org/dist/hbase/2.6.7/"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.7"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact HBase release support windows and Hadoop distribution compatibility were not verified in this record."
spec:
  data_model: "wide_column"
  query_languages: ["Java API", "HBase Shell"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
---

# Apache HBase

## Overview
Apache HBase is a distributed, column-oriented store built on HDFS for random access to very large sparse tables. It provides strong consistency for row operations and scales by adding RegionServers, at the cost of Hadoop cluster operations.

## When to use
- Huge sparse wide-column tables needing strong per-row consistency and scans over HDFS-backed clusters.
- Existing Hadoop estates storing write-heavy time-series, events, or key-based records at scale.

## When to avoid
- You need ad-hoc SQL joins, flexible documents, or a small deployment without Hadoop operations.

## Installation and setup
```bash
# Download a release tarball from Apache HBase, unpack, and start in standalone mode for evaluation:
tar xzf hbase-*.tar.gz && cd hbase-*/ && bin/start-standalone.sh
```

## Configuration and usage
```text
create 'orders', 'cf'
put 'orders', 'row-1', 'cf:amount', '19.99'
scan 'orders'
```

## Limitations and trade-offs
- HBase scales writes linearly, at the cost of Hadoop operations, schema design for row keys, and limited secondary querying.
- Row-key design is critical: poorly chosen keys create hotspotting, and scan performance depends on filters and coprocessors rather than SQL.

## Security and trust
- Enable HBase authentication and authorizations where required, protect the HDFS layer, and restrict RegionServer ports to the cluster.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact HBase release support windows and Hadoop distribution compatibility were not verified in this record.
