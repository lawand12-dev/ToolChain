---
schema_version: "2.0.0"
id: tech:spanner
record_revision: 2
kind: database_engine
name: "Google Cloud Spanner"
aliases: ["Spanner", "Cloud Spanner"]
summary: "Google Cloud globally distributed relational database providing external consistency, horizontal scalability, and SQL transactions across regions."
primary_category: data-systems
subcategory: relational-databases
tags: ["acid", "sql", "distributed-systems", "managed-saas"]
maintainer:
  name: "Google"
  type: company
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/spanner"
  documentation: "https://cloud.google.com/spanner/docs"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Google Cloud Spanner is a proprietary managed service billed by usage; edition prices were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Pay-as-you-use compute is billed per node hour; regional default rate shown is $0.90 per hour (CUD rates are also shown).
    - name: Enterprise
      price_usd_month: null
      summary: Pay-as-you-use compute is billed per node hour; regional default rate shown is $1.23 per hour (CUD rates are also shown).
    - name: Enterprise Plus
      price_usd_month: null
      summary: Pay-as-you-use compute is billed per node hour; regional default rate shown is $1.71 per hour (CUD rates are also shown); also offered for dual-region and multi-region configurations.
platforms: ["cloud"]
languages: ["SQL", "GoogleSQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need globally distributed relational data with strong consistency across regions.", evidence_ids: ["ev-002"]}
    - {statement: "Your application requires horizontally scalable SQL transactions without hand-designed sharding.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the database or keep data outside Google Cloud managed infrastructure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "External consistency and global replication trade latency and per-usage cost against a regional database.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:cockroachdb, relation: alternative_to, status: conditional, conditions: "Both target globally distributed SQL; Spanner is Google-managed while CockroachDB can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Spanner offers PostgreSQL-dialect SQL with global distribution a single PostgreSQL primary cannot provide.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "MySQL is a self-hostable relational database while Spanner adds Google-managed global distribution and scale."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use Google Cloud IAM identities with least-privilege roles; never use long-lived keys embedded in client applications."
lock_in:
  level: high
  notes: "GoogleSQL dialect, TrueTime consistency, and managed APIs create strong vendor lock-in."
evidence:
  - {id: ev-001, claim: "Google describes Cloud Spanner as a fully managed, globally distributed relational database service.", source_url: "https://cloud.google.com/spanner", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Spanner documentation covers GoogleSQL, schema design, indexes, and distributed transactions.", source_url: "https://cloud.google.com/spanner/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Google Cloud Spanner page describes the fully managed, globally distributed relational database service."
    source_url: "https://cloud.google.com/spanner"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:spanner: pricing.tiers (source: https://cloud.google.com/spanner/pricing).'
    source_url: https://cloud.google.com/spanner/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Spanner pricing editions, instance limits, and regional availability were not verified in this record."
spec:
  data_model: "distributed_relational"
  query_languages: ["GoogleSQL", "PostgreSQL dialect"]
  acid_support: true
  deployment_modes: ["managed", "distributed"]
---

# Google Cloud Spanner

## Overview
Google Cloud Spanner is a fully managed, globally distributed relational database that provides external consistency using synchronized clocks. It presents GoogleSQL (and a PostgreSQL dialect) over data replicated across regions, so applications scale without designing their own sharding.

## When to use
- You need globally distributed relational data with strong consistency across regions.
- Your application requires horizontally scalable SQL transactions without hand-designed sharding.

## When to avoid
- You must self-host the database or keep data outside Google Cloud managed infrastructure.

## Installation and setup
```bash
docker run -p 9010:9010 gcr.io/cloud-spanner-emulator/emulator:latest
```

## Configuration and usage
```sql
CREATE TABLE Albums (
  SingerId INT64 NOT NULL,
  AlbumId INT64 NOT NULL,
  Title STRING(MAX)
) PRIMARY KEY (SingerId, AlbumId);
```

## Limitations and trade-offs
- External consistency and global replication trade latency and per-usage cost against a regional database.
- Schema design must interleave related rows in key order; poor key design creates hotspots across shards.

## Security and trust
- Use Google Cloud IAM identities with least-privilege roles; never use long-lived keys embedded in client applications.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Spanner pricing editions, instance limits, and regional availability were not verified in this record.
