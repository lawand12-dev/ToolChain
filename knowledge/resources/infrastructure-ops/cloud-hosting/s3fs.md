---
schema_version: "2.0.0"
id: "tech:s3fs"
record_revision: 2
kind: "library"
name: "s3fs"
aliases: []
summary: "Convenient Filesystem interface over S3."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {pypi_package: "s3fs", github_repo: "fsspec/s3fs"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/fsspec/s3fs"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2026.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.9.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-03-22"},{"major":"2021","status":"eol","released_at":"2021-04-20","snapshot_path":"knowledge/versions/tech-s3fs/2021.md","migration_url":"https://pypi.org/pypi/s3fs/json"},{"major":"2022","status":"eol","released_at":"2022-01-11","snapshot_path":"knowledge/versions/tech-s3fs/2022.md","migration_url":"https://pypi.org/pypi/s3fs/json"},{"major":"2023","status":"eol","released_at":"2023-01-20","snapshot_path":"knowledge/versions/tech-s3fs/2023.md","migration_url":"https://pypi.org/pypi/s3fs/json"},{"major":"2024","status":"unknown","released_at":"2024-02-05"},{"major":"2025","status":"unknown","released_at":"2025-02-01"},{"major":"2026","status":"current","released_at":"2026-01-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Convenient Filesystem interface over S3."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiobotocore
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:fsspec
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists s3fs version 2026.9.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/s3fs/json", "source_tier": "tier2_registry_advisory", "version_scope": "2026.9.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 239,195,568 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/s3fs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms s3fs module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/s3fs/json","source_tier":"tier2_registry_advisory","version_scope":"2026.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:s3fs: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/s3fs/json).'
    source_url: https://pypi.org/pypi/s3fs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiobotocore for tech:s3fs: PyPI requires_dist of s3fs@2026.9.0: aiobotocore<4.0.0,>=2.19.0 (source: https://pypi.org/pypi/s3fs/json).'
    source_url: https://pypi.org/pypi/s3fs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:s3fs: PyPI requires_dist of s3fs@2026.9.0: fsspec<2026.9.1,>=2026.9.0 (source: https://pypi.org/pypi/s3fs/json).'
    source_url: https://pypi.org/pypi/s3fs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:s3fs: PyPI requires_dist of s3fs@2026.9.0: aiohttp!=4.0.0a0,!=4.0.0a1,>=3.9.0 (source: https://pypi.org/pypi/s3fs/json).'
    source_url: https://pypi.org/pypi/s3fs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/s3fs/json). pypi releases: major 0 last published 2021-04-05; major 2023 first published 2023-01-20; zero publishes since || pypi releases: major 2021…'
    source_url: https://pypi.org/pypi/s3fs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "s3fs"
  install_command: "pip install s3fs"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Martin Durant
  type: unknown
---

# s3fs

## Overview
Convenient Filesystem interface over S3.

## When to use
- You are working on a pypi project and need: Convenient Filesystem interface over S3.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install s3fs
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
- Latest stable recorded at creation: 2026.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists s3fs version 2026.9.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/s3fs/json | 2026-12-12 |
| `ev-002` | Demand evidence: 239,195,568 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/s3fs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
