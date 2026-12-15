---
schema_version: "2.0.0"
id: "tech:diffusers"
record_revision: 2
kind: "library"
name: "Diffusers (Hugging Face)"
aliases: ["HF Diffusers"]
summary: "Apache-2.0 Hugging Face Python library for diffusion models (image/audio/video) with pipelines, schedulers, and training code."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "gpu-inference"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  context7_id: "/huggingface/diffusers"
  github_repo: "huggingface/diffusers"
  pypi_package: "diffusers"
  purl: "pkg:pypi/diffusers"
links:
  official_site: "https://huggingface.co/docs/diffusers"
  documentation: "https://huggingface.co/docs/diffusers/index"
  repository: "https://github.com/huggingface/diffusers"
  changelog: "https://github.com/huggingface/diffusers/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to self-host; individual checkpoints carry their own licences."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Standard diffusion-model toolkit (pipelines/schedulers/trainers) paired with Transformers text encoders and Hub checkpoints."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.43.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2022-05-30"
fit:
  use_when:
    - {"statement": "You need to run or fine-tune diffusion image/audio/video models locally with ready-made pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want Hub-hosted diffusion checkpoints behind a maintained Python inference/training API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need a hosted image API; provider APIs avoid self-hosting GPUs and pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot review per-checkpoint model licences, which differ from the library Apache-2.0 terms.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Unified diffusion pipelines trade against heavyweight dependencies and per-checkpoint licence review.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Diffusers pipelines compose with Transformers text encoders and Hub model tooling.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:stable-diffusion", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Diffusers provides canonical pipelines for Stable Diffusion family checkpoints.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:llvmlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Load only safetensors checkpoints from pinned revisions, review each model licence, and treat pickle weights as code."
evidence:
  - {"id": "ev-001", "claim": "The huggingface/diffusers repository is Apache-2.0 licensed and presents Diffusers for diffusion models.", "source_url": "https://github.com/huggingface/diffusers", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Diffusers documentation covers pipelines, schedulers, and inference/training workflows.", "source_url": "https://huggingface.co/docs/diffusers/index", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim": "Official huggingface/diffusers GitHub releases page lists \"v0.43.0 Latest\", confirming latest stable version 0.43.0.","source_url": "https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py","source_tier":"tier1_official_primary","version_scope":"0.43.0","observed_at": "2026-12-13"}
  - id: "ev-004"
    claim: "Official huggingface/diffusers GitHub release v0.43.0 confirms latest stable version 0.43.0 (accessed 2026-12-15)."
    source_url: "https://github.com/huggingface/diffusers/releases/tag/v0.43.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.43.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares importlib_metadata as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares filelock as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares huggingface-hub>=1.32.0,<3.0 as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares numpy as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares regex!=2019.12.17 as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares requests as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares safetensors>=0.8.0 as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares Pillow as a core dependency."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares urllib3<=2.0.0 under extra \"quality\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares ruff==0.9.10 under extra \"quality\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares accelerate>=0.31.0 under extra \"training\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares datasets under extra \"training\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares protobuf>=3.20.3 under extra \"training\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares Jinja2 under extra \"training\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares peft>=0.17.0 under extra \"training\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares GitPython<3.1.19 under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares librosa under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares llvmlite>=0.40.0 under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares numba>=0.57.0 under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares pytest under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares pytest-timeout under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares pytest-xdist under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares scipy under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares tiktoken>=0.7.0 under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: "Official huggingface/diffusers setup.py at tag v0.43.0 declares transformers>=4.41.2 under extra \"test\"."
    source_url: https://github.com/huggingface/diffusers/blob/v0.43.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Pipeline/scheduler APIs and checkpoint formats evolve across releases; pin diffusers with torch and the checkpoint revision."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "diffusers"
  install_command: "pip install diffusers transformers torch"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch (GPU recommended) and transformers for text encoders"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Diffusers (Hugging Face)

## Overview
Diffusers is Hugging Face's Python library for diffusion models across image, audio, and video: prebuilt pipelines (Stable Diffusion families, ControlNet, consistency models), interchangeable schedulers, and training utilities. It loads Hub checkpoints behind a small API, making local generation and fine-tuning the default path for most open diffusion releases.

## When to use
- You need to run or fine-tune diffusion image/audio/video models locally with ready-made pipelines.
- You want Hub-hosted diffusion checkpoints behind a maintained Python inference/training API.

## When to avoid
- You only need a hosted image API; provider APIs avoid self-hosting GPUs and pipelines.
- You cannot review per-checkpoint model licences, which differ from the library Apache-2.0 terms.

## Installation and setup
Install the wheel with its ML stack:
```bash
pip install diffusers transformers torch
```

## Configuration and usage
Generate an image with a pinned pipeline checkpoint:
```python
import torch
from diffusers import AutoPipelineForText2Image

pipe = AutoPipelineForText2Image.from_pretrained("pinned-model-id", torch_dtype=torch.float16).to("cuda")
print(pipe("a lighthouse at dawn", num_inference_steps=25).images[0].size)
```

## Limitations and trade-offs
- Heavyweight stack (torch + transformers + diffusers) and GPU memory demands for large pipelines.
- The library licence does not cover checkpoints; many carry custom or gated model terms.

## Security and trust
- Load only safetensors checkpoints from pinned revisions with reviewed licences/trust_remote_code settings.
- Treat downloaded pipeline code and weights as local code execution on your GPU hosts.

## Version notes
- Releases are versioned on GitHub/PyPI; pin diffusers with torch/transformers and the checkpoint revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Diffusers repository | https://github.com/huggingface/diffusers | 2026-12-11 |
| `ev-002` | Diffusers documentation | https://huggingface.co/docs/diffusers/index | 2026-12-11 |

**Unknowns:** Pipeline/scheduler APIs and checkpoint formats evolve across releases; pin diffusers with torch and the checkpoint revision. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
