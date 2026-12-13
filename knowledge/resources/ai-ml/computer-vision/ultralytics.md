---
schema_version: "2.0.0"
id: "tech:ultralytics"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"PyPI registry confirms ultralytics latest stable version 8.4.235 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ultralytics/json","source_tier":"tier2_registry_advisory","version_scope":"8.4.235","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/ultralytics/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/ultralytics/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: numpy>=1.23.0; platform_system != "Darwin" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: matplotlib>=3.3.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:opencv for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: opencv-python!=4.13.0.90,>=4.7.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: pillow>=7.1.2 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: requests>=2.23.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: torch>=1.8.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: psutil>=5.8.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: polars>=0.20.4 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: ipython; extra == "dev" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: pytest; extra == "dev" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: pytest-cov; extra == "dev" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: pytest-xdist>=3.0.0; extra == "dev" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: coverage[toml]; extra == "dev" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:onnx for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: onnx>=1.12.0; platform_system != "Darwin" and extra == "export-base" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:ultralytics: PyPI requires_dist of ultralytics: onnxruntime<1.20.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:openvino for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: openvino>=2024.0.0; extra == "export-openvino" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:ultralytics: PyPI requires_dist of ultralytics: packaging>=26.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: setuptools<81.0.0; python_version >= "3.9" and extra == "export-legacy-torch" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:tensorflow for tech:ultralytics: PyPI requires_dist of ultralytics: tensorflow<=2.19.0,>=2.0.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:h5py for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: h5py!=3.11.0; platform_machine == "aarch64" and extra == "export-tensorflow" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:ultralytics: PyPI requires_dist of ultralytics: scikit-learn>=1.3.2 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:ultralytics: PyPI requires_dist of ultralytics: typer<0.29.0 (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:shapely for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: shapely>=2.0.0; extra == "solutions" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:streamlit for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: streamlit>=1.51.0; python_version >= "3.10" and extra == "solutions" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:ultralytics: PyPI requires_dist of ultralytics@8.4.236: flask>=3.0.1; extra == "solutions" (source: https://pypi.org/pypi/ultralytics/json).'
    source_url: https://pypi.org/pypi/ultralytics/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
