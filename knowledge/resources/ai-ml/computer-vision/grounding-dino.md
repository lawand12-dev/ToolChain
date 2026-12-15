---
schema_version: "2.0.0"
id: "tech:grounding-dino"
record_revision: 2
kind: "library"
name: "Grounding DINO"
aliases: ["GroundingDINO"]
summary: "Apache-2.0 open-set object detector localizing objects from free-form text prompts with DETR-style architecture."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "gpu-inference"]
maintainer:
  name: "IDEA Research"
  type: "community"
  url: "https://github.com/IDEA-Research"
external_ids:
  github_repo: "IDEA-Research/GroundingDINO"
links:
  official_site: null
  documentation: https://arxiv.org/abs/2303.05499
  repository: "https://github.com/IDEA-Research/GroundingDINO"
  changelog: "https://github.com/IDEA-Research/GroundingDINO/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source detector free to self-host; checkpoints are downloadable from official releases."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-set text-prompted detection (Swin/GLIP-derived) with demo/Colab entry points; pin checkpoint + config."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.1.0-alpha2"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You need to localize objects described by free-form text rather than a fixed class list.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want open-vocabulary detection boxes to feed segmentation, tracking, or annotation tools.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need fast fixed-class real-time detection; Ultralytics YOLO fits that workflow.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot tune text/box thresholds per prompt; Grounding DINO scores need calibration.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Open-set text grounding trades against prompt/threshold tuning and heavier two-stage inference.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:ultralytics", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Fixed-class real-time detection alternative to open-set text-prompted grounding.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers also packages Grounding DINO checkpoints for hosted-style loading.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Grounding DINO model code runs on PyTorch checkpoints and inference pipelines.", "status": "verified", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin git revision, config, and checkpoint together; download weights only from official releases and verify hashes."
evidence:
  - {"id": "ev-001", "claim": "The IDEA-Research/GroundingDINO repository is Apache-2.0 licensed and presents open-set detection.", "source_url": "https://github.com/IDEA-Research/GroundingDINO", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Grounding DINO README documents installation, checkpoints, and text-prompted inference demos.", "source_url": "https://github.com/IDEA-Research/GroundingDINO#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official IDEA-Research/GroundingDINO release v0.1.0-alpha2 marks version 0.1.0-alpha2 of the model code.","source_url":"https://github.com/IDEA-Research/GroundingDINO/releases/tag/v0.1.0-alpha2","source_tier":"tier1_official_primary","version_scope":"0.1.0-alpha2","observed_at":"2026-12-15"}
  - id: "ev-004"
    claim: "Official GroundingDINO README documents installation, checkpoints, and text-prompted inference demos."
    source_url: "https://github.com/IDEA-Research/GroundingDINO/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Checkpoint variants (Swin-T/Swin-B) and matching config files must be pinned together; scores need per-prompt thresholds."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "GitHub"
  package_name: "grounding-dino"
  install_command: "pip install git+https://github.com/IDEA-Research/GroundingDINO.git"
  module_formats: ["python", "native"]
  runtime_requirements: "Python with PyTorch (CUDA recommended) and torchvision; checkpoint + matching config downloaded separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Grounding DINO

## Overview
Grounding DINO is IDEA Research's Apache-2.0 open-set object detector that localizes objects from free-form text prompts, combining a DETR-style detector with grounded language features. Teams use it when the target classes are not known ahead of time — prompt with text, get boxes with scores — then optionally feed boxes into segmentation or tracking pipelines.

## When to use
- You need to localize objects described by free-form text rather than a fixed class list.
- You want open-vocabulary detection boxes to feed segmentation, tracking, or annotation tools.

## When to avoid
- You need fast fixed-class real-time detection; Ultralytics YOLO fits that workflow.
- You cannot tune text/box thresholds per prompt; Grounding DINO scores need calibration.

## Installation and setup
Install from the pinned git revision (checkpoint downloaded separately):
```bash
pip install git+https://github.com/IDEA-Research/GroundingDINO.git
```

## Configuration and usage
Run the repository demo with a pinned config, checkpoint, and text prompt:
```bash
python demo/inference_on_image.py \
  -c <pinned-config.py> -p <pinned-checkpoint.pth> \
  -i scene.jpg -t "red car . traffic light ."
```

## Limitations and trade-offs
- Detection quality depends strongly on prompt phrasing and box/text thresholds; calibrate on your own images.
- Heavier than single-stage fixed-class detectors; Swin-B checkpoints are slow on CPU-only hosts.

## Security and trust
- Pin git revision, config, and checkpoint from official releases; verify checkpoint hashes before loading.
- Sanitize image inputs and prompt sizes from untrusted callers in services wrapping the demo.

## Version notes
- Releases are versioned on GitHub; pin code revision with config and checkpoint as one tested bundle.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Grounding DINO repository | https://github.com/IDEA-Research/GroundingDINO | 2026-12-11 |
| `ev-002` | Grounding DINO README | https://github.com/IDEA-Research/GroundingDINO#readme | 2026-12-11 |

**Unknowns:** Checkpoint variants (Swin-T/Swin-B) and matching config files must be pinned together; scores need per-prompt thresholds. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
