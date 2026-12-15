---
schema_version: "2.0.0"
id: tech:redpanda
record_revision: 2
kind: database_engine
name: "Redpanda"
summary: "Kafka-compatible event streaming platform with a distributed replicated log, tiered storage, and the rpk CLI for topics and clusters."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["messaging", "distributed-systems", "open-source", "self-hosted", "api-first"]
maintainer:
  name: "Redpanda Data"
  type: company
  url: "https://redpanda.com"
external_ids:
  github_repo: redpanda-data/redpanda
links:
  official_site: "https://redpanda.com"
  documentation: "https://docs.redpanda.com"
  repository: "https://github.com/redpanda-data/redpanda"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Redpanda core is Apache-2.0 open source; enterprise features and Redpanda Cloud are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Serverless
      price_usd_month: null
      summary: Pay as you go or annual commit; supports up to 100 MB/s max write throughput, 300 MB/s max read throughput, and 5,000 partitions.
    - name: Bring Your Own Cloud
      price_usd_month: null
      summary: Annual commitment; supports up to 2 GB/s max write throughput, 4 GB/s max read throughput, and 112,500 partitions.
    - name: Enterprise Edition
      price_usd_month: null
      summary: 30-day trial; run your own Redpanda platform with limitless data storage. Pricing details are not shown.
    - name: Community Edition
      price_usd_month: 0
      summary: Free for up to 50 CPU cores per corporate entity.
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "26.2.2"
  lts: null
  tracked_majors:
    - major: '21'
      status: eol
      released_at: '2021-04-21'
    - major: '22'
      status: eol
      released_at: '2022-05-06'
    - major: '23'
      status: eol
      released_at: '2023-03-01'
    - major: '24'
      status: eol
      released_at: '2024-05-01'
    - major: '25'
      status: eol
      released_at: '2025-04-07'
    - major: '26'
      status: current
      released_at: '2026-03-31'
fit:
  use_when:
    - {statement: "You want Kafka-compatible streaming without ZooKeeper-era operations or JVM tuning.", evidence_ids: ["ev-002"]}
    - {statement: "Your services need durable partitioned topics with consumer groups and standard Kafka clients.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the full Apache Kafka ecosystem edge - Connect and Kafka Streams JVM tooling - unchanged.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kafka compatibility is broad but not identical; validate client, protocol, and Connect features you depend on.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: alternative_to, status: conditional, conditions: "Redpanda implements Kafka-compatible APIs with different operational and licensing characteristics from Apache Kafka.", evidence_ids: ["ev-002"]}
  - target_id: "tech:apache-pulsar"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Redpanda and Pulsar both provide streaming topics and subscriptions; Redpanda implements Kafka APIs while Pulsar uses its own broker model."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Redpanda can be deployed and operated on Kubernetes clusters through its operator."
    status: "conditional"
    evidence_ids: ["ev-008"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Secure Kafka listeners with TLS and SASL authentication in production; default local listeners are for development only."
lock_in:
  level: medium
  notes: "Kafka-compatible APIs ease migration, but some features and tooling are Redpanda-specific."
evidence:
  - {id: ev-001, claim: "Redpanda GitHub repository is the primary source for the Kafka-compatible streaming platform; its core carries the Apache License 2.0.", source_url: "https://github.com/redpanda-data/redpanda", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Redpanda documentation describes topics, partition replication, tiered storage, and the rpk CLI.", source_url: "https://docs.redpanda.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official redpanda-data/redpanda release v26.2.2 confirms version 26.2.2 in this record.", source_url: "https://github.com/redpanda-data/redpanda/releases/tag/v26.2.2", source_tier: "tier1_official_primary", version_scope: "26.2.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official redpanda-data/redpanda releases page publishes the Redpanda release history used for tracked majors."
    source_url: "https://github.com/redpanda-data/redpanda/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:redpanda: pricing.tiers (source: https://www.redpanda.com/try-data-streaming).'
    source_url: https://www.redpanda.com/try-data-streaming
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official redpanda-data/redpanda releases page lists versioned Redpanda releases with publication dates."
    source_url: "https://github.com/redpanda-data/redpanda/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Apache Pulsar site describes Apache Pulsar as a distributed messaging and streaming platform."
    source_url: "https://pulsar.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Kubernetes site describes Kubernetes as a portable, extensible, open-source platform for managing containerized workloads and services."
    source_url: "https://kubernetes.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Redpanda enterprise feature licensing and Redpanda Cloud pricing were not verified in this record."
spec:
  data_model: "distributed_event_log"
  query_languages: ["Kafka API", "HTTP API"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Redpanda

## Overview
Redpanda is a Kafka-compatible event streaming platform that stores records in a distributed replicated log. Producers and consumers use familiar Kafka clients while operators manage clusters with the rpk CLI.

## When to use
- You want Kafka-compatible streaming without ZooKeeper-era operations or JVM tuning.
- Your services need durable partitioned topics with consumer groups and standard Kafka clients.

## When to avoid
- You need the full Apache Kafka ecosystem edge - Connect and Kafka Streams JVM tooling - unchanged.

## Installation and setup
```bash
docker run -p 9092:9092 -it docker.redpanda.com/redpandadata/redpanda:latest \
  redpanda start --overprovisioned --smp 1 \
  --kafka-addr internal://0.0.0.0:9092 \
  --advertise-kafka-addr external://127.0.0.1:9092
```

## Configuration and usage
```bash
rpk topic create orders
echo '{"id": 1}' | rpk topic produce orders
```

## Limitations and trade-offs
- Kafka compatibility is broad but not identical; validate client, protocol, and Connect features you depend on.
- Enterprise and cloud features are licensed separately from the Apache-2.0 core.

## Security and trust
- Secure Kafka listeners with TLS and SASL authentication in production; default local listeners are for development only.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Redpanda enterprise feature licensing and Redpanda Cloud pricing were not verified in this record.
