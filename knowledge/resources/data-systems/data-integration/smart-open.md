---
schema_version: "2.0.0"
id: "tech:smart-open"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists smart-open version 10.0.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/smart-open/json", "source_tier": "tier2_registry_advisory", "version_scope": "10.0.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 62,041,529 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/smart-open", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms smart-open module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/smart-open/json","source_tier":"tier2_registry_advisory","version_scope":"10.0.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:smart-open: versions.tracked_majors (source: https://pypi.org/pypi/smart-open/json).'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:smart-open: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/piskvorky/smart_open).'
    source_url: https://github.com/piskvorky/smart_open
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:azure for tech:smart-open: README states smart_open streams files "from/to storages such as S3, GCS, Azure Blob Storage, HDFS..." and lists Azure Blob Storage support. (source:…'
    source_url: https://raw.githubusercontent.com/piskvorky/smart_open/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:aws for tech:smart-open: README lists supported URI schemes including "AWS S3 (and any S3-Compatible)". (source: https://raw.githubusercontent.com/piskvorky/smart_open/master/README.md).'
    source_url: https://raw.githubusercontent.com/piskvorky/smart_open/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:gcp for tech:smart-open: README lists supported URI schemes including "Google Cloud Storage". (source: https://raw.githubusercontent.com/piskvorky/smart_open/master/README.md).'
    source_url: https://raw.githubusercontent.com/piskvorky/smart_open/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:azure-core for tech:smart-open: PyPI extra "azure" of smart-open@10.0.4 optionally pulls in azure-core (source: https://pypi.org/pypi/smart-open/json).'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:requests for tech:smart-open: PyPI extra "http" of smart-open@10.0.4 optionally pulls in requests (source: https://pypi.org/pypi/smart-open/json).'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:lz4 for tech:smart-open: PyPI extra "lz4" of smart-open@10.0.4 optionally pulls in lz4 (source: https://pypi.org/pypi/smart-open/json).'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:boto3 for tech:smart-open: PyPI extra "s3" of smart-open@10.0.4 optionally pulls in boto3>=1.9.17 (source: https://pypi.org/pypi/smart-open/json).'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship integrates_with tech:paramiko for tech:smart-open: PyPI extra "ssh" of smart-open@10.0.4 optionally pulls in paramiko>=3.2 (source: https://pypi.org/pypi/smart-open/json).'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/smart-open/json). pypi releases: major 0 last published 2015-01-24; major 2 first published 2020-04-28; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/smart-open/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
