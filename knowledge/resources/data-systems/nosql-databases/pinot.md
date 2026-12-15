---
schema_version: "2.0.0"
id: tech:pinot
record_revision: 2
kind: database_engine
name: "Apache Pinot"
aliases: ["Pinot"]
summary: "Real-time distributed OLAP datastore ingesting streaming and batch data for low-latency, high-throughput analytical queries over large datasets."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "analytics", "open-source", "self-hosted", "distributed-systems", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://pinot.apache.org"
external_ids:
  github_repo: apache/pinot
links:
  official_site: "https://pinot.apache.org/"
  documentation: "https://docs.pinot.apache.org/"
  repository: "https://github.com/apache/pinot"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Pinot is Apache-2.0 open source; storage and compute for hosted deployments are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Java", "SQL"]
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
  latest_stable: "1.6.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2026-10-23"}]
fit:
  use_when:
    - {statement: "User-facing analytics must query fresh streaming data at low latency and high throughput without a separate serving layer.", evidence_ids: ["ev-002"]}
    - {statement: "Streaming and batch sources must be ingested into one distributed columnar OLAP datastore for SQL querying.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is transactional OLTP, or you need a fully managed warehouse with no cluster operations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pinot optimises immutable segment scans and realtime ingestion, not row-level ACID updates or point transactional writes.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Pinot can ingest streaming data from Kafka topics into realtime tables; batch sources are also supported.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both serve low-latency OLAP SQL; Pinot emphasises realtime segment ingestion while ClickHouse uses MergeTree parts.", evidence_ids: ["ev-002"]}
  - {target_id: tech:doris, relation: alternative_to, status: conditional, conditions: "Both run distributed analytical SQL; Pinot is built around realtime segments while Doris uses an MPP MySQL-protocol engine.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable Pinot authentication and TLS for client connections and scope ingestion and query privileges to the tables each pipeline owns."
lock_in:
  level: low
  notes: "Apache-2.0 engine speaking SQL; segment, table, and ingestion configuration still shape migration effort."
evidence:
  - {id: ev-001, claim: "Apache Pinot GitHub repository publishes Pinot under the Apache License 2.0.", source_url: "https://github.com/apache/pinot", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Pinot documentation describes a real-time distributed OLAP datastore ingesting streaming and batch data for low-latency analytics.", source_url: "https://docs.pinot.apache.org/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.6.0 confirmed via Apache CDN pinot listing: sole current distribution directory apache-pinot-1.6.0 dated 2026-10-28 (GitHub release-1.6.0 agrees). (accessed 2026-12-12).", "source_url": "https://dlcdn.apache.org/pinot/apache-pinot-1.6.0/", "source_tier": "tier1_official_primary", "version_scope": "1.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 1.6.0 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12).", "source_url": "https://github.com/apache/pinot/releases/tag/release-1.6.0", "source_tier": "tier1_official_primary", "version_scope": "1.6.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed Pinot offerings, cloud pricing, and Kafka connector version compatibility were not verified in this record."
spec:
  data_model: "columnar_real_time_olap"
  query_languages: ["SQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Apache Pinot

## Overview
Apache Pinot is a real-time distributed OLAP datastore purpose-built for low-latency, high-throughput analytics. It ingests data from streaming sources such as Kafka and from batch sources, stores it as columnar segments on brokers, servers, and controllers, and serves SQL queries over fresh and historical data together.

## When to use
- User-facing analytics must query fresh streaming data at low latency and high throughput without a separate serving layer.
- Streaming and batch sources must be ingested into one distributed columnar OLAP datastore for SQL querying.

## When to avoid
- Your workload is transactional OLTP, or you need a fully managed warehouse with no cluster operations.

## Installation and setup
```bash
docker run -d --name pinot -p 9000:9000 apachepinot/pinot:latest StartStandalone
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id BIGINT,
  customer_id BIGINT,
  amount DOUBLE,
  event_time TIMESTAMP
)
WITH (
  'tableType' = 'REALTIME',
  'streamType' = 'kafka',
  'dataSource' = 'orders-events'
);
SELECT customer_id, SUM(amount) AS total FROM orders WHERE event_time >= NOW() - INTERVAL '1' HOUR GROUP BY customer_id;
```

## Limitations and trade-offs
- Pinot optimises immutable segment scans and realtime ingestion, not row-level ACID updates or point transactional writes.
- Segment sizing, column indexing, and ingestion parallelism must track data volume; many small tables or segments hurt query planning.

## Security and trust
- Enable Pinot authentication and TLS for client connections and scope ingestion and query privileges to the tables each pipeline owns.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: "1.6.0"`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed Pinot offerings, cloud pricing, and Kafka connector version compatibility were not verified in this record.
