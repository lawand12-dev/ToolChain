---
schema_version: "2.0.0"
id: "tech:fsspec"
record_revision: 2
kind: "library"
name: "fsspec"
aliases: []
summary: "File-system specification interface unifying local, cloud and remote storage access for data tools."
primary_category: "data-systems"
subcategory: "data-integration"
tags: [open-source]
external_ids: {pypi_package: "fsspec", github_repo: "fsspec/filesystem_spec"}
links:
  official_site: "https://filesystem-spec.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/fsspec/filesystem_spec"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2026.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.9.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-01-02"},{"major":"2021","status":"eol","released_at":"2021-04-16","snapshot_path":"knowledge/versions/tech-fsspec/2021.md","migration_url":"https://pypi.org/pypi/fsspec/json"},{"major":"2022","status":"eol","released_at":"2022-01-11","snapshot_path":"knowledge/versions/tech-fsspec/2022.md","migration_url":"https://pypi.org/pypi/fsspec/json"},{"major":"2023","status":"eol","released_at":"2023-01-19","snapshot_path":"knowledge/versions/tech-fsspec/2023.md","migration_url":"https://pypi.org/pypi/fsspec/json"},{"major":"2024","status":"unknown","released_at":"2024-02-05"},{"major":"2025","status":"unknown","released_at":"2025-02-01"},{"major":"2026","status":"current","released_at":"2026-01-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: File-system specification interface unifying local, cloud and remote storage access for data tools."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "fsspec documents accessing GCS through its ecosystem of filesystem implementations such as gcsfs installed as an optional dependency.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:paramiko
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:aiobotocore
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:zarr
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists fsspec version 2026.9.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/fsspec/json", "source_tier": "tier2_registry_advisory", "version_scope": "2026.9.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~585M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:gcs documented: fsspec documents accessing GCS through its ecosystem of filesystem implementations such as gcsfs installed as an optional dependency.", "source_url": "https://filesystem-spec.readthedocs.io/en/latest/intro.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms fsspec module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fsspec/json","source_tier":"tier2_registry_advisory","version_scope":"2026.9.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:fsspec: versions.tracked_majors (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:fsspec: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/fsspec/filesystem_spec).'
    source_url: https://github.com/fsspec/filesystem_spec
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pyarrow>=1; extra == "arrow" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: dask; extra == "dask" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: ruff>=0.5; extra == "dev" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: sphinx; extra == "doc" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: requests; extra == "dropbox" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: aiohttp!=4.0.0a0,!=4.0.0a1; extra == "full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:paramiko for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: paramiko; extra == "full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: s3fs>=2026.6.0; extra == "full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: tqdm; extra == "full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: numpy; extra == "test" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pytest; extra == "test" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pytest-asyncio!=0.22.0; extra == "test" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pytest-cov; extra == "test" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pytest-mock; extra == "test" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:aiobotocore for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: aiobotocore<3.0.0,>=2.5.4; extra == "test-downstream" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pytest-timeout; extra == "test-downstream" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:xarray for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: xarray; extra == "test-downstream" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:zarr for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: zarr; extra == "test-downstream" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: cloudpickle; extra == "test-full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: jinja2; extra == "test-full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:lz4 for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: lz4; extra == "test-full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: pandas<3.0.0; extra == "test-full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: urllib3; extra == "test-full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:fsspec: PyPI requires_dist of fsspec@2026.9.0: zstandard; python_version < "3.14" and extra == "test-full" (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/fsspec/json). pypi releases: major 0 last published 2021-04-05; major 2023 first published 2023-01-19; zero publishes since || pypi releases: major 20…'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "fsspec"
  install_command: "pip install fsspec"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: fsspec
  type: company
  url: https://github.com/fsspec
---

# fsspec

## Overview
File-system specification interface unifying local, cloud and remote storage access for data tools.

## When to use
- You are working on a pypi project and need: File-system specification interface unifying local, cloud and remote storage access for data tools.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fsspec
```

## Configuration and usage
See the upstream documentation at https://filesystem-spec.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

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
| `ev-001` | PyPI registry lists fsspec version 2026.9.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/fsspec/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~585M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
