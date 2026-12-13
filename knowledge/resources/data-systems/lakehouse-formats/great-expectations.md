---
schema_version: "2.0.0"
id: tech:great-expectations
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"GitHub latest release confirms great-expectations/great_expectations latest stable version 1.25.0 (accessed 2026-12-12).","source_url":"https://github.com/great-expectations/great_expectations/releases/tag/1.25.0","source_tier":"tier2_registry_advisory","version_scope":"1.25.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:great-expectations: versions.tracked_majors (source: https://pypi.org/pypi/great-expectations/json).'
    source_url: https://pypi.org/pypi/great-expectations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
