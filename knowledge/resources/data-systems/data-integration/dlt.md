---
schema_version: "2.0.0"
id: "tech:dlt"
record_revision: 2
kind: "library"
name: "dlt"
aliases: []
summary: "Dlt is an open-source python-first scalable data loading library that does not require any backend to run."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "dlt", github_repo: "dlt-hub/dlt"}
links:
  official_site: null
  documentation: https://dlthub.com/docs
  repository: "https://github.com/dlt-hub/dlt"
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
  note: "Listed on the PyPI registry at version 1.33.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.33.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-01-22"}, {major: "1", status: "current", released_at: "2024-09-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Dlt is an open-source python-first scalable data loading library that does not require any backend to run."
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
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:croniter
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jsonpath-ng
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:markdown-it-py
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pendulum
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
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:sqlglot
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:clickhouse-connect
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:clickhouse-driver
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:databricks-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:deltalake
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:duckdb
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:oracledb
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-033"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-034"]
  - target_id: tech:pyiceberg
    relation: requires
    status: unknown
    evidence_ids: ["ev-035"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-036"]
  - target_id: tech:paramiko
    relation: requires
    status: unknown
    evidence_ids: ["ev-037"]
  - target_id: tech:snowflake-connector-python
    relation: requires
    status: unknown
    evidence_ids: ["ev-038"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-039"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists dlt version 1.33.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/dlt/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.33.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,828,888 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/dlt", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms dlt module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/dlt/json","source_tier":"tier2_registry_advisory","version_scope":"1.33.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dlt: versions.tracked_majors (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:dlt: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/dlt-hub/dlt).'
    source_url: https://github.com/dlt-hub/dlt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:dlt: PyPI requires_dist of dlt@1.33.0: click>=7.1 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:croniter for tech:dlt: PyPI requires_dist of dlt@1.33.0: croniter>=6.0.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:dlt: PyPI requires_dist of dlt@1.33.0: fsspec>=2022.4.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:gitpython for tech:dlt: PyPI requires_dist of dlt@1.33.0: gitpython>=3.1.42 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jsonpath-ng for tech:dlt: PyPI requires_dist of dlt@1.33.0: jsonpath-ng>=1.8.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:markdown-it-py for tech:dlt: PyPI requires_dist of dlt@1.33.0: markdown-it-py>=2.2.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:dlt: PyPI requires_dist of dlt: orjson!=3.10.1,!=3.9.11,!=3.9.12,!=3.9.13,!=3.9.14,<4,>=3.6.7 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:dlt: PyPI requires_dist of dlt@1.33.0: packaging>=21.1 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pendulum for tech:dlt: PyPI requires_dist of dlt@1.33.0: pendulum>=3.0.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:dlt: PyPI requires_dist of dlt@1.33.0: pytz>=2022.6 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:dlt: PyPI requires_dist of dlt@1.33.0: pyyaml>=5.4.1 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:dlt: PyPI requires_dist of dlt@1.33.0: requests>=2.26.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:dlt: PyPI requires_dist of dlt@1.33.0: setuptools>=65.6.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:sqlglot for tech:dlt: PyPI requires_dist of dlt@1.33.0: sqlglot>=26.32.0 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:dlt: PyPI requires_dist of dlt@1.33.0: tenacity>=8.0.2 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:tomlkit for tech:dlt: PyPI requires_dist of dlt@1.33.0: tomlkit>=0.11.3 (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:dlt: PyPI requires_dist of dlt@1.33.0: pyarrow>=16.0.0; extra == "athena" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:dlt: PyPI requires_dist of dlt@1.33.0: s3fs>=2022.4.0; extra == "athena" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:dlt: PyPI requires_dist of dlt@1.33.0: grpcio>=1.50.0; extra == "bigquery" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:clickhouse-connect for tech:dlt: PyPI requires_dist of dlt@1.33.0: clickhouse-connect>=0.7.7; extra == "clickhouse" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:clickhouse-driver for tech:dlt: PyPI requires_dist of dlt@1.33.0: clickhouse-driver>=0.2.7; extra == "clickhouse" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:databricks-sdk for tech:dlt: PyPI requires_dist of dlt@1.33.0: databricks-sdk>=0.38.0; extra == "databricks" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:deltalake for tech:dlt: PyPI requires_dist of dlt@1.33.0: deltalake>=0.25.1; extra == "deltalake" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:duckdb for tech:dlt: PyPI requires_dist of dlt@1.33.0: duckdb>=0.9; extra == "duckdb" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:dlt: PyPI requires_dist of dlt@1.33.0: huggingface-hub>=1.4.1; extra == "hf" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:dlt: PyPI requires_dist of dlt@1.33.0: aiohttp>3.9.0; extra == "http" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:oracledb for tech:dlt: PyPI requires_dist of dlt@1.33.0: oracledb>=3.4.1; extra == "oracle" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-033
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:dlt: PyPI requires_dist of dlt@1.33.0: polars>=1.0.0; extra == "polars" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-034
    claim: 'Staging draft evidence: relationship requires tech:psycopg2-binary for tech:dlt: PyPI requires_dist of dlt@1.33.0: psycopg2-binary>=2.9.1; extra == "postgis" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-035
    claim: 'Staging draft evidence: relationship requires tech:pyiceberg for tech:dlt: PyPI requires_dist of dlt@1.33.0: pyiceberg>=0.9.1; extra == "pyiceberg" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-036
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:dlt: PyPI requires_dist of dlt@1.33.0: sqlalchemy>=1.4; extra == "pyiceberg" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-037
    claim: 'Staging draft evidence: relationship requires tech:paramiko for tech:dlt: PyPI requires_dist of dlt@1.33.0: paramiko<5,>=3.3.0; extra == "sftp" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-038
    claim: 'Staging draft evidence: relationship requires tech:snowflake-connector-python for tech:dlt: PyPI requires_dist of dlt@1.33.0: snowflake-connector-python>=3.7.0; extra == "snowflake" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-039
    claim: 'Staging draft evidence: relationship requires tech:alembic for tech:dlt: PyPI requires_dist of dlt@1.33.0: alembic>1.10.0; extra == "sqlalchemy" (source: https://pypi.org/pypi/dlt/json).'
    source_url: https://pypi.org/pypi/dlt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "dlt"
  install_command: "pip install dlt"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: dlt-hub
  type: company
  url: https://github.com/dlt-hub
---

# dlt

## Overview
Dlt is an open-source python-first scalable data loading library that does not require any backend to run.

## When to use
- You are working on a pypi project and need: Dlt is an open-source python-first scalable data loading library that does not require any backend to run.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install dlt
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.33.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists dlt version 1.33.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/dlt/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,828,888 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/dlt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
