---
schema_version: "2.0.0"
id: "tech:sqlmesh"
record_revision: 2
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
  documentation: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official LICENSE file in the SQLMesh/sqlmesh repository states the license terms governing sqlmesh.", source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.237.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official SQLMesh/sqlmesh README documents sqlmesh installation, usage, and project features.", source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official SQLMesh/sqlmesh releases page publishes the 0.x release history used for tracked majors of sqlmesh."
    source_url: "https://github.com/SQLMesh/sqlmesh/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists click as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists croniter as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists duckdb as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists importlib-metadata as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists jinja2 as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists packaging as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists pandas as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists pydantic as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists python-dotenv as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists requests as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists rich as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists ruamel.yaml as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists sqlglot as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists tenacity as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists pymssql as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists clickhouse-connect as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists dbt-core as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists dlt as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists pymysql as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists boto3 as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists redshift_connector as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists slack_sdk as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists cryptography as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists snowflake-connector-python as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists fastapi as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists watchfiles as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists uvicorn as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists sse-starlette as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-032"
    claim: "Official pyproject.toml manifest in the SQLMesh/sqlmesh repository lists pyarrow as a sqlmesh dependency."
    source_url: "https://github.com/SQLMesh/sqlmesh/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
