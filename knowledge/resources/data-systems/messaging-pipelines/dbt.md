---
schema_version: "2.0.0"
id: tech:dbt
record_revision: 1
kind: library
name: "dbt"
summary: "SQL-based transformation framework that builds, tests, and documents analytics models in the warehouse with versioned project code."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["analytics", "sql", "python", "open-source"]
maintainer:
  name: "dbt Labs"
  type: company
  url: "https://www.getdbt.com"
external_ids:
  github_repo: dbt-labs/dbt-core
  context7_id: /dbt-labs/dbt
links:
  official_site: "https://www.getdbt.com"
  documentation: "https://docs.getdbt.com"
  repository: "https://github.com/dbt-labs/dbt-core"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "dbt Core is Apache-2.0 open source; dbt Cloud hosted features are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: Free; one Developer seat, 3,000 successful models built per month, and 1 project.
    - name: Starter
      price_usd_month: 100
      summary: $100 per user/month; five developer seats, 15,000 successful models built per month, 5,000 queried metrics per month, and 1 project.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom Developer seat count, 100,000 successful models built per month, 20,000 queried metrics per month, and 30 projects.
    - name: Enterprise+
      price_usd_month: null
      summary: Custom pricing; custom Developer seat count, 100,000 successful models built per month, 20,000 queried metrics per month, and unlimited projects.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "SQL"]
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
  latest_stable: "2.0.15"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-03-21'
    - major: '1'
      status: current
      released_at: '2021-12-03'
fit:
  use_when:
    - {statement: "Analytics logic belongs in version-controlled SQL models tested and deployed like application code.", evidence_ids: ["ev-002"]}
    - {statement: "Your warehouse team wants lineage, documentation, and data tests generated from the project graph.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your pipelines are primarily application OLTP writes or streaming ingestion rather than warehouse transformations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "dbt transforms data inside the warehouse; source ingestion and orchestration remain separate concerns.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "dbt-duckdb runs dbt models against local DuckDB warehouses for development and testing.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: works_with, status: conditional, conditions: "A ClickHouse adapter runs dbt models against ClickHouse analytical tables.", evidence_ids: ["ev-002"]}
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:mashumaro
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:sqlparse
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security:
  execution_model: local_code
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["database_credentials"]
  trust_notes: "dbt executes SQL with warehouse credentials; scope profiles per environment and review compiled SQL for destructive statements."
lock_in:
  level: medium
  notes: "SQL models are portable in principle, but warehouse dialects and project conventions differ."
evidence:
  - {id: ev-001, claim: "dbt Core GitHub repository publishes dbt Core under the Apache License 2.0.", source_url: "https://github.com/dbt-labs/dbt-core", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official dbt documentation describes models, refs, tests, documentation, and adapters for warehouse transformations.", source_url: "https://docs.getdbt.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms dbt-labs/dbt-core latest stable version 2.0.15 (accessed 2026-12-12).","source_url":"https://github.com/dbt-labs/dbt-core/releases/tag/v2.0.15","source_tier":"tier2_registry_advisory","version_scope":"2.0.15","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dbt: versions.tracked_majors (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:click for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: click<9.0,>=8.3.0 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: jinja2<4,>=3.1.3 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: jsonschema<5.0,>=4.19.1 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:mashumaro for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: mashumaro[msgpack]<3.18,>=3.9 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:networkx for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: networkx<4.0,>=2.3 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: packaging>20.9 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pathspec for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: pathspec<1.1,>=0.9 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: protobuf<8.0,>=6.0 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: pydantic<3 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: python-dotenv>=1.2 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: pytz>=2015.7 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: pyyaml>=6.0 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: requests<3.0.0 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:sqlparse for tech:dbt: PyPI requires_dist of dbt-core@1.12.8: sqlparse<0.7.0,>=0.5.5 (source: https://pypi.org/pypi/dbt-core/json).'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: context draft applied to tech:dbt: pricing.tiers (source: https://www.getdbt.com/pricing).'
    source_url: https://www.getdbt.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-020
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/dbt-core/json). pypi releases: major 0 last published 2021-11-29; major 2 first published 2026-06-01; zero publishes since'
    source_url: https://pypi.org/pypi/dbt-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "dbt Cloud pricing and edition feature boundaries were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "dbt-core"
  install_command: "pip install dbt-core dbt-duckdb"
  module_formats: ["sdist", "wheel"]
  runtime_requirements: "Python and a dbt adapter for the target warehouse (for example dbt-duckdb)"
  typescript_types: "none"
---

# dbt

## Overview
dbt is a transformation framework that lets analytics engineers build SQL models with tests, documentation, and lineage in a warehouse. Projects are versioned in Git and executed by dbt Core or dbt Cloud.

## When to use
- Analytics logic belongs in version-controlled SQL models tested and deployed like application code.
- Your warehouse team wants lineage, documentation, and data tests generated from the project graph.

## When to avoid
- Your pipelines are primarily application OLTP writes or streaming ingestion rather than warehouse transformations.

## Installation and setup
```bash
pip install dbt-core dbt-duckdb
```

## Configuration and usage
```sql
-- models/customers.sql
select customer_id, count(*) as order_count
from {{ ref('orders') }}
group by 1
```

## Limitations and trade-offs
- dbt transforms data inside the warehouse; source ingestion and orchestration remain separate concerns.
- Model SQL is warehouse-dialect-specific in places; adapter differences matter when switching warehouses.

## Security and trust
- dbt executes SQL with warehouse credentials; scope profiles per environment and review compiled SQL for destructive statements.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. dbt Cloud pricing and edition feature boundaries were not verified in this record.
