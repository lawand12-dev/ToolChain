---
schema_version: "2.0.0"
id: tech:dagster
record_revision: 2
kind: developer_tool
name: "Dagster"
summary: "Python orchestration platform for data pipelines built around software-defined assets with lineage, testing, and observability."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["workflows", "python", "open-source", "self-hosted"]
maintainer:
  name: "Dagster Labs"
  type: company
  url: "https://dagster.io"
external_ids:
  github_repo: dagster-io/dagster
links:
  official_site: "https://dagster.io"
  documentation: "https://docs.dagster.io"
  repository: "https://github.com/dagster-io/dagster"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Dagster open source is Apache-2.0; Dagster+ cloud features are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Solo Plan
      price_usd_month: 10
      summary: $10 per month plus $0.040 per credit; serverless compute $0.010 per minute. 1 user, 1 code location, 1 deployment.
    - name: Starter Plan
      price_usd_month: 100
      summary: $100 per month plus $0.035 per credit; serverless compute $0.010 per minute. Up to 3 users, 5 code locations, 1 deployment.
    - name: Pro Plan
      price_usd_month: null
      summary: Contact Sales; custom serverless compute, unlimited code locations and deployments, plus cost tracking and insights, personalized onboarding support, a private Slack channel, uptime SLAs, and custom security questionnaires.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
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
  latest_stable: "1.13.33"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-09-10"
    - major: '1'
      status: current
      released_at: "2022-08-05"
fit:
  use_when:
    - {statement: "Your data platform models tables and datasets as assets with lineage and dependency-aware materialization.", evidence_ids: ["ev-002"]}
    - {statement: "Pipelines need built-in testing, partitioning, and observability around assets.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is generic application workflows or simple cron jobs that do not benefit from asset definitions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The asset-centric design reshapes pipeline modeling; teams must adapt jobs and schedules to definitions and materialization semantics.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:airflow, relation: alternative_to, status: conditional, conditions: "Both orchestrate data pipelines in Python; Dagster centers on software-defined assets while Airflow centers on DAG tasks.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dbt, relation: works_with, status: conditional, conditions: "Dagster assets commonly wrap dbt models to add orchestration, lineage, and scheduling around transformations.", evidence_ids: ["ev-002"]}
  - target_id: "tech:duckdb"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dagster assets can use DuckDB storage via the dagster-duckdb I/O manager integration."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Asset code runs with configured resource credentials; isolate code locations and scope adapters per environment."
lock_in:
  level: low
  notes: "Apache-2.0 platform; asset definitions are Python code, but instance state and UI metadata are platform-specific."
evidence:
  - {id: ev-001, claim: "Dagster GitHub repository publishes Dagster under the Apache License 2.0.", source_url: "https://github.com/dagster-io/dagster", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Dagster documentation describes software-defined assets, jobs, schedules, and the Dagster UI.", source_url: "https://docs.dagster.io", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official dagster-io/dagster release 1.13.33 confirms latest stable version 1.13.33.", source_url: "https://github.com/dagster-io/dagster/releases/tag/1.13.33", source_tier: "tier1_official_primary", version_scope: "1.13.33", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dagster-io/dagster releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/dagster-io/dagster/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:dagster: pricing.tiers (source: https://dagster.io/pricing).'
    source_url: https://dagster.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Dagster integration documentation provides a Dagster and DuckDB integration (dagster-duckdb) with an out-of-the-box I/O manager making DuckDB a storage choice."
    source_url: "https://docs.dagster.io/docs/integrations/libraries/motherduck"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Dagster+ cloud pricing and feature limits were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["pip (PyPI)", "Docker"]
  primary_workflows: ["Define assets and jobs in Python", "Materialize assets on schedules or on demand", "Inspect lineage and runs in the UI"]
  ci_integration: true
---

# Dagster

## Overview
Dagster is a Python orchestration platform that models pipeline outputs as software-defined assets with upstream-downstream lineage. Jobs, schedules, sensors, and partitions materialize assets, and the UI shows lineage, runs, and freshness.

## When to use
- Your data platform models tables and datasets as assets with lineage and dependency-aware materialization.
- Pipelines need built-in testing, partitioning, and observability around assets.

## When to avoid
- Your workload is generic application workflows or simple cron jobs that do not benefit from asset definitions.

## Installation and setup
```bash
pip install dagster dagster-webserver
```

## Configuration and usage
```python
from dagster import asset


@asset
def daily_orders():
    return [{"order_id": 1}]
```

## Limitations and trade-offs
- The asset-centric design reshapes pipeline modeling; teams must adapt jobs and schedules to definitions and materialization semantics.
- Instance storage for run and event logs needs production choices; defaults suit local development, not multi-process deployments.

## Security and trust
- Asset code runs with configured resource credentials; isolate code locations and scope adapters per environment.
- Scope credentials per environment and review executable definitions like application code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Dagster+ cloud pricing and feature limits were not verified in this record.
