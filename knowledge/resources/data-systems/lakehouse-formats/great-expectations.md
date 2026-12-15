---
schema_version: "2.0.0"
id: tech:great-expectations
record_revision: 2
kind: library
name: "Great Expectations"
aliases: ["GX"]
summary: "Python data validation framework defining expectations for datasets and validating data quality in pipeline and batch workflows."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["python", "open-source", "testing", "self-hosted", "analytics"]
maintainer:
  name: "Great Expectations"
  type: company
  url: "https://greatexpectations.io"
external_ids:
  github_repo: great-expectations/great_expectations
links:
  official_site: "https://greatexpectations.io/"
  documentation: "https://docs.greatexpectations.io/"
  repository: "https://github.com/great-expectations/great_expectations"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Great Expectations is Apache-2.0 open source; data stores and pipeline infrastructure are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.25.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2017-12-22"
    - major: '1'
      status: current
      released_at: "2024-08-22"
fit:
  use_when:
    - {statement: "Data pipelines need explicit expectations for schema, completeness, and value ranges before results are trusted.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want repeatable validation runs with reports attached to datasets arriving from files or databases.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your checks are trivial assertions in tests, or you need warehouse-native data quality features instead of a Python framework.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Expectation suites make data contracts explicit, at the cost of maintaining datasource and suite configuration as APIs evolve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Great Expectations can validate datasets read from PostgreSQL datasources configured in the validation context.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "Pipelines can materialize DuckDB query results as datasets and validate them with Great Expectations.", evidence_ids: ["ev-002"]}
  - target_id: tech:cryptography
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
  - target_id: tech:marshmallow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:mistune
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:ruamel-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tzlocal
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:snowflake-connector-python
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:oracledb
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:pymysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Great Expectations runs in-process with datasource credentials; keep connection settings in environment configuration and scope database users read-only."
lock_in:
  level: low
  notes: "Apache-2.0 Python library with declarative expectations; suites and checkpoints are code that must be maintained with the pipelines they guard."
evidence:
  - {id: ev-001, claim: "Great Expectations GitHub repository publishes Great Expectations under the Apache License 2.0.", source_url: "https://github.com/great-expectations/great_expectations", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Great Expectations documentation covers contexts, datasources, expectations, and validation runs.", source_url: "https://docs.greatexpectations.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official great-expectations/great_expectations release 1.25.0 confirms version 1.25.0.", source_url: "https://github.com/great-expectations/great_expectations/releases/tag/1.25.0", source_tier: "tier1_official_primary", version_scope: "1.25.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official great-expectations/great_expectations releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/great-expectations/great_expectations/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares cryptography for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares jinja2 for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares jsonschema for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares marshmallow for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares mistune for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares numpy for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares packaging for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares pandas for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares pydantic for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares pyparsing for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares python-dateutil for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares requests for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares ruamel.yaml for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares scipy for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares tqdm for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official great-expectations/great_expectations requirements.txt at 1.25.0 declares tzlocal for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-sqlalchemy1.txt at 1.25.0 declares sqlalchemy for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-sqlalchemy1.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-arrow.txt at 1.25.0 declares pyarrow for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-arrow.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-snowflake.txt at 1.25.0 declares snowflake-connector-python for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-snowflake.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-spark-connect.txt at 1.25.0 declares grpcio for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-spark-connect.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-spark-connect.txt at 1.25.0 declares zstandard for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-spark-connect.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-cloud.txt at 1.25.0 declares orjson for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-cloud.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-oracle.txt at 1.25.0 declares oracledb for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-oracle.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-gx-redshift.txt at 1.25.0 declares psycopg2-binary for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-gx-redshift.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official great-expectations/great_expectations reqs/requirements-dev-mysql.txt at 1.25.0 declares PyMySQL for great-expectations@1.25.0."
    source_url: "https://github.com/great-expectations/great_expectations/blob/1.25.0/reqs/requirements-dev-mysql.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Classification note: Great Expectations is a data validation framework, not a lakehouse file or table format; it is placed under lakehouse-formats by theme in this record."
  - "Datasource and expectation API coverage varies across major versions and was not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "great-expectations"
  install_command: "pip install great-expectations"
  module_formats: ["python package"]
---

# Great Expectations

## Overview
Great Expectations is a Python framework for data validation. Teams define expectations about datasets, such as required columns, allowed values, and completeness, then run validations against batches from files, dataframes, or databases.

## When to use
- Data pipelines need explicit expectations for schema, completeness, and value ranges before results are trusted.
- Teams want repeatable validation runs with reports attached to datasets arriving from files or databases.

## When to avoid
- Your checks are trivial assertions in tests, or you need warehouse-native data quality features instead of a Python framework.

## Installation and setup
```bash
pip install great-expectations
```

## Configuration and usage
```python
import great_expectations as gx

context = gx.get_context()
print(type(context).__name__)
```

## Limitations and trade-offs
- Expectation suites make data contracts explicit, at the cost of maintaining datasource and suite configuration as APIs evolve.
- Validations without alerting and quarantine handling only report bad data; pipeline actions on failure must be designed separately.

## Security and trust
- Great Expectations runs in-process with datasource credentials; keep connection settings in environment configuration and scope database users read-only.
- Treat validated datasets and generated reports as data-plane artifacts; restrict access where they contain sampled records.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Classification is recorded in unknowns: a validation framework placed under lakehouse-formats by theme.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Classification note: Great Expectations is a data validation framework, not a lakehouse file or table format; it is placed under lakehouse-formats by theme in this record. Datasource and expectation API coverage varies across major versions and was not verified in this record.
