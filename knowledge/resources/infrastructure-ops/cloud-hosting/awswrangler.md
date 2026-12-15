---
schema_version: "2.0.0"
id: "tech:awswrangler"
record_revision: 3
kind: "library"
name: "awswrangler"
aliases: []
summary: "AWS SDK for pandas (awswrangler) Pandas on AWS Easy integration with Athena, Glue, Redshift, Timestream, OpenSearch, Neptune, QuickSight, Chime, CloudWatchLogs, DynamoDB, EMR, SecretManager, PostgreSQL, MySQL, SQLServer and S3 (Parquet, CSV, JSON and EXCEL)."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {pypi_package: "awswrangler", github_repo: "aws/aws-sdk-pandas"}
links:
  official_site: "https://aws-sdk-pandas.readthedocs.io/"
  documentation: "https://aws-sdk-pandas.readthedocs.io/en/stable/"
  repository: "https://github.com/aws/aws-sdk-pandas"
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
  note: "Listed on the PyPI registry at version 3.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.18.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-04-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: AWS SDK for pandas (awswrangler) Pandas on AWS Easy integration with Athena, Glue, Redshift, Timestream, OpenSearch, Neptune, QuickSight, Chime, CloudWatchLogs, DynamoDB, EMR, SecretManager, PostgreSQL, MySQL,…"
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:deltalake
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:geopandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pyproj
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pymysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:openpyxl
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:jsonpath-ng
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:requests-aws4auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:oracledb
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pg8000
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pyiceberg
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:ray
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:redshift-connector
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the aws/aws-sdk-pandas repository states the license terms governing awswrangler.", source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "3.18.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aws/aws-sdk-pandas README documents awswrangler installation, usage, and project features.", source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aws/aws-sdk-pandas repository presents the awswrangler source code, documentation, and project history.", source_url: "https://github.com/aws/aws-sdk-pandas", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository defines the awswrangler package build and metadata for version 3.18.0.", source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "3.18.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official aws/aws-sdk-pandas repository presents the awswrangler source code, documentation, and project history."
    source_url: "https://github.com/aws/aws-sdk-pandas"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists boto3 as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists numpy as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists packaging as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists pandas as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists pyarrow as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists setuptools as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists deltalake as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists geopandas as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists pyproj as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists aiohttp as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists async-timeout as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists requests as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists pymysql as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists openpyxl as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists jsonpath-ng as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists requests-aws4auth as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists oracledb as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists pg8000 as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists pyiceberg as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists ray as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official pyproject.toml manifest in the aws/aws-sdk-pandas repository lists redshift-connector as a awswrangler dependency."
    source_url: "https://github.com/aws/aws-sdk-pandas/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "awswrangler"
  install_command: "pip install awswrangler"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Amazon Web Services
  type: unknown
---

# awswrangler

## Overview
AWS SDK for pandas (awswrangler) Pandas on AWS Easy integration with Athena, Glue, Redshift, Timestream, OpenSearch, Neptune, QuickSight, Chime, CloudWatchLogs, DynamoDB, EMR, SecretManager, PostgreSQL, MySQL, SQLServer and S3 (Parquet, CSV, JSON and EXCEL).

## When to use
- You are working on a pypi project and need: AWS SDK for pandas (awswrangler) Pandas on AWS Easy integration with Athena, Glue, Redshift, Timestream, OpenSearch, Neptune, QuickSight, Chime, CloudWatchLogs, DynamoDB, EMR, SecretManager, PostgreSQL, MySQL, SQLServer and S3 (Parquet, CSV, JSON and EXCEL).

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install awswrangler
```

## Configuration and usage
See the upstream documentation at https://aws-sdk-pandas.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists awswrangler version 3.18.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/awswrangler/json | 2026-12-12 |
| `ev-002` | Demand evidence: 89,679,121 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/awswrangler | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
