---
schema_version: "2.0.0"
id: "tech:ultralytics"
record_revision: 2
kind: "library"
name: "Ultralytics"
aliases: ["Ultralytics YOLO", "YOLO (Ultralytics)"]
summary: "AGPL-3.0 Python YOLO library for training, validating, and deploying real-time object detection, segmentation, pose, and classification models."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "gpu-inference", "local-inference", "gpl"]
maintainer:
  name: "Ultralytics"
  type: "company"
  url: "https://www.ultralytics.com"
external_ids:
  github_repo: "ultralytics/ultralytics"
  pypi_package: "ultralytics"
  purl: "pkg:pypi/ultralytics"
  context7_id: "/ultralytics/ultralytics"
links:
  official_site: "https://www.ultralytics.com"
  documentation: "https://docs.ultralytics.com/"
  repository: "https://github.com/ultralytics/ultralytics"
  changelog: "https://github.com/ultralytics/ultralytics/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0 open-source library (commercial licences available from Ultralytics); GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "PyTorch-based YOLO family with one-line train/predict/export flows and automatic weight downloads."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.4.235"
  tracked_majors: [{"major": "8", "status": "current", "released_at": "2023-01-10"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need pretrained YOLO detection/segmentation/pose models with minimal glue code in Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are training or fine-tuning a real-time detector and want integrated validation and export.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your licence cannot accept AGPL-3.0 copyleft for distributed/networked use without a commercial licence.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need interactive segmentation; Segment Anything fits promptable-mask workflows better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Best-in-class ease of use for YOLO workflows trades against AGPL obligations and PyTorch-coupled releases.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ultralytics YOLO models are implemented and trained in PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ultralytics uses OpenCV-style image handling across predict/train pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:segment-anything", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Promptable segmentation alternative to YOLO's class-based segmentation models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:opencv
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:openvino
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:tensorflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:streamlit
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Review AGPL-3.0 obligations (including network use) or hold a commercial licence before production deployment; pin weight files by hash."
evidence:
  - {"id": "ev-001", "claim": "The ultralytics/ultralytics repository is AGPL-3.0 licensed and describes YOLO models for detection, segmentation, and pose estimation.", "source_url": "https://github.com/ultralytics/ultralytics", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Ultralytics documentation covers training, prediction, validation, and export workflows for YOLO models.", "source_url": "https://docs.ultralytics.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official ultralytics/ultralytics release v8.4.235 confirms version 8.4.235.", source_url: "https://github.com/ultralytics/ultralytics/releases/tag/v8.4.235", source_tier: "tier1_official_primary", version_scope: "8.4.235", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official ultralytics/ultralytics releases page publishes the 8.x release history used for tracked majors.", source_url: "https://github.com/ultralytics/ultralytics/releases", source_tier: "tier1_official_primary", version_scope: "8.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official ultralytics/ultralytics releases page publishes the 8.x release history used for tracked majors.", source_url: "https://github.com/ultralytics/ultralytics/releases", source_tier: "tier1_official_primary", version_scope: "8.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares numpy for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares matplotlib for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares opencv-python for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares pillow for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares requests for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares torch for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares psutil for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares polars for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares ipython for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares pytest for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares pytest-cov for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares pytest-xdist for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares coverage[toml] for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares onnx for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares onnxruntime for ultralytics@8.4.235."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares openvino for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares packaging for ultralytics@8.4.235."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares setuptools for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares tensorflow for ultralytics@8.4.235."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares h5py for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares scikit-learn for ultralytics@8.4.235."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares typer for ultralytics@8.4.235."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares shapely for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares streamlit for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official ultralytics/ultralytics pyproject.toml at v8.4.235 declares flask for ultralytics@8.4.236."
    source_url: "https://github.com/ultralytics/ultralytics/blob/v8.4.235/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model names, task heads, and export formats rotate across YOLO releases; pin the package and weights file together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "ultralytics"
  install_command: "pip install ultralytics"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch (CPU or CUDA wheel) and OpenCV; weights download on first use"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Ultralytics

## Overview
Ultralytics is the Python library behind the modern YOLO family: pretrained detection, instance segmentation, pose, classification, and OBB models with unified train/validate/predict/export APIs on PyTorch. It favours ergonomics (one-line predictions, automatic weight downloads, many export targets) over framework neutrality.

## When to use
- You need pretrained YOLO detection/segmentation/pose models with minimal glue code in Python.
- You are training or fine-tuning a real-time detector and want integrated validation and export.

## When to avoid
- Your licence cannot accept AGPL-3.0 copyleft for distributed/networked use without a commercial licence.
- You need interactive segmentation; Segment Anything fits promptable-mask workflows better.

## Installation and setup
Install with a matching PyTorch build; weights download automatically on first prediction:
```bash
pip install ultralytics
```

## Configuration and usage
Run a pretrained detector and inspect boxes per image:
```python
from ultralytics import YOLO

model = YOLO("yolov8n.pt")  # pinned weights file for your task
results = model.predict("street.jpg", conf=0.25)
for box in results[0].boxes:
    print(box.cls.item(), float(box.conf.item()), box.xyxy.tolist())
```

## Limitations and trade-offs
- AGPL-3.0 licensing is the main adoption gate for closed-source/networked products.
- Automatic weight downloads must be pinned/vendored for reproducible offline deployments.

## Security and trust
- Decide AGPL vs commercial licensing before shipping; record licence evidence in your SBOM.
- Pin .pt weights by hash and run inference on untrusted images inside your sandbox.

## Version notes
- Releases are versioned on GitHub/PyPI; pin the ultralytics package, torch build, and weights file as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ultralytics/ultralytics repository is AGPL-3.0 licensed and | https://github.com/ultralytics/ultralytics | 2026-12-11 |
| `ev-002` | Ultralytics documentation | https://docs.ultralytics.com/ | 2026-12-11 |

**Unknowns:** Model names, task heads, and export formats rotate across YOLO releases; pin the package and weights file together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
