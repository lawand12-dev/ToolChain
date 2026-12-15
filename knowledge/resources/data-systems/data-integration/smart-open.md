---
schema_version: "2.0.0"
id: "tech:smart-open"
record_revision: 3
kind: "library"
name: "smart-open"
aliases: []
summary: "Utils for streaming large files (S3, HDFS, GCS, SFTP, Azure Blob Storage, gzip, bz2, zst...)."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "smart-open", github_repo: "piskvorky/smart_open"}
links:
  official_site: null
  documentation: "https://github.com/piskvorky/smart_open/blob/HEAD/README.md"
  repository: "https://github.com/piskvorky/smart_open"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 10.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-01-20"},{"major":"1","status":"eol","released_at":"2015-01-25","snapshot_path":"knowledge/versions/tech-smart-open/1.md","migration_url":"https://pypi.org/pypi/smart-open/json"},{"major":"2","status":"eol","released_at":"2020-04-28","snapshot_path":"knowledge/versions/tech-smart-open/2.md","migration_url":"https://pypi.org/pypi/smart-open/json"},{"major":"3","status":"eol","released_at":"2020-10-08","snapshot_path":"knowledge/versions/tech-smart-open/3.md","migration_url":"https://pypi.org/pypi/smart-open/json"},{"major":"4","status":"eol","released_at":"2020-11-24","snapshot_path":"knowledge/versions/tech-smart-open/4.md","migration_url":"https://pypi.org/pypi/smart-open/json"},{"major":"5","status":"eol","released_at":"2021-03-30","snapshot_path":"knowledge/versions/tech-smart-open/5.md","migration_url":"https://pypi.org/pypi/smart-open/json"},{"major":"6","status":"eol","released_at":"2022-04-24","snapshot_path":"knowledge/versions/tech-smart-open/6.md","migration_url":"https://pypi.org/pypi/smart-open/json"},{"major":"7","status":"unknown","released_at":"2024-02-26"},{"major":"8","status":"unknown","released_at":"2026-06-27"},{"major":"9","status":"unknown","released_at":"2026-10-28"},{"major":"10","status":"current","released_at":"2026-11-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Utils for streaming large files (S3, HDFS, GCS, SFTP, Azure Blob Storage, gzip, bz2, zst...)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:azure
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:aws
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:gcp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:azure-core
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:lz4
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:boto3
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:paramiko
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official piskvorky/smart_open LICENSE file presents the license terms for smart-open.", source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official piskvorky/smart_open README describes smart-open and its usage.", source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official piskvorky/smart_open release v10.0.4 confirms version 10.0.4 of smart-open.", source_url: "https://github.com/piskvorky/smart_open/releases/tag/v10.0.4", source_tier: "tier1_official_primary", version_scope: "10.0.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official piskvorky/smart_open releases page publishes the 10.x release history for smart-open."
    source_url: "https://github.com/piskvorky/smart_open/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official piskvorky/smart_open repository presents the source code and project information for smart-open."
    source_url: "https://github.com/piskvorky/smart_open"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists azure as a dependency, supporting the integrates_with relationship with tech:azure."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists aws as a dependency, supporting the integrates_with relationship with tech:aws."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official piskvorky/smart_open README mentions gcp in presenting smart-open and its integrations."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists azure-core as a dependency, supporting the integrates_with relationship with tech:azure-core."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists requests as a dependency, supporting the integrates_with relationship with tech:requests."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists lz4 as a dependency, supporting the integrates_with relationship with tech:lz4."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists boto3 as a dependency, supporting the integrates_with relationship with tech:boto3."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official piskvorky/smart_open pyproject.toml manifest lists paramiko as a dependency, supporting the integrates_with relationship with tech:paramiko."
    source_url: "https://github.com/piskvorky/smart_open/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official piskvorky/smart_open releases page lists versioned smart-open releases across its history."
    source_url: "https://github.com/piskvorky/smart_open/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "smart-open"
  install_command: "pip install smart-open"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: piskvorky
  type: unknown
  url: https://github.com/piskvorky
---

# smart-open

## Overview
Utils for streaming large files (S3, HDFS, GCS, SFTP, Azure Blob Storage, gzip, bz2, zst...).

## When to use
- You are working on a pypi project and need: Utils for streaming large files (S3, HDFS, GCS, SFTP, Azure Blob Storage, gzip, bz2, zst...).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install smart-open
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
- Latest stable recorded at creation: 10.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists smart-open version 10.0.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/smart-open/json | 2026-12-12 |
| `ev-002` | Demand evidence: 62,041,529 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/smart-open | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
