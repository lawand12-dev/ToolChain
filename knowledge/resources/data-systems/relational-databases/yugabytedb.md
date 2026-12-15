---
schema_version: "2.0.0"
id: tech:yugabytedb
record_revision: 2
kind: database_engine
name: "YugabyteDB"
summary: "Distributed SQL database with PostgreSQL-compatible YSQL and strongly consistent transactions, designed to scale elastically across zones and regions."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "Yugabyte"
  type: company
  url: "https://www.yugabyte.com"
external_ids:
  github_repo: yugabyte/yugabyte-db
links:
  official_site: "https://www.yugabyte.com/yugabytedb/"
  documentation: "https://docs.yugabyte.com/"
  repository: "https://github.com/yugabyte/yugabyte-db"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "YugabyteDB core is Apache-2.0 open source; YugabyteDB Aeon and enterprise offerings are commercial (exact terms unverified)."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Starting at $125 per vCPU per month; storage and data transfer costs are additional. For startups and scale-ups needing scalability, availability, and zone-level resilience.
    - name: Professional
      price_usd_month: null
      summary: Starting at $167 per vCPU per month; storage and data transfer costs are additional. For global businesses needing multi-region capabilities, region-level resilience, scalability, and/or data residency compliance.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact for pricing. For enterprises needing advanced multi-region capabilities, higher performance and availability, or enterprise security features.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "C++"]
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
  latest_stable: "2026.1.3.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-02-22'
    - major: '1'
      status: eol
      released_at: '2018-05-04'
      snapshot_path: "knowledge/versions/tech-yugabytedb/1.md"
      migration_url: "https://api.github.com/repos/yugabyte/yugabyte-db/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2019-09-17'
    - major: '2024'
      status: unknown
      released_at: '2024-06-04'
    - major: '2025'
      status: unknown
      released_at: '2025-07-23'
    - major: '2026'
      status: current
      released_at: '2026-06-29'
fit:
  use_when:
    - {statement: "You need PostgreSQL-compatible SQL that scales horizontally across availability zones without manual sharding.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload needs strong consistency and resilience when nodes or zones fail.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload fits comfortably on one PostgreSQL primary and does not need distributed SQL scale-out.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Distributed consensus adds write latency and operational complexity versus a single-region primary database.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "YugabyteDB offers PostgreSQL-compatible SQL (YSQL) with distributed scale-out beyond a single primary.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cockroachdb, relation: alternative_to, status: conditional, conditions: "Both are distributed SQL databases; compare licensing, ecosystem, and operations before choosing.", evidence_ids: ["ev-002"]}
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "YugabyteDB can be deployed natively inside Kubernetes for multi-zone and multi-region clusters."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Secure clusters with TLS and authentication; never expose the YSQL listener publicly without credentials."
lock_in:
  level: medium
  notes: "YSQL eases PostgreSQL migration, but distributed topology, Raft groups, and YCQL usage differ from single-node PostgreSQL."
evidence:
  - {id: ev-001, claim: "YugabyteDB GitHub repository publishes the distributed SQL database under the Apache License 2.0.", source_url: "https://github.com/yugabyte/yugabyte-db", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Yugabyte describes YugabyteDB as a distributed SQL database with PostgreSQL-compatible YSQL and Apache-2.0 licensing.", source_url: "https://www.yugabyte.com/yugabytedb/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official yugabyte/yugabyte-db release v2026.1.3.2 confirms latest stable version 2026.1.3.2.", source_url: "https://github.com/yugabyte/yugabyte-db/releases/tag/v2026.1.3.2", source_tier: "tier1_official_primary", version_scope: "2026.1.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official yugabyte/yugabyte-db releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/yugabyte/yugabyte-db/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:yugabytedb: pricing.tiers (source: https://www.yugabyte.com/pricing/).'
    source_url: https://www.yugabyte.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official yugabyte/yugabyte-db releases page lists versioned releases."
    source_url: "https://github.com/yugabyte/yugabyte-db/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official YugabyteDB repository describes YugabyteDB as deployable in public clouds and natively inside Kubernetes."
    source_url: "https://github.com/yugabyte/yugabyte-db"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "YugabyteDB Aeon pricing and enterprise feature terms were not verified in this record."
spec:
  data_model: "relational_distributed_sql"
  query_languages: ["YSQL (PostgreSQL-compatible SQL)", "YCQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
  wire_protocol: "postgresql (compatible)"
---

# YugabyteDB

## Overview
YugabyteDB is a distributed SQL database that shards and replicates data across nodes and zones while exposing a PostgreSQL-compatible YSQL layer. It uses Raft replication and hybrid logical clocks to provide strongly consistent, serializable transactions at horizontal scale.

## When to use
- You need PostgreSQL-compatible SQL that scales horizontally across availability zones without manual sharding.
- Your workload needs strong consistency and resilience when nodes or zones fail.

## When to avoid
- Your workload fits comfortably on one PostgreSQL primary and does not need distributed SQL scale-out.

## Installation and setup
```bash
docker run -d --name yugabytedb -p 5433:5433 -p 9042:9042 -p 7000:7000 yugabytedb/yugabyte:latest bin/yugabyted start --daemon=false
```

## Configuration and usage
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL
);
```

## Limitations and trade-offs
- Distributed consensus adds write latency and operational complexity versus a single-region primary database.
- Two query APIs (YSQL and YCQL) target different access patterns; mixing them needs deliberate data modeling.

## Security and trust
- Secure clusters with TLS and authentication; never expose the YSQL listener publicly without credentials.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. YugabyteDB Aeon pricing and enterprise feature terms were not verified in this record.
