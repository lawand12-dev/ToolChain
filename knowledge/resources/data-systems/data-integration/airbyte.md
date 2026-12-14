---
schema_version: "2.0.0"
id: tech:airbyte
record_revision: 1
kind: developer_tool
name: "Airbyte"
summary: "Open-core ELT platform that replicates data from APIs, databases, and files into warehouses and lakes with managed or self-hosted connectors."
primary_category: data-systems
subcategory: data-integration
tags: ["self-hosted", "containers", "analytics", "api-first", "extensible"]
maintainer:
  name: "Airbyte"
  type: company
  url: "https://airbyte.com"
external_ids:
  github_repo: airbytehq/airbyte
links:
  official_site: "https://airbyte.com"
  documentation: "https://docs.airbyte.com"
  repository: "https://github.com/airbytehq/airbyte"
license:
  spdx: Elastic-2.0
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Self-hosted open-core deployment and hosted Cloud plans are offered separately; pricing and license boundaries were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Airbyte Core
      price_usd_month: 0
      summary: Free to self-host; self-managed, with no usage limits stated.
    - name: Standard
      price_usd_month: 20
      summary: Volume-based, pay for data synced; starts at $20/month with 5 credits included (about 1 GB of syncs).
    - name: Plus
      price_usd_month: 189
      summary: Billed through monthly credit packages; starts at $189/month for 40 credits. Includes up to 2 workspaces and syncs as often as every 15 minutes.
    - name: Pro
      price_usd_month: null
      summary: Custom capacity-based pricing using Data Workers; syncs as often as every 5 minutes.
    - name: Enterprise Flex
      price_usd_month: null
      summary: Custom capacity-based pricing using Data Workers; hybrid, on-prem, multi-cloud, or multi-region deployment.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "Java"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-08-22"
    - major: '1'
      status: unknown
      released_at: "2024-09-24"
    - major: '2'
      status: current
      released_at: "2025-10-15"
fit:
  use_when:
    - {statement: "You need many API, database, and file connectors replicated into a warehouse without building each pipeline by hand.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants control over deployment, including self-hosted extraction close to private sources.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your main need is warehouse transformation modelling rather than source-to-destination replication.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Airbyte loads raw replicated data; transformation, modelling, and data-quality logic remain downstream concerns such as dbt.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:dbt, relation: works_with, status: conditional, conditions: "Airbyte loads raw tables into a warehouse or lake; dbt models can transform those tables downstream.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "PostgreSQL can act as a source or destination through Airbyte connectors.", evidence_ids: ["ev-002"]}
  - {target_id: tech:snowflake, relation: works_with, status: conditional, conditions: "Snowflake can act as a destination warehouse for Airbyte replication connections.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials", "persistent_storage"]
  trust_notes: "Connectors run with source and destination credentials; scope each connection narrowly, keep secrets in a vault, and restrict network egress from workers."
lock_in:
  level: medium
  notes: "Destination tables are warehouse-native, but connector configurations and sync semantics are Airbyte-specific."
evidence:
  - {id: ev-001, claim: "Airbyte GitHub repository root LICENSE file is the Elastic License 2.0 text; component terms vary and were not fully verified.", source_url: "https://github.com/airbytehq/airbyte", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Airbyte documentation describes connector-based ELT replication between sources and destinations.", source_url: "https://docs.airbyte.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms airbytehq/airbyte latest stable version 2.0.0 (accessed 2026-12-12).","source_url":"https://github.com/airbytehq/airbyte/releases/tag/v2.0.0","source_tier":"tier2_registry_advisory","version_scope":"2.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:airbyte: versions.tracked_majors (source: https://github.com/airbytehq/airbyte/releases).'
    source_url: https://github.com/airbytehq/airbyte/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:airbyte: license.spdx (source: https://raw.githubusercontent.com/airbytehq/airbyte/HEAD/LICENSE).'
    source_url: https://raw.githubusercontent.com/airbytehq/airbyte/HEAD/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:airbyte: pricing.tiers (source: https://airbyte.com/pricing).'
    source_url: https://airbyte.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Airbyte edition license boundaries and Cloud pricing were not verified in this record."
  - "Current connector inventory and per-connector capability boundaries were not verified in this record."
spec:
  interface: "browser"
  install_methods: ["Docker", "Kubernetes", "Airbyte Cloud"]
  primary_workflows: ["Configure source and destination connectors", "Run and monitor replication connections", "Sync data into warehouses and lakes"]
  ci_integration: true
---

# Airbyte

## Overview
Airbyte is an ELT platform for replicating data from APIs, databases, files, and SaaS sources into warehouses and lakes. Connections define a source, a destination, sync mode, and schedule, and Airbyte handles extraction, normalization options, and loading.

## When to use
- You need many API, database, and file connectors replicated into a warehouse without building each pipeline by hand.
- Your team wants control over deployment, including self-hosted extraction close to private sources.

## When to avoid
- Your main need is warehouse transformation modelling rather than source-to-destination replication.

## Installation and setup
Deploy self-hosted Airbyte with the official local installer, or use Airbyte Cloud for a hosted deployment:
```bash
abctl local install
```

## Configuration and usage
A connection pairs one source connector with one destination connector and a sync schedule. Raw tables land in the destination first; downstream SQL or dbt models build curated tables on top:
```sql
select * from raw_airbyte.orders limit 10;
```

## Limitations and trade-offs
- Airbyte loads raw replicated data; transformation, modelling, and data-quality logic remain downstream concerns such as dbt.
- Connector behavior varies by source; field coverage, incremental keys, and API limits differ and must be checked per connector.
- Self-hosting adds operational surface: workers, queues, metadata storage, and upgrades.

## Security and trust
- Connectors run with source and destination credentials; scope each connection narrowly, keep secrets in a vault, and restrict network egress from workers.
- Review connector versions like production code and monitor extraction_logs for credential or schema errors.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Check edition license terms per component before redistribution or hosted-service use.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Airbyte edition license boundaries and Cloud pricing were not verified in this record. Current connector inventory and per-connector capability boundaries were not verified in this record.
