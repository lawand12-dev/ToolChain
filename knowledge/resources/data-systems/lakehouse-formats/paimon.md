---
schema_version: "2.0.0"
id: tech:paimon
record_revision: 2
kind: engineering_resource
name: "Apache Paimon"
aliases: ["Paimon"]
summary: "Apache table format and streaming lakehouse engine supporting primary-key upserts, changelog production, and incremental reads on object storage."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "open-source", "analytics", "sql", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://paimon.apache.org"
external_ids:
  github_repo: apache/paimon
links:
  official_site: "https://paimon.apache.org/"
  documentation: "https://paimon.apache.org/docs/master/"
  repository: "https://github.com/apache/paimon"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Paimon is Apache-2.0 open source; storage and compute platforms hosting Paimon tables are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Scala", "Python"]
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
  latest_stable: "2.1.1"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-11-25"}]
fit:
  use_when:
    - {statement: "Streaming pipelines needing upsert and delete semantics with changelog streams over lakehouse tables on object storage.", evidence_ids: ["ev-002"]}
    - {statement: "Flink and Spark lakehouses where primary-key tables must merge records incrementally instead of rewriting partitions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your engines only support Iceberg or Delta metadata, or you want a managed warehouse instead of an open format and engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Paimon is both an Apache project with writers and a table format, so engine and writer compatibility must be checked per deployment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:flink, relation: works_with, status: conditional, conditions: "Apache Flink is a primary engine for Paimon streaming writes and changelog consumption through the Paimon Flink connector.", evidence_ids: ["ev-002"]}
  - {target_id: tech:iceberg, relation: alternative_to, status: conditional, conditions: "Both are open lakehouse table formats; Paimon centers streaming upserts and LSM primary-key tables while Iceberg centers general table metadata.", evidence_ids: ["ev-002"]}
  - {target_id: tech:hudi, relation: alternative_to, status: conditional, conditions: "Both are Apache lakehouse formats for upserts and incremental capture; Paimon uses LSM-tree primary-key tables while Hudi uses its own timeline and table types.", evidence_ids: ["ev-002"]}
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Object-store and catalog credentials control Paimon table files and commit metadata; scope them per table prefix and enable versioning."
lock_in:
  level: medium
  notes: "Open format, but Paimon writers, compaction, and changelog semantics are project-specific beyond the on-disk layout."
evidence:
  - {id: ev-001, claim: "Apache Paimon GitHub repository publishes Paimon under the Apache License 2.0.", source_url: https://github.com/apache/paimon, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Paimon documentation describes primary-key tables, append tables, changelog production, and compaction.", source_url: https://paimon.apache.org/docs/master/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.1.1 confirmed via GitHub releases/latest redirects to tag release-2.1.1 in official apache/paimon repo. (accessed 2026-12-12).", "source_url": "https://github.com/apache/paimon/releases/tag/release-2.1.1", "source_tier": "tier1_official_primary", "version_scope": "2.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 2.1.1 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12).", "source_url": "https://github.com/apache/paimon/releases/tag/release-2.1.1", "source_tier": "tier1_official_primary", "version_scope": "2.1.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Classification note: Paimon is an Apache project and table format, recorded here as an engineering_resource with subtype open_standard."
  - "Engine support per Paimon table type, bucket mode, and changelog feature was not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open table format specification and writer implementations"
  intended_audience: "Data engineers building lakehouse storage on object stores"
  standard_body: "Apache Software Foundation"
---

# Apache Paimon

## Overview
Apache Paimon is an Apache project and open table format for streaming lakehouse datasets on object storage. Primary-key tables merge upserts and deletes with LSM-tree storage, append tables support changelog production, and engines can incrementally read changes.

## When to use
- Streaming pipelines needing upsert and delete semantics with changelog streams over lakehouse tables on object storage.
- Flink and Spark lakehouses where primary-key tables must merge records incrementally instead of rewriting partitions.

## When to avoid
- Your engines only support Iceberg or Delta metadata, or you want a managed warehouse instead of an open format and engine.

## Installation and setup
```bash
pip install pypaimon
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id BIGINT,
  customer_id BIGINT,
  amount DECIMAL(18, 2),
  PRIMARY KEY (order_id) NOT ENFORCED
) WITH (
  'bucket' = '4',
  'changelog-producer' = 'input',
  'file.format' = 'avro'
);
```

## Limitations and trade-offs
- Paimon is both an Apache project with writers and a table format, so engine and writer compatibility must be checked per deployment.
- Primary-key, bucket, and changelog options are engine-coupled DDL; validate Flink or Spark syntax and compaction behaviour per deployment.

## Security and trust
- Object-store and catalog credentials control Paimon table files and commit metadata; scope them per table prefix and enable versioning.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: "2.1.1"`); pin versions from official release notes.
- Classification is recorded in unknowns: a project plus table format classified here as open_standard.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Classification note: Paimon is an Apache project and table format, recorded here as an engineering_resource with subtype open_standard. Engine support per Paimon table type, bucket mode, and changelog feature was not verified in this record.
