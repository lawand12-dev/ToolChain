---
schema_version: "2.0.0"
id: "tech:stable-diffusion"
record_revision: 3
kind: "ai_model"
name: "Stable Diffusion"
aliases: []
summary: "Stability AI text-to-image latent diffusion family conditioned by a CLIP text encoder truncated at 77 tokens per prompt chunk."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "Stability AI"
  type: "company"
  url: "https://stability.ai"
external_ids:
  github_repo: "Stability-AI/stablediffusion"
links:
  official_site: "https://stability.ai"
  documentation: "https://platform.stability.ai/docs"
  repository: "https://github.com/Stability-AI/stablediffusion"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-CreativeML-Open-RAIL++-M
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Weights are downloadable under Stability/CreativeML Open RAIL terms per checkpoint; GPU infrastructure is separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Family spans SD 1.x/2.x/XL latent-diffusion checkpoints; pin one checkpoint and its licence text."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need local text-to-image (or image-to-image) generation you can run on your own GPU.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want downloadable diffusion weights inside pipelines such as Diffusers rather than a hosted image API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need long free-form text conditioning in one prompt; the CLIP encoder truncates at 77 tokens per chunk.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need text output; Stable Diffusion generates images, not language.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Open diffusion weights and local control trade against short CLIP prompt conditioning and per-checkpoint RAIL licences.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:flux", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Text-to-image diffusion alternative with T5 conditioning and a diffusion-transformer backbone.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Stable Diffusion model weights and model cards are distributed through Hugging Face Hub."
    status: "verified"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Stable Diffusion checkpoints run as PyTorch models in Diffusers-style pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision and read its licence (CreativeML Open RAIL or successor) before redistribution; load only trusted weights."
evidence:
  - {"id": "ev-001", "claim": "Hugging Face Diffusers documentation states the CLIP text encoders truncate prompts to the 77-token limit.", "source_url": "https://huggingface.co/docs/diffusers/api/pipelines/stable_diffusion/stable_diffusion_3", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Stability-AI/stablediffusion repository publishes Stable Diffusion code from Stability AI.", "source_url": "https://github.com/Stability-AI/stablediffusion", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Stability AI model card for stable-diffusion-xl-base-1.0 on Hugging Face states the model license and usage terms."
    source_url: "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "context_window_tokens=77 encodes ONLY the CLIP text-encoder limit (prompts truncate at 77 tokens per chunk); it is not an LLM context window."
  - "max_output_tokens=1 encodes one generated image per call; batch size, count, and resolution are pipeline settings, not token output."
  - "Licences vary by checkpoint (CreativeML Open RAIL-M and successors) and are not pinned to one SPDX identifier here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text", "image"]
  modality_out: ["image"]
  weights_availability: "open_weights"
  context_window_tokens: 77
  max_output_tokens: 1
  parameter_count: "Varies by release (SD 1.x UNet class to XL checkpoints); pin one checkpoint"
  tool_calling: false
  structured_outputs: false
  quantization_formats: []
  hosting_providers: ["pytorch"]
  knowledge_cutoff: null
---

# Stable Diffusion

## Overview
Stable Diffusion is Stability AI's latent-diffusion text-to-image family (1.x, 2.x, XL and successors): a CLIP text encoder conditions a U-Net denoiser in latent space. Two encodings in this record need honest reading: context_window_tokens=77 is the CLIP text-encoder truncation limit per prompt chunk (longer prompts are chunked or truncated), and max_output_tokens=1 means one image per generation call, with batch/count set by the pipeline.

## When to use
- You need local text-to-image (or image-to-image) generation you can run on your own GPU.
- You want downloadable diffusion weights inside pipelines such as Diffusers rather than a hosted image API.

## When to avoid
- You need long free-form text conditioning in one prompt; the CLIP encoder truncates at 77 tokens per chunk.
- You need text output; Stable Diffusion generates images, not language.

## Installation and setup
Run a pinned checkpoint through Diffusers on a CUDA GPU:
```bash
pip install diffusers transformers torch
```

## Configuration and usage
Generate one image from a short prompt (one output image per call):
```python
import torch
from diffusers import DiffusionPipeline

pipe = DiffusionPipeline.from_pretrained("stabilityai/stable-diffusion-xl-base-1.0", torch_dtype=torch.float16)
pipe = pipe.to("cuda")
image = pipe("a lighthouse on a cliff at dawn").images[0]
image.save("out.png")
```

## Limitations and trade-offs
- CLIP conditioning truncates at 77 tokens per chunk; detailed prompts need chunking, weighting, or concatenation techniques.
- Licence and safety terms differ per checkpoint (Open RAIL family); commercial use requires reading that checkpoint's licence.

## Security and trust
- Pin checkpoint revisions and verify hashes before loading weights into production pipelines.
- Generated-image use restrictions in the licence are your responsibility to enforce downstream.

## Version notes
- Model family is unversioned as a product; pin the exact checkpoint ID (for example an SDXL base) and revision at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Diffusers SD docs (CLIP 77 limit) | https://huggingface.co/docs/diffusers/api/pipelines/stable_diffusion/stable_diffusion_3 | 2026-12-11 |
| `ev-002` | Stable Diffusion repository | https://github.com/Stability-AI/stablediffusion | 2026-12-11 |

**Unknowns:** context_window_tokens=77 encodes ONLY the CLIP text-encoder limit (prompts truncate at 77 tokens per chunk); it is not an LLM context window. max_output_tokens=1 encodes one generated image per call; batch size, count, and resolution are pipeline settings, not token output. Licences vary by checkpoint (CreativeML Open RAIL-M and successors) and are not pinned to one SPDX identifier here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
