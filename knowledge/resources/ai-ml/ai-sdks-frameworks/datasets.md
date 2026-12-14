---
schema_version: "2.0.0"
id: "tech:datasets"
record_revision: 2
kind: "library"
name: "Hugging Face datasets"
aliases: []
summary: "Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [open-source]
external_ids: {pypi_package: "datasets", github_repo: "huggingface/datasets"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/huggingface/datasets"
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
  note: "Listed on the PyPI registry at version 5.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-18"},{"major":"1","status":"eol","released_at":"2020-09-10","snapshot_path":"knowledge/versions/tech-datasets/1.md","migration_url":"https://pypi.org/pypi/datasets/json"},{"major":"2","status":"unknown","released_at":"2022-03-15"},{"major":"3","status":"unknown","released_at":"2024-09-11"},{"major":"4","status":"unknown","released_at":"2025-07-09"},{"major":"5","status":"current","released_at":"2026-06-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:arrow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hugging Face datasets documents processing datasets backed by the Apache Arrow format with zero-copy reads.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:dill
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:xxhash
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:multiprocess
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tensorflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:jax
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:biopython
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:decorator
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:faiss
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists datasets version 5.2.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/datasets/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 64,507,575 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/datasets", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:arrow documented: Hugging Face datasets documents processing datasets backed by the Apache Arrow format with zero-copy reads.", "source_url": "https://huggingface.co/docs/datasets/index", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms datasets module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/datasets/json","source_tier":"tier2_registry_advisory","version_scope":"5.2.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:datasets: maintainer.name, maintainer.type (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:datasets: PyPI requires_dist of datasets@5.2.0: filelock (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:datasets: PyPI requires_dist of datasets@5.2.0: numpy>=1.17 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:datasets: PyPI requires_dist of datasets@5.2.0: pyarrow>=24.0.0 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:dill for tech:datasets: PyPI requires_dist of datasets@5.2.0: dill<0.4.2,>=0.3.0 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:datasets: PyPI requires_dist of datasets@5.2.0: pandas (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:datasets: PyPI requires_dist of datasets@5.2.0: tqdm>=4.66.3 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:xxhash for tech:datasets: PyPI requires_dist of datasets@5.2.0: xxhash (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:multiprocess for tech:datasets: PyPI requires_dist of datasets@5.2.0: multiprocess<0.70.20 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:datasets: PyPI requires_dist of datasets@5.2.0: fsspec<=2026.9.0,>=2023.1.0 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:datasets: PyPI requires_dist of datasets@5.2.0: huggingface-hub<3.0,>=1.31.0 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:datasets: PyPI requires_dist of datasets@5.2.0: packaging (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:datasets: PyPI requires_dist of datasets@5.2.0: pyyaml>=5.1 (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:datasets: PyPI requires_dist of datasets@5.2.0: torch>=2.8.0; extra == "audio" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:datasets: PyPI requires_dist of datasets@5.2.0: Pillow>=9.4.0; extra == "vision" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:tensorflow for tech:datasets: PyPI requires_dist of datasets@5.2.0: tensorflow>=2.6.0; extra == "tensorflow" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:jax for tech:datasets: PyPI requires_dist of datasets@5.2.0: jax>=0.3.14; extra == "jax" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:biopython for tech:datasets: PyPI requires_dist of datasets@5.2.0: biopython>=1.80; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:datasets: PyPI requires_dist of datasets@5.2.0: numba>=0.56.4; python_version < "3.14" and extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:decorator for tech:datasets: PyPI requires_dist of datasets@5.2.0: decorator; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:datasets: PyPI requires_dist of datasets@5.2.0: joblib<1.3.0; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:datasets: PyPI requires_dist of datasets@5.2.0: pytest; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:datasets: PyPI requires_dist of datasets@5.2.0: pytest-xdist; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:datasets: PyPI requires_dist of datasets@5.2.0: aiohttp; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:faiss for tech:datasets: PyPI requires_dist of datasets@5.2.0: faiss-cpu>=1.8.0.post1; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:h5py for tech:datasets: PyPI requires_dist of datasets@5.2.0: h5py; extra == "dev" (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/datasets/json). pypi releases: major 0 last published 2015-08-18; major 1 first published 2020-09-10; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "datasets"
  install_command: "pip install datasets"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: HuggingFace Inc.
  type: unknown
---

# Hugging Face datasets

## Overview
Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming.

## When to use
- You are working on a pypi project and need: Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install datasets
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
- Latest stable recorded at creation: 5.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists datasets version 5.2.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/datasets/json | 2026-12-12 |
| `ev-002` | Demand evidence: 64,507,575 PyPI downloads last month (pypistats.org). | pypistats.org/packages/datasets | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
