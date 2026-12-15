---
schema_version: "2.0.0"
id: tech:cloud-sql
record_revision: 2
kind: cloud_service
name: "Google Cloud SQL"
aliases: ["Cloud SQL"]
summary: "Google Cloud managed relational database service hosting MySQL, PostgreSQL, and SQL Server instances with automated backup and high availability."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "mysql", "postgresql", "acid", "managed-saas"]
maintainer:
  name: "Google"
  type: company
  url: "https://cloud.google.com"
links:
  official_site: "https://cloud.google.com/sql"
  documentation: "https://cloud.google.com/sql/docs"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Cloud SQL is a proprietary Google Cloud service billed by instance size, storage, and usage; pricing tiers were not verified here."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Enterprise Plus edition (C4A example): vCPUs $0.0537/hr on-demand ($0.025776/hr with 3-year CUD), memory $0.0091/GiB-hour; rates vary by edition and machine series.'
platforms: ["cloud"]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Teams needing managed MySQL, PostgreSQL, or SQL Server instances on Google Cloud with automated backups, patching, and failover.", evidence_ids: ["ev-002"]}
    - {statement: "Applications already on Google Cloud that want Cloud SQL private networking and IAM integration without operating database servers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the database engine, require multi-cloud portability from day one, or control engine binaries and patch timing yourself.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Managed instances remove database operations, at the cost of Google-only APIs, pricing, and engine-version constraints.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:alloydb, relation: alternative_to, status: conditional, conditions: "Both are Google-managed PostgreSQL-compatible services; Cloud SQL is the general managed engine service while AlloyDB targets higher transactional throughput.", evidence_ids: ["ev-002"]}
  - {target_id: tech:aurora, relation: alternative_to, status: conditional, conditions: "Both are managed relational database services; Cloud SQL runs on Google Cloud while Aurora runs on AWS.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "Cloud SQL hosts MySQL-compatible instances, so applications connect with standard MySQL drivers and SQL.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use Google Cloud IAM with least-privilege instance roles, require authorized networks or private services access, and enable encryption and audit logs."
lock_in:
  level: high
  notes: "Managed PostgreSQL or MySQL data remains portable with dump and restore, but instance APIs, backups, and networking are Google-specific."
evidence:
  - {id: ev-001, claim: "Google describes Cloud SQL as a fully managed relational database service for MySQL, PostgreSQL, and SQL Server.", source_url: https://cloud.google.com/sql, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Cloud SQL documentation covers instances, high availability, backups, connectivity, and engine versions.", source_url: https://cloud.google.com/sql/docs, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Google describes Cloud SQL as a fully managed relational database service for MySQL, PostgreSQL, and SQL Server."
    source_url: "https://cloud.google.com/sql"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Cloud SQL pricing page publishes instance pricing tiers for managed database instances."
    source_url: "https://cloud.google.com/sql/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Cloud SQL pricing tiers, regional availability, quotas, and supported engine versions were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["Google Cloud API", "gcloud CLI"]
  auth_methods: ["Google Cloud IAM", "OAuth 2.0"]
---

# Google Cloud SQL

## Overview
Google Cloud SQL is a fully managed relational database service for MySQL, PostgreSQL, and SQL Server. Google operates instance provisioning, patching, backup, and failover while applications connect with standard database drivers and SQL.

## When to use
- Teams needing managed MySQL, PostgreSQL, or SQL Server instances on Google Cloud with automated backups, patching, and failover.
- Applications already on Google Cloud that want Cloud SQL private networking and IAM integration without operating database servers.

## When to avoid
- You must self-host the database engine, require multi-cloud portability from day one, or control engine binaries and patch timing yourself.

## Installation and setup
```bash
gcloud sql instances create app-db --tier=db-f1-micro --region=us-central1
```

## Configuration and usage
```sql
CREATE TABLE orders (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, amount NUMERIC(18,2) NOT NULL);
INSERT INTO orders (amount) VALUES (19.99);
SELECT id, amount FROM orders;
```

## Limitations and trade-offs
- Managed instances remove database operations, at the cost of Google-only APIs, pricing, and engine-version constraints.
- Engine version upgrades, extension allowlists, and maintenance windows are Google-controlled; verify extension support before migration.

## Security and trust
- Use Google Cloud IAM with least-privilege instance roles, require authorized networks or private services access, and enable encryption and audit logs.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Cloud SQL pricing tiers, regional availability, quotas, and supported engine versions were not verified in this record.
