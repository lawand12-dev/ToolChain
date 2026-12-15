---
schema_version: "2.0.0"
id: tech:fivetran
record_revision: 2
kind: cloud_service
name: "Fivetran"
summary: "Managed ELT service that replicates data from SaaS, database, and event sources into warehouses and lakes with scheduled syncs."
primary_category: data-systems
subcategory: data-integration
tags: ["managed-saas", "analytics", "api-first", "extensible"]
maintainer:
  name: "Fivetran"
  type: company
  url: "https://fivetran.com"
links:
  official_site: "https://fivetran.com"
  documentation: "https://docs.fivetran.com"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Proprietary managed service billed by usage; pricing tiers and credit rules were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free plan for low data volumes; includes up to 500,000 MAR for connections, 3,500 MAR for activations, and 5,000 monthly model runs for transformations.
    - name: Standard
      price_usd_month: null
      summary: Usage-based pricing; core platform features, unlimited users, 15-minute syncs, and 700+ fully managed connectors.
    - name: Enterprise
      price_usd_month: null
      summary: Usage-based pricing; includes Standard features plus 1-minute syncs, enterprise database connectors, custom roles, and hybrid deployment.
    - name: Business Critical
      price_usd_month: null
      summary: Usage-based pricing; includes Enterprise features plus customer-managed encryption keys, PCI DSS Level 1 certification, and private networking options.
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
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your team wants managed connectors replicating SaaS and database sources into a warehouse without operating pipelines.", evidence_ids: ["ev-002"]}
    - {statement: "You need scheduled syncs, schema handling, and destination loading run by the vendor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host extraction inside your network because of data-residency or egress constraints.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fivetran manages extraction and loading, but connector configuration, sync semantics, and pricing are vendor-specific.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:snowflake, relation: works_with, status: conditional, conditions: "Fivetran commonly replicates sources into Snowflake destination warehouses.", evidence_ids: ["ev-002"]}
  - {target_id: tech:bigquery, relation: works_with, status: conditional, conditions: "Fivetran commonly replicates sources into BigQuery destination datasets.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dbt, relation: works_with, status: conditional, conditions: "dbt models commonly transform the raw tables Fivetran lands in a warehouse.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "source_credentials", "destination_credentials"]
  trust_notes: "Grant Fivetran only the source read access and destination write access it needs, rotate API keys, and audit workspace roles."
lock_in:
  level: high
  notes: "Hosted connector configuration and sync history are vendor-managed; destination tables remain queryable SQL."
evidence:
  - {id: ev-001, claim: "Official Fivetran site describes Fivetran as a managed data integration and ELT service.", source_url: "https://fivetran.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Fivetran documentation describes connectors, destinations, syncs, and warehouse loading.", source_url: "https://docs.fivetran.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Fivetran pricing page lists plans for its managed data integration and ELT service."
    source_url: "https://www.fivetran.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Fivetran pricing tiers, credit rules, and connector counts were not verified in this record."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["Web UI", "REST API"]
  auth_methods: ["API key", "Web UI login"]
---

# Fivetran

## Overview
Fivetran is a managed ELT service that connects to SaaS applications, databases, and event sources and replicates their data into a warehouse or data lake destination. Fivetran operates extraction, scheduling, schema handling, and loading; customers configure connectors and destinations.

## When to use
- Your team wants managed connectors replicating SaaS and database sources into a warehouse without operating pipelines.
- You need scheduled syncs, schema handling, and destination loading run by the vendor.

## When to avoid
- You must self-host extraction inside your network because of data-residency or egress constraints.

## Installation and setup
Fivetran is a hosted service with no local installation. Create a workspace, connect a destination, then add sources:
```bash
# Provisioning and syncs are managed in the Fivetran workspace or REST API.
```

## Configuration and usage
After a connector syncs, raw source tables appear in the destination schema for downstream SQL or dbt modelling:
```sql
select id, email, updated_at
from analytics.raw_postgres_users.users
order by updated_at desc
limit 10;
```

## Limitations and trade-offs
- Fivetran manages extraction and loading, but connector configuration, sync semantics, and pricing are vendor-specific.
- Usage-based pricing depends on sync volume and connector type; model costs before enabling high-volume sources.
- Fine-grained extraction logic is limited compared with running your own ELT code.

## Security and trust
- Grant Fivetran only the source read access and destination write access it needs, rotate API keys, and audit workspace roles.
- Review which fields each connector replicates and exclude sensitive columns at the source where possible.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); hosted service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Fivetran pricing tiers, credit rules, and connector counts were not verified in this record.
