---
schema_version: "2.0.0"
id: "tech:awswrangler"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists awswrangler version 3.18.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/awswrangler/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.18.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 89,679,121 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/awswrangler", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/awswrangler/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms awswrangler module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/awswrangler/json","source_tier":"tier2_registry_advisory","version_scope":"3.18.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:awswrangler: maintainer.name, maintainer.type (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: boto3<2,>=1.20.32 (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: numpy<3.0,>=1.26 (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: packaging<27.0,>=21.1 (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: pandas<4.0.0,>=1.2.0 (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: pyarrow<27.0.0,>=8.0.0 (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: setuptools; python_version >= "3.12" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:deltalake for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: deltalake<1.7.0,>=0.18.0; extra == "deltalake" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:geopandas for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: geopandas<2,>=1.0.0; extra == "geopandas" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pyproj for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: pyproj<3.7.2,>=3.6; extra == "geopandas" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: aiohttp<4,>=3.12.14; extra == "gremlin" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:async-timeout for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: async-timeout<6.0.0,>=4.0.3; extra == "gremlin" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: requests<3,>=2.33.0; extra == "gremlin" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pymysql for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: pymysql<2,>=1.0.0; extra == "mysql" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:openpyxl for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: openpyxl<4,>=3.0.0; extra == "openpyxl" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:jsonpath-ng for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: jsonpath-ng<2,>=1.5.3; extra == "opensearch" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:requests-aws4auth for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: requests-aws4auth<2,>=1.1.1; extra == "opensearch" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:oracledb for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: oracledb<27,>=1; extra == "oracle" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pg8000 for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: pg8000<2,>=1.29.0; extra == "postgres" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pyiceberg for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: pyiceberg[pyarrow]<1,>=0.7.0; extra == "pyiceberg" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:ray for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: ray[data,default]<3,>=2.55.0; python_version < "3.15" and extra == "ray" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:redshift-connector for tech:awswrangler: PyPI requires_dist of awswrangler@3.18.0: redshift-connector<3,>=2.0.0; extra == "redshift" (source: https://pypi.org/pypi/awswrangler/json).'
    source_url: https://pypi.org/pypi/awswrangler/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
