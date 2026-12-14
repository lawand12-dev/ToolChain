---
schema_version: "2.0.0"
id: "tech:sqlmesh"
record_revision: 1
kind: "developer_tool"
name: "sqlmesh"
aliases: []
summary: "Next-generation data transformation framework."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "sqlmesh", github_repo: "SQLMesh/sqlmesh"}
links:
  official_site: "https://sqlmesh.readthedocs.io/en/stable/"
  documentation: null
  repository: "https://github.com/SQLMesh/sqlmesh"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.237.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.237.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Next-generation data transformation framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:croniter
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:duckdb
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:jinja2
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:pandas
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:pydantic
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:python-dotenv
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:rich
    relation: requires
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:ruamel-yaml
    relation: requires
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:sqlglot
    relation: requires
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:tenacity
    relation: requires
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:pymssql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-018"]
  - target_id: tech:clickhouse-connect
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-019"]
  - target_id: tech:dbt
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-020"]
  - target_id: tech:dlt
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-021"]
  - target_id: tech:pymysql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-022"]
  - target_id: tech:boto3
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-023"]
  - target_id: tech:redshift-connector
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-024"]
  - target_id: tech:slack-sdk
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-025"]
  - target_id: tech:cryptography
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-026"]
  - target_id: tech:snowflake-connector-python
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-027"]
  - target_id: tech:fastapi
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-028"]
  - target_id: tech:watchfiles
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-029"]
  - target_id: tech:uvicorn
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-030"]
  - target_id: tech:sse-starlette
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-031"]
  - target_id: tech:arrow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-032"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists sqlmesh version 0.237.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/sqlmesh/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.237.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 713,285 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list).", "source_url": "https://pypistats.org/packages/sqlmesh", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:sqlmesh: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:click for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: click (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:croniter for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: croniter (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:duckdb for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: duckdb!=0.10.3,<2,>=0.10.0 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: importlib-metadata (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: jinja2 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: packaging (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: pandas<3.0.0 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: pydantic>=2.0.0 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: python-dotenv (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: requests (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: rich[jupyter] (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ruamel-yaml for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: ruamel.yaml (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:sqlglot for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: sqlglot~=30.8.0 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:sqlmesh: PyPI requires_dist of sqlmesh@0.237.0: tenacity (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-018
    claim: 'Staging draft evidence: relationship integrates_with tech:pymssql for tech:sqlmesh: PyPI extra "azuresql" of sqlmesh@0.237.0 optionally pulls in pymssql (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-019
    claim: 'Staging draft evidence: relationship integrates_with tech:clickhouse-connect for tech:sqlmesh: PyPI extra "clickhouse" of sqlmesh@0.237.0 optionally pulls in clickhouse-connect (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-020
    claim: 'Staging draft evidence: relationship integrates_with tech:dbt for tech:sqlmesh: PyPI extra "dbt" of sqlmesh@0.237.0 optionally pulls in dbt-core<2 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-021
    claim: 'Staging draft evidence: relationship integrates_with tech:dlt for tech:sqlmesh: PyPI extra "dlt" of sqlmesh@0.237.0 optionally pulls in dlt (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-022
    claim: 'Staging draft evidence: relationship integrates_with tech:pymysql for tech:sqlmesh: PyPI extra "doris" of sqlmesh@0.237.0 optionally pulls in pymysql (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-023
    claim: 'Staging draft evidence: relationship integrates_with tech:boto3 for tech:sqlmesh: PyPI extra "mwaa" of sqlmesh@0.237.0 optionally pulls in boto3 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-024
    claim: 'Staging draft evidence: relationship integrates_with tech:redshift-connector for tech:sqlmesh: PyPI extra "redshift" of sqlmesh@0.237.0 optionally pulls in redshift_connector (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-025
    claim: 'Staging draft evidence: relationship integrates_with tech:slack-sdk for tech:sqlmesh: PyPI extra "slack" of sqlmesh@0.237.0 optionally pulls in slack_sdk (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-026
    claim: 'Staging draft evidence: relationship integrates_with tech:cryptography for tech:sqlmesh: PyPI extra "snowflake" of sqlmesh@0.237.0 optionally pulls in cryptography (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-027
    claim: 'Staging draft evidence: relationship integrates_with tech:snowflake-connector-python for tech:sqlmesh: PyPI extra "snowflake" of sqlmesh@0.237.0 optionally pulls in snowflake-connector-python[pandas,secure-local-storage] (source:…'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-028
    claim: 'Staging draft evidence: relationship integrates_with tech:fastapi for tech:sqlmesh: PyPI extra "web" of sqlmesh@0.237.0 optionally pulls in fastapi>=0.136.3 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-029
    claim: 'Staging draft evidence: relationship integrates_with tech:watchfiles for tech:sqlmesh: PyPI extra "web" of sqlmesh@0.237.0 optionally pulls in watchfiles>=0.19.0 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-030
    claim: 'Staging draft evidence: relationship integrates_with tech:uvicorn for tech:sqlmesh: PyPI extra "web" of sqlmesh@0.237.0 optionally pulls in uvicorn[standard]==0.22.0 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-031
    claim: 'Staging draft evidence: relationship integrates_with tech:sse-starlette for tech:sqlmesh: PyPI extra "web" of sqlmesh@0.237.0 optionally pulls in sse-starlette>=0.2.2 (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-032
    claim: 'Staging draft evidence: relationship integrates_with tech:arrow for tech:sqlmesh: PyPI extra "web" of sqlmesh@0.237.0 optionally pulls in pyarrow (source: https://pypi.org/pypi/sqlmesh/json).'
    source_url: https://pypi.org/pypi/sqlmesh/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-033
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/SQLMesh/sqlmesh). README for SQLMesh/sqlmesh describes “Next-generation data transformation framework.” (heading: Core Features); install tokens seen: pip; config…'
    source_url: https://github.com/SQLMesh/sqlmesh
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: SQLMesh Contributors
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - sql_and_python_transformation_development
    - model_plan_and_apply_to_warehouse
  config_files:
    - config.yaml
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# sqlmesh

## Overview
Next-generation data transformation framework.

## When to use
- You are working on a pypi project and need: Next-generation data transformation framework.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sqlmesh
```

## Configuration and usage
See the upstream documentation at https://sqlmesh.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.237.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sqlmesh version 0.237.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/sqlmesh/json | 2026-12-12 |
| `ev-002` | Demand evidence: 713,285 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/sqlmesh | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
