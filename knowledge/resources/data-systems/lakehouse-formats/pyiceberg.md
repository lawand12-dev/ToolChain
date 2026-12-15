---
schema_version: "2.0.0"
id: "tech:pyiceberg"
record_revision: 3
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
  documentation: "https://py.iceberg.apache.org/api/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official LICENSE file in the apache/iceberg-python repository states the license terms governing pyiceberg.", source_url: "https://github.com/apache/iceberg-python/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.12.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official apache/iceberg-python README documents pyiceberg installation, usage, and project features.", source_url: "https://github.com/apache/iceberg-python/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the apache/iceberg-python repository defines the pyiceberg package build and metadata for version 0.12.0.", source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.12.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/iceberg-python releases page publishes the 0.x release history used for tracked majors of pyiceberg."
    source_url: "https://github.com/apache/iceberg-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official apache/iceberg-python repository presents the pyiceberg source code, documentation, and project history."
    source_url: "https://github.com/apache/iceberg-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists mmh3 as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists requests as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists click as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists rich as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists pydantic as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists fsspec as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists pyparsing as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists tenacity as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists cachetools as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists zstandard as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists pyarrow as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists pandas as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists duckdb as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists ray as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists daft as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists polars as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists s3fs as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists boto3 as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists sqlalchemy as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists psycopg2-binary as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists huggingface-hub as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official pyproject.toml manifest in the apache/iceberg-python repository lists google-auth as a pyiceberg dependency."
    source_url: "https://github.com/apache/iceberg-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
