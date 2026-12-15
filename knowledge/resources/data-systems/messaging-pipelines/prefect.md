---
schema_version: "2.0.0"
id: tech:prefect
record_revision: 2
kind: developer_tool
name: "Prefect"
summary: "Python workflow orchestration framework for building, scheduling, and observing data pipelines as flows and tasks with workers."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["workflows", "python", "open-source", "self-hosted"]
maintainer:
  name: "Prefect Technologies"
  type: company
  url: "https://www.prefect.io"
external_ids:
  github_repo: PrefectHQ/prefect
links:
  official_site: "https://www.prefect.io"
  documentation: "https://docs.prefect.io"
  repository: "https://github.com/PrefectHQ/prefect"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Prefect open source is Apache-2.0; Prefect Cloud hosted features are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: Free forever; 2 users, up to 5 deployments, and 500 min of Prefect Serverless.
    - name: Starter
      price_usd_month: 100
      summary: $100/month; 3 users, up to 20 deployments, and 75 hours of Prefect Serverless.
    - name: Team
      price_usd_month: 100
      summary: $100/user/month; 4–8 users, up to 100 deployments, and 225 hours of Prefect Serverless.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; 5+ users, 2+ workspaces, and unlimited deployments.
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
  latest_stable: "3.9.8"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2026-09-02"
    - major: '3'
      status: current
      released_at: "2025-12-18"
fit:
  use_when:
    - {statement: "Python data pipelines need observable flows with retries and scheduling outside a single script.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants an orchestration UI plus local or ephemeral execution options.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your pipelines are simple scripts, or transform-only SQL jobs already handled well by tools in place.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Prefect adds a server and worker topology with blocks and work pools to operate; ephemeral runs reduce ops but add cloud dependency.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:airflow, relation: alternative_to, status: conditional, conditions: "Both orchestrate Python pipelines; Prefect uses flow/task decorators while Airflow uses DAG operators.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dbt, relation: works_with, status: conditional, conditions: "Prefect flows commonly invoke dbt runs as pipeline steps.", evidence_ids: ["ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Prefect flows and tasks are Python code executed with the Prefect Python SDK."
    status: "verified"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials", "filesystem_read_write"]
  trust_notes: "Flows execute arbitrary Python with configured credentials; restrict who can register flows and scope block credentials per environment."
lock_in:
  level: low
  notes: "Apache-2.0; flow code is ordinary Python, but blocks, work pools, and UI state are Prefect-specific."
evidence:
  - {id: ev-001, claim: "Prefect GitHub repository publishes Prefect under the Apache License 2.0.", source_url: "https://github.com/PrefectHQ/prefect", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Prefect documentation describes flows, tasks, deployments, workers, and the UI.", source_url: "https://docs.prefect.io", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official PrefectHQ/prefect release 3.9.8 confirms latest stable version 3.9.8.", source_url: "https://github.com/PrefectHQ/prefect/releases/tag/3.9.8", source_tier: "tier1_official_primary", version_scope: "3.9.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official PrefectHQ/prefect releases page publishes the Prefect release history used for tracked majors."
    source_url: "https://github.com/PrefectHQ/prefect/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Python site describes Python as a programming language that lets you work quickly and integrate systems effectively."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:prefect: pricing.tiers (source: https://www.prefect.io/pricing).'
    source_url: https://www.prefect.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Prefect Cloud pricing and hosted feature limits were not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["pip (PyPI)", "Docker"]
  primary_workflows: ["Define flows and tasks in Python", "Run and schedule flows with workers", "Observe runs, retries, and logs in the UI"]
  ci_integration: true
---

# Prefect

## Overview
Prefect is a Python workflow orchestration framework where pipelines are written as flows containing tasks. Flows run locally, through workers and work pools, or as deployments, with retries, schedules, and a UI for run history and logs.

## When to use
- Python data pipelines need observable flows with retries and scheduling outside a single script.
- Your team wants an orchestration UI plus local or ephemeral execution options.

## When to avoid
- Your pipelines are simple scripts, or transform-only SQL jobs already handled well by tools in place.

## Installation and setup
```bash
pip install -U prefect
```

## Configuration and usage
```python
from prefect import flow


@flow(log_prints=True)
def etl():
    print("hello")


if __name__ == "__main__":
    etl()
```

## Limitations and trade-offs
- Prefect adds a server and worker topology with blocks and work pools to operate; ephemeral runs reduce ops but add cloud dependency.
- Flow state persistence depends on result and block configuration; default ephemeral results are not an audit archive.

## Security and trust
- Flows execute arbitrary Python with configured credentials; restrict who can register flows and scope block credentials per environment.
- Scope credentials per environment and review executable definitions like application code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Prefect Cloud pricing and hosted feature limits were not verified in this record.
