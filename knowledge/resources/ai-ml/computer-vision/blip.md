---
schema_version: "2.0.0"
id: "tech:blip"
record_revision: 2
kind: "library"
name: "BLIP"
aliases: ["BLIP (Salesforce)"]
summary: "Salesforce vision-language research library for image captioning, visual question answering, and image-text retrieval."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "gpu-inference", "embeddings"]
maintainer:
  name: "Salesforce"
  type: "company"
  url: "https://www.salesforce.com"
external_ids:
  github_repo: "salesforce/BLIP"
links:
  official_site: null
  documentation: "https://github.com/salesforce/BLIP/blob/main/README.md"
  repository: "https://github.com/salesforce/BLIP"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause research code free to self-host; individual checkpoints carry the repository terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Salesforce research code now in maintenance; packaged model classes are more commonly used via Transformers."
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
    - {"statement": "You need BLIP captioning, VQA, or retrieval research code with official checkpoints.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You must reproduce Salesforce BLIP/BLIP-2 experiments from the reference repository.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need actively developed vision-language features; maintained VLM stacks move faster.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need embeddings for classification; CLIP-style encoders are narrower and simpler.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Reference BLIP tasks trade against maintenance-mode research packaging and manual checkpoint handling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:clip", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Embeddings-only alternative when captioning/VQA generation is not needed.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers packages BlipForConditionalGeneration-style models for production use.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "BLIP reference code runs PyTorch models for captioning, VQA and retrieval.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the git revision, download checkpoints only from official links, and run research code in reviewed environments."
evidence:
  - {"id": "ev-001", "claim": "The salesforce/BLIP repository presents BLIP for vision-language pretraining under a BSD licence file.", "source_url": "https://github.com/salesforce/BLIP", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The BLIP repository README documents captioning, VQA, and retrieval demos with checkpoints.", "source_url": "https://github.com/salesforce/BLIP#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official BLIP README presents BLIP bootstrapping language-image pre-training and notes the repository is deprecated.", "source_url": "https://github.com/salesforce/BLIP/blob/main/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
unknowns:
  - "There is no official PyPI package named for BLIP (the PyPI 'blip' name is unrelated); clone the pinned git revision."
  - "Latest stable version is not asserted here; research code is unversioned, pin git revision and checkpoint together."
spec:
  package_ecosystem: "GitHub"
  package_name: "salesforce-blip"
  install_command: "git clone https://github.com/salesforce/BLIP.git"
  module_formats: ["python"]
  runtime_requirements: "Python with PyTorch and CUDA-style GPU recommended; checkpoints downloaded separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# BLIP

## Overview
BLIP is Salesforce's vision-language research library for bootstrapping image captioning, visual question answering, and image-text retrieval, including BLIP-2 components. The repository is now in maintenance mode: teams typically clone a pinned revision for official checkpoints/demos, or load packaged BLIP classes through Transformers for production work.

## When to use
- You need BLIP captioning, VQA, or retrieval research code with official checkpoints.
- You must reproduce Salesforce BLIP/BLIP-2 experiments from the reference repository.

## When to avoid
- You need actively developed vision-language features; maintained VLM stacks move faster.
- You only need embeddings for classification; CLIP-style encoders are narrower and simpler.

## Installation and setup
Clone the reference repository (no official PyPI package exists for BLIP):
```bash
git clone https://github.com/salesforce/BLIP.git
```

## Configuration and usage
Follow the repository demo for your task, loading a pinned checkpoint (captioning shown schematically):
```python
# Inside the cloned BLIP repo, use its caption demo entry point with a pinned checkpoint:
# python -m blip_caption --image <pinned-image> --checkpoint <pinned-checkpoint>
print("Use the repo demo for your pinned BLIP task/checkpoint")
```

## Limitations and trade-offs
- Maintenance-mode research code: no managed releases, API stability, or product packaging guarantees.
- Checkpoint/task coverage (BLIP vs BLIP-2, caption vs VQA vs retrieval) must be matched per demo.

## Security and trust
- Pin git revision and checkpoint hashes from official Salesforce links; treat .pth weights as code-bearing.
- Validate image inputs from untrusted sources before running demos in shared environments.

## Version notes
- Unversioned research code; pin git revision plus checkpoint together and expect to pin Transformers if you use packaged classes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BLIP repository | https://github.com/salesforce/BLIP | 2026-12-11 |
| `ev-002` | BLIP repository README | https://github.com/salesforce/BLIP#readme | 2026-12-11 |

**Unknowns:** There is no official PyPI package named for BLIP (the PyPI 'blip' name is unrelated); clone the pinned git revision. Latest stable version is not asserted here; research code is unversioned, pin git revision and checkpoint together.
