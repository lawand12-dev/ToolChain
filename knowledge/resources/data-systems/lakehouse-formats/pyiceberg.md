---
schema_version: "2.0.0"
id: "tech:pyiceberg"
record_revision: 2
kind: "library"
name: "pyiceberg"
aliases: []
summary: "Apache Iceberg is an open table format for huge analytic datasets."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {pypi_package: "pyiceberg", github_repo: "apache/iceberg-python"}
links:
  official_site: "https://py.iceberg.apache.org/"
  documentation: null
  repository: "https://github.com/apache/iceberg-python"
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
  note: "Listed on the PyPI registry at version 0.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-05-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Apache Iceberg is an open table format for huge analytic datasets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:mmh3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:duckdb
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:ray
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:daft
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyiceberg version 0.12.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyiceberg/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.12.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 24,400,281 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/pyiceberg", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pyiceberg module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyiceberg/json","source_tier":"tier2_registry_advisory","version_scope":"0.12.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pyiceberg: versions.tracked_majors (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pyiceberg: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/apache/iceberg-python).'
    source_url: https://github.com/apache/iceberg-python
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:mmh3 for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: mmh3>=4.0.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: requests>=2.20.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:click for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: click>=7.1.1 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: rich>=10.11.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: pydantic!=2.12.0,!=2.12.1,!=2.4.0,!=2.4.1,<3.0,>=2.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: fsspec>=2023.1.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: pyparsing>=3.1.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: tenacity>=8.2.3 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: cachetools>=5.5 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: zstandard>=0.13.0 (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: pyarrow>=18.0.0; extra == "pyarrow" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: pandas>=1.0.0; extra == "pandas" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:duckdb for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: duckdb>=0.5.0; extra == "duckdb" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:ray for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: ray>=2.10.0; extra == "ray" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:daft for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: daft>=0.7.10; extra == "daft" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: polars>=1.21.0; extra == "polars" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: s3fs>=2023.1.0; extra == "s3fs" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: boto3>=1.24.59; extra == "glue" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: sqlalchemy<3,>=2.0.18; extra == "sql-postgres" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:psycopg2-binary for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: psycopg2-binary>=2.9.6; extra == "sql-postgres" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: huggingface-hub>=0.24.0; extra == "hf" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:pyiceberg: PyPI requires_dist of pyiceberg@0.12.0: google-auth>=2.4.0; extra == "gcp-auth" (source: https://pypi.org/pypi/pyiceberg/json).'
    source_url: https://pypi.org/pypi/pyiceberg/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyiceberg"
  install_command: "pip install pyiceberg"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: apache
  type: company
  url: https://github.com/apache
---

# pyiceberg

## Overview
Apache Iceberg is an open table format for huge analytic datasets.

## When to use
- You are working on a pypi project and need: Apache Iceberg is an open table format for huge analytic datasets.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyiceberg
```

## Configuration and usage
See the upstream documentation at https://py.iceberg.apache.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyiceberg version 0.12.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/pyiceberg/json | 2026-12-12 |
| `ev-002` | Demand evidence: 24,400,281 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/pyiceberg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
