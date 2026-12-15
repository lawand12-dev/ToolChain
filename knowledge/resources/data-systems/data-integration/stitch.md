---
schema_version: "2.0.0"
id: tech:stitch
record_revision: 2
kind: cloud_service
name: "Stitch (Talend)"
summary: "Managed cloud ELT service that replicates databases and SaaS sources into data warehouses using Singer-based taps and scheduled extraction."
primary_category: data-systems
subcategory: data-integration
tags: ["managed-saas", "analytics", "api-first", "extensible"]
maintainer:
  name: "Talend"
  type: company
  url: "https://www.talend.com"
links:
  official_site: "https://www.stitchdata.com"
  documentation: "https://www.stitchdata.com/docs"
  repository: null
  pricing: "https://www.stitchdata.com/pricing/"
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Proprietary managed service with published plans scaled by replicated row volume; current plan pricing was not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: 100
      summary: 'Starts at $100/mo (US pricing, monthly billing shown): row-volume scaled 5-300M rows/mo, 1 destination, 10 Standard sources, 5 users, 7-day sync/log retention'
    - name: Advanced
      price_usd_month: 1500
      summary: '$1,500/mo billed annually*: 100M rows/mo, 3 destinations, unlimited Enterprise sources/users, 60-day logs, advanced scheduling/webhooks, HIPAA BAA option'
    - name: Premium
      price_usd_month: 3000
      summary: '$3,000/mo billed annually*: 1B rows/mo, 5 destinations, unlimited Enterprise sources/users, 60-day logs; mission-critical latency/availability, best-in-class security'
platforms: ["cloud"]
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
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "Your team wants a managed ELT service replicating databases and SaaS sources into a warehouse on a schedule.", evidence_ids: ["ev-002"]}
    - {statement: "You want Singer-based extraction without operating taps, runners, or loader infrastructure yourself.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host extraction or need full control over connector runtime and deployment topology.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Row-volume pricing makes cost scale with replicated data, including full reloads, so sync scope must be governed.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: tech:snowflake, relation: works_with, status: conditional, conditions: "Stitch commonly replicates sources into Snowflake destination warehouses.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "PostgreSQL databases can act as Stitch replication sources.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dbt, relation: works_with, status: conditional, conditions: "dbt models commonly transform the raw tables Stitch lands in a warehouse.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "source_credentials", "destination_credentials"]
  trust_notes: "Connect sources with least-privilege read-only credentials, scope destination roles narrowly, and rotate API keys."
lock_in:
  level: high
  notes: "Hosted pipeline configuration and row-based billing are vendor-specific; destination tables remain queryable SQL."
evidence:
  - {id: ev-001, claim: "Official Stitch pricing page lists managed ELT plans scaled by destination, sources, users, and replicated row volume.", source_url: "https://www.stitchdata.com/pricing/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Stitch site describes Stitch as simple, extensible ETL built for data teams.", source_url: "https://www.stitchdata.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Stitch pricing page lists managed ELT plans scaled by replicated row volume, destinations, sources, and users."
    source_url: "https://www.stitchdata.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Current Stitch pricing amounts, plan limits, and connector counts were not verified in this record."
  - "Current ownership, roadmap, and new-customer direction for Stitch were not verified in this record."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["Web UI", "REST API"]
  auth_methods: ["API key", "Web UI login"]
---

# Stitch (Talend)

## Overview
Stitch is a managed cloud ELT service that replicates databases and SaaS applications into data warehouses and lakes. Pipelines are configured once and then run on schedules, with Singer-based taps underpinning extraction into raw destination tables.

## When to use
- Your team wants a managed ELT service replicating databases and SaaS sources into a warehouse on a schedule.
- You want Singer-based extraction without operating taps, runners, or loader infrastructure yourself.

## When to avoid
- You must self-host extraction or need full control over connector runtime and deployment topology.

## Installation and setup
Stitch is a hosted service with no local installation. Create an account, connect a destination, then add sources in the workspace or API:
```bash
# Pipeline setup and scheduling are managed in the Stitch workspace or REST API.
```

## Configuration and usage
After a replication job runs, source tables land in the destination for downstream SQL or dbt modelling:
```sql
select id, plan, created_at
from analytics.public_users.users
order by created_at desc
limit 10;
```

## Limitations and trade-offs
- Row-volume pricing makes cost scale with replicated data, including full reloads, so sync scope must be governed.
- Hosted extraction limits network placement options compared with running taps inside your own infrastructure.
- Transformation logic stays downstream; Stitch focuses on replicate-first ELT into raw tables.

## Security and trust
- Connect sources with least-privilege read-only credentials, scope destination roles narrowly, and rotate API keys.
- Review replicated fields per source and exclude sensitive columns before enabling a pipeline.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); hosted service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official pricing page | Official source | 2026-12-11 |
| `ev-002` | Official site | Official source | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Current Stitch pricing amounts, plan limits, and connector counts were not verified in this record. Current ownership, roadmap, and new-customer direction for Stitch were not verified in this record.
