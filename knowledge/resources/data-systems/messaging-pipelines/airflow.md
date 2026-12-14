---
schema_version: "2.0.0"
id: tech:airflow
record_revision: 1
kind: developer_tool
name: "Apache Airflow"
aliases: ["Airflow"]
summary: "Workflow orchestration platform that schedules Python-defined DAGs for data pipelines with retries, monitoring, and a web UI."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["workflows", "python", "open-source", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://airflow.apache.org"
external_ids:
  github_repo: apache/airflow
links:
  official_site: "https://airflow.apache.org"
  documentation: "https://airflow.apache.org/docs/apache-airflow/stable/"
  repository: "https://github.com/apache/airflow"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Airflow is Apache-2.0 open source; managed Airflow offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.4.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2015-08-18'
    - major: '2'
      status: eol
      released_at: '2020-12-18'
      snapshot_path: knowledge/versions/tech-airflow/2.md
      migration_url: https://endoflife.date/api/v1/products/apache-airflow/releases/2
      eol_at: '2026-04-22'
    - major: '3'
      status: current
      released_at: '2025-04-22'
fit:
  use_when:
    - {statement: "Batch data pipelines need scheduled, retryable, observable DAG runs defined in Python.", evidence_ids: ["ev-002"]}
    - {statement: "You want mature orchestration separate from transformation logic in tools such as dbt.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is event-driven streaming or long-running durable business workflows needing different semantics.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Airflow adds operational surface - metadata database, executors, workers - that must be sized and upgraded carefully.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Airflow commonly stores scheduler metadata in PostgreSQL in production deployments.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kafka, relation: integrates_with, status: conditional, conditions: "Airflow pipelines commonly orchestrate movement of data involving streaming systems such as Kafka.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_credentials"]
  trust_notes: "DAGs execute arbitrary Python with worker credentials; restrict deployment rights, scan DAGs, and scope database permissions per task."
lock_in:
  level: low
  notes: "Apache-2.0 platform; DAG definitions are portable Python project code."
evidence:
  - {id: ev-001, claim: "Apache Airflow GitHub repository publishes Airflow under the Apache License 2.0.", source_url: "https://github.com/apache/airflow", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Airflow documentation describes DAG-based workflow authoring, scheduling, and monitoring.", source_url: "https://airflow.apache.org/docs/apache-airflow/stable/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms apache/airflow latest stable version 3.4.0 (accessed 2026-12-12).","source_url":"https://github.com/apache/airflow/releases/tag/3.4.0","source_tier":"tier2_registry_advisory","version_scope":"3.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:airflow: versions.tracked_majors (source: https://github.com/apache/airflow/releases).'
    source_url: https://github.com/apache/airflow/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/apache-airflow/releases/2). endoflife.date product ''apache-airflow'' (https://endoflife.date/api/v1/products/apache-airflow), latest c…'
    source_url: https://endoflife.date/api/v1/products/apache-airflow/releases/2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/apache/airflow/releases?per_page=100&page=1). github releases apache/airflow: major 1 last tag 1.10.15 published 2021-03-17; major 3 first tag…'
    source_url: https://api.github.com/repos/apache/airflow/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed Airflow pricing and supported hosting options were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["pip (PyPI)", "Docker"]
  primary_workflows: ["Author Python DAGs", "Schedule and retry pipeline runs", "Monitor runs in the web UI and CLI"]
  ci_integration: true
---

# Apache Airflow

## Overview
Apache Airflow is a platform for programmatically authoring, scheduling, and monitoring workflows as Python DAGs. A scheduler, executors, and web UI run pipeline tasks with retries and observability.

## When to use
- Batch data pipelines need scheduled, retryable, observable DAG runs defined in Python.
- You want mature orchestration separate from transformation logic in tools such as dbt.

## When to avoid
- Your workload is event-driven streaming or long-running durable business workflows needing different semantics.

## Installation and setup
```bash
pip install apache-airflow
```

## Configuration and usage
```python
from datetime import datetime
from airflow.operators.bash import BashOperator

with DAG("example", start_date=datetime(2026, 1, 1), schedule=None):
    BashOperator(task_id="hello", bash_command="echo hello")
```

## Limitations and trade-offs
- Airflow adds operational surface - metadata database, executors, workers - that must be sized and upgraded carefully.
- DAG code runs trusted Python in your environment; task code quality determines pipeline reliability.

## Security and trust
- DAGs execute arbitrary Python with worker credentials; restrict deployment rights, scan DAGs, and scope database permissions per task.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed Airflow pricing and supported hosting options were not verified in this record.
