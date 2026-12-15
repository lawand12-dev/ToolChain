---
schema_version: "2.0.0"
id: "tech:safetensors"
record_revision: 3
kind: "library"
name: "safetensors"
aliases: []
summary: "Library for safely saving and loading tensors, with NumPy and PyTorch bindings shown in its PyPI description examples."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "safetensors", github_repo: "huggingface/safetensors"}
links:
  official_site: null
  documentation: https://huggingface.co/docs/safetensors
  repository: "https://github.com/huggingface/safetensors"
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
  note: "Listed on the PyPI registry at version 0.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-09-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Library for safely saving and loading tensors, with NumPy and PyTorch bindings shown in its PyPI description examples."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:huggingface-hub
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:jax
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:mlx
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:paddlepaddle
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:tensorflow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:pytorch
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official huggingface/safetensors LICENSE at v0.8.0 states Apache-2.0 license terms.", source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.8.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official huggingface/safetensors releases page publishes versioned releases and release activity for safetensors.", source_url: "https://github.com/huggingface/safetensors/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares the safetensors package.", source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official huggingface/safetensors releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/huggingface/safetensors/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official huggingface/safetensors repository contains the safetensors source code and project documentation."
    source_url: "https://github.com/huggingface/safetensors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares huggingface_hub as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares jax as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares mlx as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares numpy as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares paddlepaddle as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares tensorflow as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official huggingface/safetensors bindings/python/pyproject.toml at v0.8.0 declares torch as a dependency of safetensors@0.8.0."
    source_url: "https://github.com/huggingface/safetensors/blob/v0.8.0/bindings/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "safetensors"
  install_command: "pip install safetensors"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: safetensors
  type: company
  url: https://github.com/safetensors
---

# safetensors

## Overview
Library for safely saving and loading tensors, with NumPy and PyTorch bindings shown in its PyPI description examples.

## When to use
- You are working on a pypi project and need: Library for safely saving and loading tensors, with NumPy and PyTorch bindings shown in its PyPI description examples.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install safetensors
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
- Latest stable recorded at creation: 0.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists safetensors version 0.8.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/safetensors/json | 2026-12-12 |
| `ev-002` | Demand evidence: 94,508,574 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/safetensors | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
