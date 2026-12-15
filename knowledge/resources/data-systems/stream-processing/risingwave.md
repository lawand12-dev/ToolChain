---
schema_version: "2.0.0"
id: tech:risingwave
record_revision: 2
kind: database_engine
name: "RisingWave"
aliases: []
summary: "Distributed SQL database for stream processing that maintains materialized views incrementally and serves them at low latency over streaming sources."
primary_category: data-systems
subcategory: stream-processing
tags: ["sql", "analytics", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "RisingWave Labs"
  type: company
  url: "https://risingwave.com"
external_ids:
  github_repo: risingwavelabs/risingwave
links:
  official_site: "https://risingwave.com/"
  documentation: "https://docs.risingwave.com/"
  repository: "https://github.com/risingwavelabs/risingwave"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "RisingWave open-source engine is Apache-2.0; RisingWave Cloud hosted offerings are billed by the provider."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic
      price_usd_month: null
      summary: Pay-as-you-go at $0.227/RWU/hour; fully hosted (AWS, GCP, Azure), up to 64 cores, core features, standard support, and a 7-day free trial.
    - name: Pro
      price_usd_month: null
      summary: Pay-as-you-go or annual contract; fully hosted, BYOC, or BYOK8s; no core limits; premium features; premium 24x7 support available for purchase.
    - name: Self-managed
      price_usd_month: null
      summary: Annual contract; on-prem/K8s deployment with no core limits, premium features, and premium support & SLA plus quarterly success review.
platforms: ["linux", "macos", "cloud"]
languages: ["SQL", "Rust"]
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
  latest_stable: "3.1.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-02-25'
    - major: '1'
      status: unknown
      released_at: '2023-07-12'
    - major: '2'
      status: unknown
      released_at: '2024-09-26'
    - major: '3'
      status: current
      released_at: '2026-06-11'
fit:
  use_when:
    - {statement: "Streaming pipelines need SQL materialized views maintained incrementally and served with low query latency.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want an Apache-2.0 streaming SQL database that ingests Kafka, Pulsar, or CDC sources and stores its own results.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is batch analytics over a warehouse, or you need arbitrary DataStream-style user code per record.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Maintained views trade continuous incremental compute and internal storage for fresh low-latency reads.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "RisingWave commonly ingests Kafka topics as sources and writes results to Kafka sinks.", evidence_ids: ["ev-002"]}
  - {target_id: tech:apache-pulsar, relation: works_with, status: conditional, conditions: "RisingWave supports Pulsar topics as streaming sources and sinks for materialized views.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RisingWave speaks PostgreSQL-flavored SQL, so PostgreSQL clients and dialect tooling can connect to it."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable authentication and TLS on meta and compute nodes; source credentials must be scoped to least-privilege read access."
lock_in:
  level: low
  notes: "Apache-2.0 engine speaking PostgreSQL-flavored SQL; sources, sinks, and barrier tuning remain RisingWave-specific."
evidence:
  - {id: ev-001, claim: "RisingWave GitHub repository publishes the distributed streaming SQL database under the Apache License 2.0.", source_url: "https://github.com/risingwavelabs/risingwave", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official RisingWave documentation covers sources, sinks, materialized views, and streaming SQL deployment.", source_url: "https://docs.risingwave.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official risingwavelabs/risingwave release v3.1.2 confirms version 3.1.2 in this record.", source_url: "https://github.com/risingwavelabs/risingwave/releases/tag/v3.1.2", source_tier: "tier1_official_primary", version_scope: "3.1.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official risingwavelabs/risingwave releases page publishes the RisingWave release history used for tracked majors."
    source_url: "https://github.com/risingwavelabs/risingwave/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:risingwave: pricing.tiers (source: https://risingwave.com/pricing/).'
    source_url: https://risingwave.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official risingwavelabs/risingwave releases page lists versioned RisingWave releases with publication dates."
    source_url: "https://github.com/risingwavelabs/risingwave/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official RisingWave documentation describes RisingWave as a PostgreSQL-compatible system."
    source_url: "https://docs.risingwave.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "RisingWave Cloud pricing, region availability, and connector support matrix were not verified in this record."
spec:
  data_model: "streaming_sql_materialized_views"
  query_languages: ["SQL", "PostgreSQL dialect"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# RisingWave

## Overview
RisingWave is a distributed SQL database built for stream processing. It ingests data from sources such as Kafka, Pulsar, and CDC streams, maintains materialized views incrementally in its own storage, and serves query results through standard SQL.

## When to use
- Streaming pipelines need SQL materialized views maintained incrementally and served with low query latency.
- Teams want an Apache-2.0 streaming SQL database that ingests Kafka, Pulsar, or CDC sources and stores its own results.

## When to avoid
- Your workload is batch analytics over a warehouse, or you need arbitrary DataStream-style user code per record.

## Installation and setup
```bash
docker run -d --name risingwave -p 4566:4566 risingwavelabs/risingwave:latest
```

## Configuration and usage
```sql
CREATE SOURCE orders_src
  WITH (
    connector = 'kafka',
    topic = 'orders',
    properties.bootstrap.servers = 'kafka:9092'
  ) FORMAT PLAIN ENCODE JSON;

CREATE MATERIALIZED VIEW revenue AS
  SELECT customer_id, SUM(amount) AS total
  FROM orders_src
  GROUP BY customer_id;
```

## Limitations and trade-offs
- Maintained views trade continuous incremental compute and internal storage for fresh low-latency reads.
- Barrier-based consistency advances results in intervals; monitor MV freshness instead of assuming instant visibility.

## Security and trust
- Enable authentication and TLS on meta and compute nodes; source credentials must be scoped to least-privilege read access.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. RisingWave Cloud pricing, region availability, and connector support matrix were not verified in this record.
