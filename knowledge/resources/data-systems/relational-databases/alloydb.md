---
schema_version: "2.0.0"
id: tech:alloydb
record_revision: 1
kind: database_engine
name: "Google AlloyDB"
aliases: ["AlloyDB"]
summary: "Google Cloud managed PostgreSQL-compatible database optimized for high transactional throughput, strong consistency, and fast failover."
primary_category: data-systems
subcategory: relational-databases
tags: ["postgresql", "sql", "acid", "managed-saas"]
maintainer:
  name: "Google"
  type: company
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/alloydb"
  documentation: "https://cloud.google.com/alloydb/docs"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "AlloyDB is a proprietary Google Cloud managed service billed by usage; pricing and instance limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free Tier
      price_usd_month: 0
      summary: 'Monthly free allowance per billing account for the first 12 months: 50 compute units and 2 GB of storage; usage beyond it is billed.'
platforms: ["cloud"]
languages: ["SQL", "PostgreSQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "A PostgreSQL workload needs managed high availability and higher transactional throughput on Google Cloud.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants PostgreSQL compatibility without operating primary and replica infrastructure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the database engine or run it outside Google Cloud managed infrastructure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Managed storage separation improves failover and scaling, but ties operations and pricing to Google Cloud.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are PostgreSQL-compatible; AlloyDB is Google-managed with separated storage while PostgreSQL can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:aurora, relation: alternative_to, status: conditional, conditions: "Both are managed PostgreSQL-compatible databases; AlloyDB runs on Google Cloud while Aurora runs on AWS.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use Google Cloud IAM identities with least-privilege roles; restrict the AlloyDB admin surface and audit access."
lock_in:
  level: high
  notes: "PostgreSQL compatibility eases application migration, but instance APIs, storage, and backup services are Google Cloud-specific."
evidence:
  - {id: ev-001, claim: "Google describes AlloyDB as a fully managed PostgreSQL-compatible database service for demanding workloads.", source_url: "https://cloud.google.com/alloydb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official AlloyDB documentation covers clusters, instances, high availability, and PostgreSQL compatibility.", source_url: "https://cloud.google.com/alloydb/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:alloydb: license.spdx (source: https://cloud.google.com/alloydb).'
    source_url: https://cloud.google.com/alloydb
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:alloydb: pricing.tiers (source: https://cloud.google.com/alloydb/pricing).'
    source_url: https://cloud.google.com/alloydb/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "AlloyDB pricing, instance limits, and regional availability were not verified in this record."
spec:
  data_model: "relational_postgresql_compatible"
  query_languages: ["SQL", "PostgreSQL dialect"]
  acid_support: true
  deployment_modes: ["managed"]
---

# Google AlloyDB

## Overview
Google AlloyDB is a fully managed, PostgreSQL-compatible database service. It separates compute from storage for fast failover and read scaling while keeping the PostgreSQL wire protocol and SQL surface applications already use.

## When to use
- A PostgreSQL workload needs managed high availability and higher transactional throughput on Google Cloud.
- Your team wants PostgreSQL compatibility without operating primary and replica infrastructure.

## When to avoid
- You must self-host the database engine or run it outside Google Cloud managed infrastructure.

## Installation and setup
```bash
gcloud alloydb clusters create orders-prod --region=us-central1
```

## Configuration and usage
```sql
CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  total NUMERIC(18, 2) NOT NULL
);
```

## Limitations and trade-offs
- Managed storage separation improves failover and scaling, but ties operations and pricing to Google Cloud.
- PostgreSQL extension and version support is managed by Google; verify extension compatibility before migration.

## Security and trust
- Use Google Cloud IAM identities with least-privilege roles; restrict the AlloyDB admin surface and audit access.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. AlloyDB pricing, instance limits, and regional availability were not verified in this record.
