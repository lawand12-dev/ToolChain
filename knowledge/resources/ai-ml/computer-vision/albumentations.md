---
schema_version: "2.0.0"
id: "tech:albumentations"
record_revision: 1
kind: "library"
name: "Albumentations"
aliases: []
summary: "MIT Python library for fast image/video data augmentation with composable transforms for training pipelines."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "self-hosted", "performance"]
maintainer:
  name: "Albumentations Team"
  type: "community"
  url: "https://github.com/albumentations-team"
external_ids:
  github_repo: "albumentations-team/albumentations"
  pypi_package: "albumentations"
  purl: "pkg:pypi/albumentations"
links:
  official_site: "https://albumentations.ai"
  documentation: "https://albumentations.ai/docs/"
  repository: "https://github.com/albumentations-team/albumentations"
  changelog: "https://github.com/albumentations-team/albumentations/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to use in training pipelines; your compute is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Composable augmentation pipelines (image/mask/bboxes/keypoints) optimized for training dataloaders."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.8"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2025-01-08"}]
fit:
  use_when:
    - {"statement": "You train image models and need fast, composable augmentation for images, masks, boxes, or keypoints.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want augmentation in the dataloader that stays consistent across targets under random parameters.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need inference preprocessing; plain OpenCV/Pillow resize-normalize is simpler.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your transforms are exotic 3D/medical operations the library does not cover well.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Rich composable augmentation semantics trade against learning its target/bbox parameter model.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Albumentations builds on OpenCV-class image arrays/operations in training pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Augmented samples feed PyTorch Dataset/DataLoader training loops.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "gpu_compute"]
  trust_notes: "Treat training images/labels as untrusted input, pin albumentations with your DL stack, and seed pipelines for reproducibility."
evidence:
  - {"id": "ev-001", "claim": "The albumentations-team/albumentations repository is MIT licensed and presents the augmentation library.", "source_url": "https://github.com/albumentations-team/albumentations", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Albumentations documentation covers composing transforms for images and additional targets.", "source_url": "https://albumentations.ai/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms albumentations latest stable version 2.0.8 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/albumentations/json","source_tier":"tier2_registry_advisory","version_scope":"2.0.8","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/albumentations/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: numpy>=1.24.4 (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: scipy>=1.10.0 (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: PyYAML (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: pydantic>=2.9.2 (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: huggingface-hub; extra == "hub" (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: torch; extra == "pytorch" (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:albumentations: PyPI requires_dist of albumentations@2.0.8: pillow; extra == "text" (source: https://pypi.org/pypi/albumentations/json).'
    source_url: https://pypi.org/pypi/albumentations/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Transform/bbox APIs evolve across majors; pin albumentations and snapshot example pipelines as regression tests."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "albumentations"
  install_command: "pip install albumentations"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with numpy/opencv dependencies from the wheel; pin with PyTorch/TensorFlow if integrating"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Albumentations

## Overview
Albumentations is a fast Python library for image augmentation in training pipelines: composable transforms apply the same random parameters consistently to images, masks, bounding boxes, keypoints, and video frames. Teams use it inside PyTorch/TensorFlow dataloaders to get heavy augmentation without hand-writing per-target geometry code.

## When to use
- You train image models and need fast, composable augmentation for images, masks, boxes, or keypoints.
- You want augmentation in the dataloader that stays consistent across targets under random parameters.

## When to avoid
- You only need inference preprocessing; plain OpenCV/Pillow resize-normalize is simpler.
- Your transforms are exotic 3D/medical operations the library does not cover well.

## Installation and setup
Install the PyPI wheel:
```bash
pip install albumentations
```

## Configuration and usage
Compose a training transform and apply it to image+mask jointly:
```python
import albumentations as A

transform = A.Compose([A.HorizontalFlip(p=0.5), A.RandomBrightnessContrast(p=0.5)])
out = transform(image=img, mask=mask)
print(out["image"].shape, out["mask"].shape)
```

## Limitations and trade-offs
- The bbox/keypoint parameter model has a learning curve; misconfigured formats silently corrupt labels.
- Augmentation runs on CPU dataloader workers; oversized pipelines can starve GPUs without enough workers.

## Security and trust
- Treat dataset images/labels as untrusted input and bound sizes in loaders.
- Pin albumentations with numpy/opencv versions and seed transforms for reproducible runs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin albumentations and keep golden transform examples in tests.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Albumentations repository | https://github.com/albumentations-team/albumentations | 2026-12-11 |
| `ev-002` | Albumentations documentation | https://albumentations.ai/docs/ | 2026-12-11 |

**Unknowns:** Transform/bbox APIs evolve across majors; pin albumentations and snapshot example pipelines as regression tests. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
