---
schema_version: "2.0.0"
id: "tech:datasets"
record_revision: 3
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
  documentation: "https://huggingface.co/docs/datasets/index"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official LICENSE file in the huggingface/datasets repository states the license terms governing Hugging Face datasets.", source_url: "https://github.com/huggingface/datasets/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "5.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official huggingface/datasets README documents Hugging Face datasets installation, usage, and project features.", source_url: "https://github.com/huggingface/datasets/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:arrow documented: Hugging Face datasets documents processing datasets backed by the Apache Arrow format with zero-copy reads.", "source_url": "https://huggingface.co/docs/datasets/index", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official pyproject.toml manifest in the huggingface/datasets repository defines the Hugging Face datasets package build and metadata for version 5.2.0.", source_url: "https://github.com/huggingface/datasets/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "5.2.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official huggingface/datasets repository presents the Hugging Face datasets source code, documentation, and project history."
    source_url: "https://github.com/huggingface/datasets"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists filelock as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists numpy as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists pyarrow as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists dill as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists pandas as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists tqdm as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists xxhash as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists multiprocess as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists fsspec as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the huggingface/datasets repository lists huggingface-hub as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists packaging as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists pyyaml as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists torch as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists Pillow as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists tensorflow as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists jax as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists biopython as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists numba as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists decorator as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists joblib as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official pyproject.toml manifest in the huggingface/datasets repository lists pytest as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists pytest-xdist as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists aiohttp as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists faiss-cpu as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official setup.py manifest in the huggingface/datasets repository lists h5py as a Hugging Face datasets dependency."
    source_url: "https://github.com/huggingface/datasets/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official huggingface/datasets releases page publishes the 5.x release history used for tracked majors of Hugging Face datasets."
    source_url: "https://github.com/huggingface/datasets/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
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
