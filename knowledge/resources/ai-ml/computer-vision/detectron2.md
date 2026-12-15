---
schema_version: "2.0.0"
id: "tech:detectron2"
record_revision: 2
kind: "library"
name: "Detectron2"
aliases: []
summary: "Apache-2.0 FAIR Python library for object detection and segmentation research on PyTorch, now in maintenance maturity."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "self-hosted"]
maintainer:
  name: "Meta AI Research"
  type: "company"
  url: "https://ai.meta.com/research/"
external_ids:
  github_repo: "facebookresearch/detectron2"
  pypi_package: "detectron2"
  purl: "pkg:pypi/detectron2"
links:
  official_site: "https://detectron2.readthedocs.io"
  documentation: "https://detectron2.readthedocs.io/en/latest/"
  repository: "https://github.com/facebookresearch/detectron2"
  changelog: "https://github.com/facebookresearch/detectron2/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Maintenance-oriented maturity: upstream is stable rather than fast-moving; new projects often choose newer stacks. Pin carefully."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-02-07"
fit:
  use_when:
    - {"statement": "You need FAIR's research-grade detection/segmentation models and configs (Faster/Mask R-CNN family) on PyTorch.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are reproducing COCO-style research or extending existing Detectron2 codebases.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need actively-developed tooling and easy installs; upstream maturity is maintenance-oriented, not fast-moving.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a batteries-included production detector; Ultralytics is simpler for many applied cases.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Proven research models and configs trade against maintenance-mode upstream and older PyTorch-era assumptions.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Detectron2 models are implemented and trained on PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ultralytics", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Actively developed applied detection alternative to this research library.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Detectron2 installation requires Python 3.7 or higher."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin detectron2 with matching torch/CUDA builds, load only trusted checkpoints, and verify model-zoo weights by hash."
evidence:
  - {"id": "ev-001", "claim": "The facebookresearch/detectron2 repository is Apache-2.0 licensed and presents Detectron2 for detection/segmentation.", "source_url": "https://github.com/facebookresearch/detectron2", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Detectron2 documentation covers its model zoo, configs, and DefaultPredictor inference API.", "source_url": "https://detectron2.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official facebookresearch/detectron2 release v0.6 confirms latest stable version 0.6.", source_url: "https://github.com/facebookresearch/detectron2/releases/tag/v0.6", source_tier: "tier1_official_primary", version_scope: "0.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official facebookresearch/detectron2 releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/facebookresearch/detectron2/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Detectron2 INSTALL.md lists Python 3.7 or higher as a requirement on Linux or macOS."
    source_url: "https://github.com/facebookresearch/detectron2/blob/main/INSTALL.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Maintenance honesty: upstream Detectron2 is in maintenance-oriented maturity (stable, not fast-moving); verify torch/CUDA compatibility per pinned version before adopting for new work."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "detectron2"
  install_command: "pip install detectron2"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Linux with matching PyTorch/CUDA builds; source builds preferred on some platforms, pin the trio"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Detectron2

## Overview
Detectron2 is FAIR's PyTorch library for object detection and segmentation: model-zoo configs and pretrained weights for Faster R-CNN, Mask R-CNN, RetinaNet, and friends, plus the DefaultPredictor inference path. Its upstream maturity is maintenance-oriented — stable and widely depended on, but new feature work increasingly lands in other stacks, so pin versions deliberately.

## When to use
- You need FAIR's research-grade detection/segmentation models and configs (Faster/Mask R-CNN family) on PyTorch.
- You are reproducing COCO-style research or extending existing Detectron2 codebases.

## When to avoid
- You need actively-developed tooling and easy installs; upstream maturity is maintenance-oriented, not fast-moving.
- You want a batteries-included production detector; Ultralytics is simpler for many applied cases.

## Installation and setup
Install with a matching PyTorch/CUDA build (source install on some platforms):
```bash
pip install detectron2
```

## Configuration and usage
Run a model-zoo detector through DefaultPredictor:
```python
from detectron2 import model_zoo
from detectron2.config import get_cfg
from detectron2.engine import DefaultPredictor

cfg = get_cfg()
cfg.merge_from_file(model_zoo.get_config_file("COCO-Detection/faster_rcnn_R_50_FPN_3x.yaml"))
cfg.MODEL.WEIGHTS = model_zoo.get_checkpoint_url("COCO-Detection/faster_rcnn_R_50_FPN_3x.yaml")
predictor = DefaultPredictor(cfg)
outputs = predictor("image.jpg")["instances"]
print(outputs.pred_classes.shape)
```

## Limitations and trade-offs
- Maintenance-oriented upstream: expect compatibility work when moving PyTorch/CUDA majors, not new model features.
- Research-oriented APIs assume you handle data pipelines, deployment packaging, and evaluation yourself.

## Security and trust
- Load checkpoints only from trusted sources at pinned revisions; pickle-based weights are code-bearing.
- Pin the detectron2/torch/CUDA trio together; mismatched native builds are the common failure mode.

## Version notes
- Releases are versioned on GitHub/PyPI; pin detectron2 with torch and CUDA builds, and budget compatibility work on upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Detectron2 repository | https://github.com/facebookresearch/detectron2 | 2026-12-11 |
| `ev-002` | Detectron2 documentation | https://detectron2.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Maintenance honesty: upstream Detectron2 is in maintenance-oriented maturity (stable, not fast-moving); verify torch/CUDA compatibility per pinned version before adopting for new work. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
