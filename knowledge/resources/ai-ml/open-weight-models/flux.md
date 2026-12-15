---
schema_version: "2.0.0"
id: "tech:flux"
record_revision: 2
kind: "ai_model"
name: "FLUX (Black Forest Labs)"
aliases: ["FLUX.1"]
summary: "Black Forest Labs text-to-image diffusion-transformer family conditioned on T5/CLIP encoders; one prompt yields one image."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "Black Forest Labs"
  type: "company"
  url: "https://blackforestlabs.ai"
links:
  official_site: "https://blackforestlabs.ai"
  documentation: "https://huggingface.co/black-forest-labs/FLUX.1-dev"
  repository: "https://github.com/black-forest-labs/flux"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Weights are downloadable under Black Forest Labs' per-checkpoint FLUX licence terms; hosted API use is billed separately."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "FLUX.1 dev/schnell-class diffusion-transformer checkpoints; pin one checkpoint and read its licence."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You need high-quality local text-to-image generation from a diffusion-transformer model you can self-host.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want stronger prompt adherence than CLIP-only diffusion pipelines typically provide.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need commercial use of dev weights without reviewing the FLUX licence for that checkpoint.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need text output or guaranteed long-prompt conditioning; FLUX is an image model with encoder-specific limits.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Rectified-flow transformer quality and T5 conditioning trade against large GPU footprints and per-checkpoint licensing.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:stable-diffusion", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Earlier latent-diffusion U-Net family conditioned only by CLIP text encoders.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "FLUX checkpoints run as PyTorch models in Diffusers-style pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:huggingface", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Black Forest Labs publishes FLUX checkpoints through Hugging Face model cards and repositories.", "status": "verified", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact FLUX checkpoint revision and read its licence before commercial use; load only trusted weights."
evidence:
  - {"id": "ev-001", "claim": "Black Forest Labs publishes the FLUX.1-dev checkpoint and card on Hugging Face.", "source_url": "https://huggingface.co/black-forest-labs/FLUX.1-dev", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face Diffusers documentation covers the FLUX pipeline and its text encoders.", "source_url": "https://huggingface.co/docs/diffusers/api/pipelines/stable_diffusion/flux", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Black Forest Labs presents the FLUX image model family on its official site, released under proprietary FLUX licence terms."
    source_url: "https://blackforestlabs.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "context_window_tokens=77 is a conservative encoding, NOT FLUX's total conditioning: CLIP pooling is 77-limited, T5 carries up to 512 tokens (256 on schnell)."
  - "max_output_tokens=1 encodes one image per call; batch, count, and resolution are pipeline settings, not token output."
  - "Licence varies by checkpoint (FLUX non-commercial/dev terms vs hosted API terms) and is not pinned to one SPDX identifier here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text", "image"]
  modality_out: ["image"]
  weights_availability: "open_weights"
  context_window_tokens: 77
  max_output_tokens: 1
  parameter_count: "12B-class FLUX.1 transformer (dev/schnell); pin one checkpoint"
  tool_calling: false
  structured_outputs: false
  quantization_formats: []
  hosting_providers: ["pytorch", "huggingface"]
  knowledge_cutoff: null
---

# FLUX (Black Forest Labs)

## Overview
FLUX is Black Forest Labs' text-to-image family built on a rectified-flow diffusion transformer conditioned by T5 (dense per-token embeddings) plus pooled CLIP features. Honest encoding for this record: context_window_tokens=77 is deliberately conservative (it reflects only the CLIP-side limit, while the T5 encoder can carry up to 512 tokens, 256 on schnell), and max_output_tokens=1 means one image per generation call, not a token budget.

## When to use
- You need high-quality local text-to-image generation from a diffusion-transformer model you can self-host.
- You want stronger prompt adherence than CLIP-only diffusion pipelines typically provide.

## When to avoid
- You need commercial use of dev weights without reviewing the FLUX licence for that checkpoint.
- You need text output or guaranteed long-prompt conditioning; FLUX is an image model with encoder-specific limits.

## Installation and setup
Run a pinned FLUX checkpoint through Diffusers on a CUDA GPU:
```bash
pip install diffusers transformers torch
```

## Configuration and usage
Generate one image from a prompt (one output image per call):
```python
import torch
from diffusers import FluxPipeline

pipe = FluxPipeline.from_pretrained("black-forest-labs/FLUX.1-schnell", torch_dtype=torch.bfloat16)
pipe = pipe.to("cuda")
image = pipe("a red fox in falling snow, photorealistic").images[0]
image.save("out.png")
```

## Limitations and trade-offs
- Conditioning length depends on encoder path (CLIP pooled vs T5 dense); the 77 recorded here understates total prompt capacity by design.
- Dev-checkpoint licences restrict some commercial use; the hosted API has separate terms and pricing.

## Security and trust
- Pin checkpoint revisions and verify hashes; treat downloaded weights as untrusted until verified.
- Read the exact FLUX licence for your checkpoint before any commercial deployment.

## Version notes
- Model family is unversioned as a product; pin the exact checkpoint ID (dev/schnell/pro class) and revision at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FLUX.1-dev model card | https://huggingface.co/black-forest-labs/FLUX.1-dev | 2026-12-11 |
| `ev-002` | Diffusers FLUX pipeline docs | https://huggingface.co/docs/diffusers/api/pipelines/stable_diffusion/flux | 2026-12-11 |

**Unknowns:** context_window_tokens=77 is a conservative encoding, NOT FLUX's total conditioning: CLIP pooling is 77-limited, T5 carries up to 512 tokens (256 on schnell). max_output_tokens=1 encodes one image per call; batch, count, and resolution are pipeline settings, not token output. Licence varies by checkpoint (FLUX non-commercial/dev terms vs hosted API terms) and is not pinned to one SPDX identifier here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
