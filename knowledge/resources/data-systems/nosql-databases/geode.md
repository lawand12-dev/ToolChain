---
schema_version: "2.0.0"
id: tech:geode
record_revision: 2
kind: database_engine
name: "Apache Geode"
aliases: []
summary: "Apache distributed in-memory key-value database providing replicated regions, WAN replication, and low-latency data access across a cluster."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "caching", "open-source", "self-hosted", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://geode.apache.org"
external_ids:
  github_repo: apache/geode
links:
  official_site: "https://geode.apache.org/"
  documentation: "https://geode.apache.org/docs/guide/"
  repository: "https://github.com/apache/geode"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Geode is Apache-2.0 open source; commercial support and managed offerings are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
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
  latest_stable: 2.0.4
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Applications needing a distributed in-memory data grid with replicated or partitioned regions and WAN synchronization.", evidence_ids: ["ev-002"]}
    - {statement: "Low-latency caching and session or reference data that must be shared consistently across application servers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a durable document database of record, SQL analytics, or a cache without cluster membership operations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Geode regions give in-memory scale and replication, at the cost of JVM operations and memory-sizing discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both serve low-latency key-value data; Geode is a JVM partitioned in-memory grid while Redis is a networked cache and data-structure server.", evidence_ids: ["ev-002"]}
  - {target_id: tech:hazelcast, relation: alternative_to, status: conditional, conditions: "Both are distributed in-memory data grids; Geode centers on regions and WAN replication while Hazelcast centers on IMDG maps and streams.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ignite", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Geode and Ignite are both distributed in-memory data grids for JVM applications.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable Geode security, TLS, and member authentication; restrict locator and server ports and protect disk-store directories."
lock_in:
  level: medium
  notes: "Apache-2.0 grid, but region modelling, OQL habits, and WAN topology shape migration to another cache."
evidence:
  - {id: ev-001, claim: "Apache Geode GitHub repository publishes Geode under the Apache License 2.0.", source_url: https://github.com/apache/geode, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Apache Geode documentation covers regions, locators, WAN replication, OQL queries, and security.", source_url: https://geode.apache.org/docs/guide/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Apache archive directory for Geode 2.0.4 lists the apache-geode-2.0.4 source distribution."
    source_url: "https://archive.apache.org/dist/geode/2.0.4/"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.4"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Geode release support windows and commercial support terms were not verified in this record."
spec:
  data_model: "distributed_in_memory_key_value"
  query_languages: ["OQL", "Java API"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed"]
---

# Apache Geode

## Overview
Apache Geode is a distributed in-memory data grid where applications define regions that replicate or partition entries across JVM members. Locators coordinate membership and client routing, and WAN gateways replicate regions between clusters.

## When to use
- Applications needing a distributed in-memory data grid with replicated or partitioned regions and WAN synchronization.
- Low-latency caching and session or reference data that must be shared consistently across application servers.

## When to avoid
- You need a durable document database of record, SQL analytics, or a cache without cluster membership operations.

## Installation and setup
```bash
# Download Geode, unpack, and start a locator for a single-host cluster:
tar xzf apache-geode-*.tar.gz && cd apache-geode-*/ && bin/gfsh start locator --name=locator1
```

## Configuration and usage
```bash
create region --name=orders --type=PARTITION
put --region=orders --key=1 --value=19.99
get --region=orders --key=1
```

## Limitations and trade-offs
- Geode regions give in-memory scale and replication, at the cost of JVM operations and memory-sizing discipline.
- In-memory regions must be sized for heap pressure and redundancy; persistence is optional overflow design, not a full database of record.

## Security and trust
- Enable Geode security, TLS, and member authentication; restrict locator and server ports and protect disk-store directories.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Geode release support windows and commercial support terms were not verified in this record.
