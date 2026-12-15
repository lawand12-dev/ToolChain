---
schema_version: "2.0.0"
id: "tech:clip"
record_revision: 2
kind: "library"
name: "CLIP (OpenAI)"
aliases: ["OpenAI CLIP"]
summary: "MIT OpenAI research code and models aligning images and text in a shared embedding space for zero-shot classification."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "embeddings", "gpu-inference"]
maintainer:
  name: "OpenAI"
  type: "company"
  url: "https://openai.com"
external_ids:
  github_repo: "openai/CLIP"
links:
  official_site: null
  documentation: "https://github.com/openai/CLIP/blob/main/README.md"
  repository: "https://github.com/openai/CLIP"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source research code free to self-host; downloaded checkpoints carry the repository terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Reference CLIP implementation (ViT/ResNet encoders); maintained mainly as research reference, wrappers use Transformers."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need zero-shot image classification or image-text embeddings from a reference implementation.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want to reproduce original CLIP checkpoints/encoders exactly rather than a reimplementation.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need production serving features; Transformers/OpenCLIP packaging is more ergonomic.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need object detection/localisation; CLIP gives global embeddings, not boxes.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Faithful reference encoders trade against research-code packaging and manual checkpoint handling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers provides packaged CLIPModels used when the reference code is not required.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:blip", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Vision-language alternative adding captioning/VQA tasks beyond CLIP embeddings.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "CLIP reference implementation loads pretrained encoders in PyTorch.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Install from the pinned git revision, download checkpoints only from official links, and pin encoder choice explicitly."
evidence:
  - {"id": "ev-001", "claim": "The openai/CLIP repository is MIT licensed and presents CLIP contrastive image-text pretraining.", "source_url": "https://github.com/openai/CLIP", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The CLIP repository README documents installing from git and loading pretrained encoders.", "source_url": "https://github.com/openai/CLIP#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official CLIP README presents CLIP with links to the blog post, paper and model card.", "source_url": "https://github.com/openai/CLIP/blob/main/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
unknowns:
  - "There is no versioned PyPI release for the reference code; pin the git revision and checkpoint URL together."
  - "Latest stable version is not asserted here; reference implementation is unversioned, pin revision at adoption time."
spec:
  package_ecosystem: "GitHub"
  package_name: "openai-clip"
  install_command: "pip install git+https://github.com/openai/CLIP.git"
  module_formats: ["python"]
  runtime_requirements: "Python with PyTorch/torchvision and Pillow; checkpoint downloaded separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# CLIP (OpenAI)

## Overview
CLIP is OpenAI's MIT-licensed research code and pretrained models aligning images and text in a shared embedding space, enabling zero-shot classification by comparing an image embedding against text-prompt embeddings. This record covers the reference implementation (ViT and ResNet encoders), installed honestly from git rather than a versioned PyPI release.

## When to use
- You need zero-shot image classification or image-text embeddings from a reference implementation.
- You want to reproduce original CLIP checkpoints/encoders exactly rather than a reimplementation.

## When to avoid
- You need production serving features; Transformers/OpenCLIP packaging is more ergonomic.
- You need object detection/localisation; CLIP gives global embeddings, not boxes.

## Installation and setup
There is no PyPI release; install the pinned git revision:
```bash
pip install git+https://github.com/openai/CLIP.git
```

## Configuration and usage
Score an image against text labels with a downloaded checkpoint:
```python
import clip
from PIL import Image

model, preprocess = clip.load("ViT-B/32")
image = preprocess(Image.open("scene.jpg")).unsqueeze(0)
text = clip.tokenize(["a photo of a cat", "a photo of a dog"])
print(model(image, text)[0].softmax(dim=-1))
```

## Limitations and trade-offs
- Reference packaging is research-grade: manual checkpoint URLs, no semantic releases, minimal serving helpers.
- Global embeddings suit classification/retrieval, not detection, segmentation, or caption generation.

## Security and trust
- Pin the git revision and download checkpoints only from official OpenAI links at known hashes.
- Treat downloaded .pt checkpoints as code-bearing artefacts in isolated environments.

## Version notes
- Unversioned research code; pin git revision, encoder name, and checkpoint together and re-benchmark on change.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CLIP repository | https://github.com/openai/CLIP | 2026-12-11 |
| `ev-002` | CLIP repository README | https://github.com/openai/CLIP#readme | 2026-12-11 |

**Unknowns:** There is no versioned PyPI release for the reference code; pin the git revision and checkpoint URL together. Latest stable version is not asserted here; reference implementation is unversioned, pin revision at adoption time.
