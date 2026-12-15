---
schema_version: "2.0.0"
id: tech:materialize
record_revision: 2
kind: database_engine
name: "Materialize"
aliases: []
summary: "Streaming SQL database maintaining materialized views incrementally from operational sources so queries return consistently fresh results."
primary_category: data-systems
subcategory: stream-processing
tags: ["sql", "analytics", "acid", "distributed-systems", "api-first"]
maintainer:
  name: "Materialize, Inc."
  type: company
  url: "https://materialize.com"
external_ids:
  github_repo: MaterializeInc/materialize
links:
  official_site: "https://materialize.com/"
  documentation: "https://materialize.com/docs/"
  repository: "https://github.com/MaterializeInc/materialize"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Materialize offers cloud and self-managed deployments under commercial terms; exact licensing and pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Cloud On-Demand
      price_usd_month: null
      summary: Pay-as-you-go, billed monthly for compute, storage, and networking; compute is $1.50 per Compute Credit in select regions. Includes chatbot and helpdesk ticket support and self-service setup.
    - name: Cloud Capacity
      price_usd_month: null
      summary: Annual plan with prepaid spend for compute, storage, and networking; compute is $1.50 per Compute Credit in select regions. Includes volume discounts, priority support, a dedicated account team, and guided onboarding.
    - name: Community License
      price_usd_month: 0
      summary: Self-managed, free forever; limited to 24 GiB memory and 48 GiB disk. Includes chatbot and Community Slack support and self-service setup.
    - name: Enterprise License
      price_usd_month: null
      summary: Self-managed annual license based on memory and disk needs; unlimited scale. Includes a dedicated account team and guided onboarding and setup.
platforms: ["linux", "cloud"]
languages: ["SQL"]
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
  latest_stable: "26.54.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-02-13"
    - major: '26'
      status: current
      released_at: "2026-06-11"
fit:
  use_when:
    - {statement: "Applications need SQL views over changing operational data that stay current without polling or scheduled refreshes.", evidence_ids: ["ev-002"]}
    - {statement: "Kafka or PostgreSQL change streams must feed low-latency analytical queries through maintained materialized views.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is batch reporting over a warehouse, or you require a fully Apache-2.0 streaming engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Incremental view maintenance makes reads fresh but pays continuous compute for every source change, even without readers.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Materialize commonly subscribes to Kafka topics as streaming sources for materialized views.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Materialize ingests PostgreSQL logical replication changes as a source for streaming SQL.", evidence_ids: ["ev-002"]}
  - target_id: "tech:flink"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run continuous SQL over changing data; Materialize maintains incrementally updated views from sources while Flink is a general stream-processing runtime."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-008"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_credentials"]
  trust_notes: "Scope source credentials to read-only replication access and mz users to least privilege; SQL access exposes live operational data."
lock_in:
  level: medium
  notes: "Views and sources are standard SQL shapes, but cloud regions, sizing, and source connectors are Materialize-operated."
evidence:
  - {id: ev-001, claim: "Materialize GitHub repository is a primary source for the streaming SQL database implementation.", source_url: "https://github.com/MaterializeInc/materialize", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Materialize documentation covers sources, materialized views, streaming SQL, and clusters.", source_url: "https://materialize.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official MaterializeInc/materialize release v26.54.0 confirms latest stable version 26.54.0 published 2026-12-10.", source_url: https://github.com/MaterializeInc/materialize/releases/tag/v26.54.0, source_tier: "tier1_official_primary", version_scope: "26.54.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Materialize repository LICENSE states Apache-2.0 terms.", source_url: https://raw.githubusercontent.com/MaterializeInc/materialize/HEAD/LICENSE, source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official MaterializeInc/materialize releases publish the 26.x release history used for tracked majors."
    source_url: https://github.com/MaterializeInc/materialize/releases
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:materialize: pricing.tiers (source: https://materialize.com/materialize-pricing/).'
    source_url: https://materialize.com/materialize-pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official Materialize documentation describes streaming SQL that maintains materialized views over changing data."
    source_url: https://materialize.com/docs/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Apache Flink documentation describes continuous streaming SQL queries over bounded and unbounded data."
    source_url: https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/table/sql/overview/
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Materialize license terms for self-managed deployments and cloud pricing were not verified in this record."
spec:
  data_model: "streaming_sql_materialized_views"
  query_languages: ["SQL", "PostgreSQL wire protocol"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Materialize

## Overview
Materialize is a streaming SQL database that maintains materialized views incrementally as source data changes. Sources connect to systems such as Kafka and PostgreSQL, and ordinary SQL queries against views return results that are current as of a consistent frontier.

## When to use
- Applications need SQL views over changing operational data that stay current without polling or scheduled refreshes.
- Kafka or PostgreSQL change streams must feed low-latency analytical queries through maintained materialized views.

## When to avoid
- Your workload is batch reporting over a warehouse, or you require a fully Apache-2.0 streaming engine.

## Installation and setup
```bash
docker run -d --name materialize -p 6875:6875 materialize/materialized:latest -w mz_persist_backend=filesystem
```

## Configuration and usage
```sql
CREATE SOURCE orders_src
  FROM KAFKA BROKER 'kafka:9092'
  TOPIC 'orders'
  FORMAT JSON VALUE;

CREATE MATERIALIZED VIEW revenue AS
  SELECT customer_id, SUM(amount) AS total
  FROM orders_src
  GROUP BY customer_id;
```

## Limitations and trade-offs
- Incremental view maintenance makes reads fresh but pays continuous compute for every source change, even without readers.
- Complex views consume cluster resources proportional to input churn; size clusters per view group.

## Security and trust
- Scope source credentials to read-only replication access and database users to least privilege; SQL access exposes live operational data.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- `latest_stable` is pinned to 26.54.0 from the official MaterializeInc/materialize release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Materialize license terms for self-managed deployments and cloud pricing were not verified in this record.
