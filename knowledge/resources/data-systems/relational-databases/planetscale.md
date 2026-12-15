---
schema_version: "2.0.0"
id: tech:planetscale
record_revision: 2
kind: cloud_service
name: "PlanetScale"
aliases: []
summary: "Managed cloud database service offering fully-managed Vitess MySQL-compatible databases with branching, sharding, and query insights."
primary_category: data-systems
subcategory: relational-databases
tags: ["managed-saas", "sql", "mysql", "distributed-systems", "api-first"]
maintainer:
  name: "PlanetScale, Inc."
  type: company
  url: "https://planetscale.com"
links:
  official_site: "https://planetscale.com/"
  documentation: "https://planetscale.com/docs/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "PlanetScale is a proprietary managed database service billed by plan and cluster size; exact rates were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Base Plan
      price_usd_month: null
      summary: Resource-based, pay month to month; price depends on compute, topology, storage, usage, and add-ons.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes upgraded support and additional deployment options, with PlanetScale Managed fees based on a percentage of cloud infrastructure costs.
platforms: ["cloud"]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: "Paid self-serve plans remain offered; the free Hobby plan was deprecated on 2024-04-08."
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
    - {statement: "MySQL-compatible applications need managed Vitess databases with branching and horizontal sharding.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want database changes previewed on branches without operating Vitess clusters themselves.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload requires self-hosted MySQL features, unsupported extensions, or PostgreSQL-only behaviour on the Vitess offering.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Managed Vitess scaling and branching simplify operations, at the cost of vendor hosting and plan-based billing.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:vitess, relation: works_with, status: conditional, conditions: "PlanetScale self-serve databases are fully-managed Vitess clusters, so Vitess semantics govern sharding and routing.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both expose MySQL-compatible SQL; PlanetScale is a managed Vitess service while MySQL is a database server you operate.", evidence_ids: ["ev-002"]}
  - {target_id: tech:neon, relation: alternative_to, status: conditional, conditions: "Both are managed relational database services; PlanetScale focuses on Vitess/MySQL and Postgres while Neon focuses on managed PostgreSQL.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope database credentials per environment, rotate passwords and tokens, and restrict which networks can reach hosted endpoints."
lock_in:
  level: medium
  notes: "MySQL-compatible SQL and standard drivers keep applications portable, while branching, insights, and hosted operations remain PlanetScale services."
evidence:
  - {id: ev-001, claim: "PlanetScale pricing page offers Vitess, Neki, and Postgres cluster pricing for its managed database plans.", source_url: "https://planetscale.com/pricing", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official PlanetScale plans documentation describes a self-serve plan with fully-managed Vitess (MySQL-compatible), Neki, and Postgres databases.", source_url: "https://planetscale.com/docs/planetscale-plans", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official PlanetScale site presents its managed database platform for application databases."
    source_url: "https://planetscale.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:planetscale: pricing.tiers (source: https://planetscale.com/pricing).'
    source_url: https://planetscale.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "PlanetScale plan pricing, cluster rates, and regional availability were not verified in this record."
  - "The free Hobby plan was deprecated on 2024-04-08; PlanetScale Managed single-tenant deployment terms were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["SQL", "MySQL wire protocol"]
  auth_methods: ["database username and password"]
---

# PlanetScale

## Overview
PlanetScale is a managed cloud database service whose self-serve plan provides fully-managed Vitess MySQL-compatible databases, alongside other database offerings. Managed clusters add branching, sharding, and query insights without operating Vitess yourself.

## When to use
- MySQL-compatible applications need managed Vitess databases with branching and horizontal sharding.
- Teams want database changes previewed on branches without operating Vitess clusters themselves.

## When to avoid
- Your workload requires self-hosted MySQL features, unsupported extensions, or PostgreSQL-only behaviour on the Vitess offering.

## Installation and setup
```bash
mysql -h "$PLANETSCALE_HOST" -u "$PLANETSCALE_USERNAME" -p"$PLANETSCALE_PASSWORD" -e "SELECT 1;"
```

## Configuration and usage
```sql
CREATE TABLE orders (
  id BIGINT PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  amount DECIMAL(18, 2) NOT NULL
);

INSERT INTO orders (id, customer_id, amount) VALUES (1, 42, 19.99);
SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id;
```

## Limitations and trade-offs
- Managed Vitess scaling and branching simplify operations, at the cost of vendor hosting and plan-based billing.
- Vitess sharding constraints and MySQL compatibility boundaries must be checked before migrating single-primary workloads.

## Security and trust
- Scope database credentials per environment, rotate passwords and tokens, and restrict which networks can reach hosted endpoints.
- Audit access logs for the hosted account and review connected applications regularly.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); the hosted service is vendor-controlled.
- Paid self-serve plans remain offered; the free Hobby plan was deprecated on 2024-04-08.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official pricing page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. PlanetScale plan pricing, cluster rates, and regional availability were not verified in this record. The free Hobby plan was deprecated on 2024-04-08; PlanetScale Managed single-tenant deployment terms were not verified in this record.
