---
schema_version: "2.0.0"
id: "tech:dlt"
record_revision: 3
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official dlt-hub/dlt LICENSE.txt at 1.33.0 states Apache-2.0 terms.", source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "1.33.0", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,828,888 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/dlt", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official dlt-hub/dlt release 1.33.0 confirms version 1.33.0.", source_url: "https://github.com/dlt-hub/dlt/releases/tag/1.33.0", source_tier: "tier1_official_primary", version_scope: "1.33.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dlt-hub/dlt releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/dlt-hub/dlt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dlt-hub/dlt repository is the dlt project repository."
    source_url: "https://github.com/dlt-hub/dlt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares click for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares croniter for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares fsspec for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares gitpython for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares jsonpath-ng for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares markdown-it-py for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares orjson for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares packaging for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares pendulum for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares pytz for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares pyyaml for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares requests for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares setuptools for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares sqlglot for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares tenacity for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares tomlkit for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares pyarrow for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares s3fs for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares grpcio for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares clickhouse-connect for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares clickhouse-driver for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares databricks-sdk for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares deltalake for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares duckdb for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares huggingface-hub for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares aiohttp for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-032"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares oracledb for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-033"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares polars for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-034"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares psycopg2-binary for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-035"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares pyiceberg for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-036"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares sqlalchemy for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-037"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares paramiko for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-038"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares snowflake-connector-python for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-039"
    claim: "Official dlt-hub/dlt pyproject.toml at 1.33.0 declares alembic for dlt@1.33.0."
    source_url: "https://github.com/dlt-hub/dlt/blob/1.33.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
