---
schema_version: "2.0.0"
id: "tech:segment-anything"
record_revision: 2
kind: "library"
name: "Segment Anything"
aliases: ["SAM", "segment-anything-model"]
summary: "Apache-2.0 Meta research library for promptable image segmentation: point/box prompt SAM models that return masks for arbitrary objects."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "gpu-inference"]
maintainer:
  name: "Meta AI"
  type: "company"
  url: "https://ai.meta.com"
external_ids:
  github_repo: "facebookresearch/segment-anything"
links:
  official_site: "https://segment-anything.com"
  documentation: "https://github.com/facebookresearch/segment-anything/blob/HEAD/README.md"
  repository: "https://github.com/facebookresearch/segment-anything"
  changelog: "https://github.com/facebookresearch/segment-anything/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source code; checkpoint weights are downloadable separately under Meta's terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference SAM implementation (ViT encoders) with predictor API; checkpoints are downloaded separately."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '2.1'
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need interactive/promptable segmentation masks for arbitrary objects from points or boxes.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are building annotation, compositing, or dataset-labelling tools on top of SAM masks.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need class-labelled real-time detection; Ultralytics YOLO fits that workflow.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need video-object segmentation or mobile latency; SAM variants/assistant projects target those separately.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Zero-shot promptable masks trade against heavy ViT checkpoints and research-code ergonomics versus productised wrappers.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Segment Anything models are implemented in PyTorch and run through its predictor API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ultralytics", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Promptable mask generation instead of YOLO class-based instance segmentation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SAM pipelines commonly pair predictor masks with OpenCV image handling.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Pin checkpoint files by hash from Meta's official links; run research code in reviewed environments and validate image inputs."
evidence:
  - {"id": "ev-001", "claim": "The facebookresearch/segment-anything repository is Apache-2.0 licensed and presents SAM for promptable segmentation.", "source_url": "https://github.com/facebookresearch/segment-anything", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Segment Anything project page presents the SAM model and SA-1B dataset for image segmentation.", "source_url": "https://segment-anything.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "The facebookresearch/segment-anything LICENSE file states the Apache License 2.0 terms for the SAM code."
    source_url: "https://github.com/facebookresearch/segment-anything/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Checkpoint variants (vit_b/l/h) and download URLs are hosted outside PyPI; pin the exact checkpoint file and hash."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "GitHub"
  package_name: "segment-anything"
  install_command: "pip install git+https://github.com/facebookresearch/segment-anything.git"
  module_formats: ["python"]
  runtime_requirements: "Python with PyTorch and torchvision; checkpoint .pth downloaded separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Segment Anything

## Overview
Segment Anything (SAM) is Meta's promptable segmentation model and reference PyTorch implementation: give it points or boxes and it returns object masks without task-specific training. Teams use it for interactive annotation, dataset bootstrapping, and image editing pipelines where detection classes are not predefined.

## When to use
- You need interactive/promptable segmentation masks for arbitrary objects from points or boxes.
- You are building annotation, compositing, or dataset-labelling tools on top of SAM masks.

## When to avoid
- You need class-labelled real-time detection; Ultralytics YOLO fits that workflow.
- You need video-object segmentation or mobile latency; SAM variants/assistant projects target those separately.

## Installation and setup
Install from the GitHub repository and download a checkpoint (pin the file by hash):
```bash
pip install git+https://github.com/facebookresearch/segment-anything.git
```

## Configuration and usage
Predict a mask from a positive point prompt:
```python
import numpy as np
from PIL import Image
from segment_anything import SamPredictor, sam_model_registry

sam = sam_model_registry["vit_h"](checkpoint="sam_vit_h.pth")
predictor = SamPredictor(sam)
predictor.set_image(np.asarray(Image.open("scene.jpg")))
masks, scores, _ = predictor.predict(
    point_coords=np.array([[420, 310]]), point_labels=np.array([1]),
)
print(masks.shape, float(scores.max()))
```

## Limitations and trade-offs
- ViT-H checkpoints are large and slow on CPU; encoder cost dominates per-image prompting.
- Research-grade API: batching, serving, and tracking must be built around the predictor.

## Security and trust
- Load checkpoints only from official Meta links at pinned hashes; treat .pth as code-bearing in older flows.
- Sanitise prompt coordinates and image sizes from untrusted callers before inference.

## Version notes
- Reference implementation tracks upstream commits rather than frequent releases; pin the git revision plus checkpoint together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The facebookresearch/segment-anything repository is Apache-2.0 licensed and | https://github.com/facebookresearch/segment-anything | 2026-12-11 |
| `ev-002` | The Segment Anything project page | https://segment-anything.com | 2026-12-11 |

**Unknowns:** Checkpoint variants (vit_b/l/h) and download URLs are hosted outside PyPI; pin the exact checkpoint file and hash. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
