---
schema_version: "2.0.0"
id: tech:spark
record_revision: 2
kind: developer_tool
name: "Apache Spark"
aliases: ["Spark"]
summary: "Unified analytics engine for batch SQL, DataFrames, streaming, and machine learning workloads over distributed datasets."
primary_category: data-systems
subcategory: stream-processing
tags: ["open-source", "analytics", "distributed-systems", "sql"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://spark.apache.org"
external_ids:
  github_repo: apache/spark
links:
  official_site: "https://spark.apache.org/"
  documentation: "https://spark.apache.org/docs/latest/"
  repository: "https://github.com/apache/spark"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Spark is Apache-2.0 open source; managed Spark offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Scala", "Java", "Python", "SQL", "R"]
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
  latest_stable: 4.3.0
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Batch SQL, ETL, and machine learning jobs must scale across a cluster with one API surface.", evidence_ids: ["ev-002"]}
    - {statement: "Structured Streaming jobs process Kafka topics alongside batch tables in the same codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is continuous low-latency event-time streaming that belongs on a dedicated streaming engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Spark's breadth covers batch and streaming, but shuffle tuning, memory management, and executor sizing are real operations work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:flink, relation: alternative_to, status: conditional, conditions: "Both process distributed streams; Spark unifies batch and micro-batch streaming while Flink centers on continuous event-time streaming.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Spark Structured Streaming commonly consumes and produces partitioned Kafka topics as sources and sinks.", evidence_ids: ["ev-002"]}
  - {target_id: tech:delta-lake, relation: works_with, status: conditional, conditions: "Spark can read and write Delta Lake tables through its Delta Lake connector.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Submit applications only from trusted pipelines, enable Spark authentication and TLS, and scope cluster storage credentials per job."
lock_in:
  level: low
  notes: "Apache-2.0 engine with standard SQL and DataFrame APIs; job code and shuffles remain portable Spark artifacts to version."
evidence:
  - {id: ev-001, claim: "Apache Spark GitHub repository publishes Spark under the Apache License 2.0.", source_url: "https://github.com/apache/spark", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Spark documentation covers SQL, DataFrames, Structured Streaming, and cluster deployment.", source_url: "https://spark.apache.org/docs/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official apache/spark release v4.3.0 publishes Apache Spark 4.3.0."
    source_url: "https://github.com/apache/spark/releases/tag/v4.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Spark connector versions and managed service offerings were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["tarball download", "Docker", "Kubernetes"]
  primary_workflows: ["Run batch SQL and DataFrame jobs", "Process streams with Structured Streaming", "Submit applications to cluster managers"]
---

# Apache Spark

## Overview
Apache Spark is a unified analytics engine that runs SQL queries, DataFrame transformations, streaming pipelines, and ML workloads over distributed datasets. Applications compile to tasks executed by a cluster manager, with caching and shuffle stages optimized in memory and on disk.

## When to use
- Batch SQL, ETL, and machine learning jobs must scale across a cluster with one API surface.
- Structured Streaming jobs process Kafka topics alongside batch tables in the same codebase.

## When to avoid
- Your workload is continuous low-latency event-time streaming that belongs on a dedicated streaming engine.

## Installation and setup
```bash
docker run -d --name spark-master -p 8080:8080 -p 7077:7077 apache/spark:latest /opt/spark/bin/spark-class org.apache.spark.deploy.master.Master
```

## Configuration and usage
```python
from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("orders").getOrCreate()
orders = spark.read.format("kafka").option("subscribe", "orders").load()
orders.createOrReplaceTempView("orders")
spark.sql("SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id").show()
```

## Limitations and trade-offs
- Spark's breadth covers batch and streaming, but shuffle tuning, memory management, and executor sizing are real operations work.
- Micro-batch streaming latency and shuffle costs suit Spark less well than Flink-style continuous processing for sub-second streams.

## Security and trust
- Submit applications only from trusted pipelines, enable Spark authentication and TLS, and scope cluster storage credentials per job.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Spark connector versions and managed service offerings were not verified in this record.
