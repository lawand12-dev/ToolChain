---
schema_version: "2.0.0"
id: "tech:mmdetection"
record_revision: 2
kind: "library"
name: "MMDetection"
aliases: ["MMDet"]
summary: "Apache-2.0 OpenMMLab detection toolbox providing modular object-detection algorithms, models, and benchmarks on PyTorch."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "self-hosted"]
maintainer:
  name: "OpenMMLab"
  type: "foundation"
  url: "https://openmmlab.com"
external_ids:
  github_repo: "open-mmlab/mmdetection"
  pypi_package: "mmdet"
  purl: "pkg:pypi/mmdet"
links:
  official_site: "https://mmdetection.readthedocs.io"
  documentation: "https://mmdetection.readthedocs.io/en/latest/"
  repository: "https://github.com/open-mmlab/mmdetection"
  changelog: "https://github.com/open-mmlab/mmdetection/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolbox free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Modular OpenMMLab detection framework (MMDet 3.x APIs) on PyTorch/mmcv; pin the mmdet/mmcv/torch combination."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-11-08'
    - major: '2'
      status: unknown
      released_at: '2020-08-29'
    - major: '3'
      status: current
      released_at: '2023-04-06'
fit:
  use_when:
    - {"statement": "You need a modular detection toolbox with many algorithms/configs (MMDet 3.x) for research or custom detectors.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want OpenMMLab's composable registries to swap backbones, necks, heads, and losses.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You want the simplest production detector; Ultralytics or Detectron2 may be lower-friction.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot pin the mmdet/mmcv/torch version triangle this framework requires.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Huge algorithm/config coverage trades against OpenMMLab version-triangle pinning and framework complexity.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MMDetection models are implemented and trained on PyTorch with mmcv.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ultralytics", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Applied detection framework alternative to this modular research toolbox.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:prettytable
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin mmdet, mmcv, and torch together, load only trusted checkpoints, and verify downloaded weights by hash."
evidence:
  - {"id": "ev-001", "claim": "The open-mmlab/mmdetection repository is Apache-2.0 licensed and presents MMDetection as an object-detection toolbox.", "source_url": "https://github.com/open-mmlab/mmdetection", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MMDetection documentation covers its 3.x APIs, model zoo, and inference with init_detector.", "source_url": "https://mmdetection.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official open-mmlab/mmdetection release v3.3.0 confirms latest stable version 3.3.0.", source_url: "https://github.com/open-mmlab/mmdetection/releases/tag/v3.3.0", source_tier: "tier1_official_primary", version_scope: "3.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official open-mmlab/mmdetection releases page publishes the MMDetection release history used for tracked majors, including the 3.x line."
    source_url: "https://github.com/open-mmlab/mmdetection/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official open-mmlab/mmdetection requirements/runtime.txt at tag v3.3.0 declares matplotlib as a core dependency."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/runtime.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official open-mmlab/mmdetection requirements/runtime.txt at tag v3.3.0 declares numpy as a core dependency."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/runtime.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official open-mmlab/mmdetection requirements/runtime.txt at tag v3.3.0 declares scipy as a core dependency."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/runtime.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official open-mmlab/mmdetection requirements/runtime.txt at tag v3.3.0 declares shapely as a core dependency."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/runtime.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official open-mmlab/mmdetection requirements/runtime.txt at tag v3.3.0 declares tqdm as a core dependency."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/runtime.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official open-mmlab/mmdetection requirements/build.txt at tag v3.3.0 declares cython."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/build.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official open-mmlab/mmdetection requirements/optional.txt at tag v3.3.0 declares scikit-learn."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/optional.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official open-mmlab/mmdetection requirements/multimodal.txt at tag v3.3.0 declares nltk."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/multimodal.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official open-mmlab/mmdetection requirements/multimodal.txt at tag v3.3.0 declares transformers."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/multimodal.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official open-mmlab/mmdetection requirements/tests.txt at tag v3.3.0 declares onnx==1.7.0."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official open-mmlab/mmdetection requirements/tests.txt at tag v3.3.0 declares onnxruntime>=1.8.0."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official open-mmlab/mmdetection requirements/tests.txt at tag v3.3.0 declares prettytable."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official open-mmlab/mmdetection requirements/tests.txt at tag v3.3.0 declares protobuf<=3.20.1."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official open-mmlab/mmdetection requirements/tests.txt at tag v3.3.0 declares psutil."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official open-mmlab/mmdetection requirements/tests.txt at tag v3.3.0 declares pytest."
    source_url: "https://github.com/open-mmlab/mmdetection/blob/v3.3.0/requirements/tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.0"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official open-mmlab/mmdetection releases page lists MMDetection releases with their publication dates."
    source_url: "https://github.com/open-mmlab/mmdetection/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "The mmdet/mmcv/torch compatibility triangle is strict; pin all three (plus CUDA) from one tested combination per release."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "mmdet"
  install_command: "pip install mmdet"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with matching mmcv and PyTorch/CUDA builds; pin the mmdet/mmcv/torch trio"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# MMDetection

## Overview
MMDetection is OpenMMLab's modular object-detection toolbox: a registry-driven framework (MMDet 3.x) implementing many detectors, backbones, and training recipes on PyTorch/mmcv, with a large model zoo and benchmark configs. It suits research and custom-detector work where swapping components matters more than minimal install friction.

## When to use
- You need a modular detection toolbox with many algorithms/configs (MMDet 3.x) for research or custom detectors.
- You want OpenMMLab's composable registries to swap backbones, necks, heads, and losses.

## When to avoid
- You want the simplest production detector; Ultralytics or Detectron2 may be lower-friction.
- You cannot pin the mmdet/mmcv/torch version triangle this framework requires.

## Installation and setup
Install mmdet with its matching mmcv/PyTorch builds:
```bash
pip install mmdet
```

## Configuration and usage
Load a detector config/checkpoint and run inference (3.x API):
```python
from mmdet.apis import init_detector, inference_detector

model = init_detector("path/to/config.py", "path/to/checkpoint.pth", device="cuda")
result = inference_detector(model, "image.jpg")
print(type(result))
```

## Limitations and trade-offs
- Version-triangle pinning (mmdet/mmcv/torch) is the main operational tax; upgrades are coordinated, not casual.
- Framework surface is large; teams new to OpenMMLab conventions face a learning curve before first custom model.

## Security and trust
- Load checkpoints only from trusted sources at pinned revisions; verify hashes for downloaded weights.
- Pin the full native stack; silently mismatched wheels are both a stability and supply-chain risk.

## Version notes
- Releases are versioned on GitHub/PyPI; pin mmdet with mmcv, torch, and CUDA as one tested combination.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MMDetection repository | https://github.com/open-mmlab/mmdetection | 2026-12-11 |
| `ev-002` | MMDetection documentation | https://mmdetection.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** The mmdet/mmcv/torch compatibility triangle is strict; pin all three (plus CUDA) from one tested combination per release. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
