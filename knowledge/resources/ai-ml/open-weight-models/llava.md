---
schema_version: "2.0.0"
id: "tech:llava"
record_revision: 2
kind: "ai_model"
name: "LLaVA"
aliases: ["LLaVA-1.5"]
summary: "LLaVA-1.5 open-weight vision-language models (7B/13B, Vicuna backbones) aligning a CLIP vision encoder to an LLM, 4096-token context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "local-inference", "python", "gpu-inference"]
maintainer:
  name: "LLaVA Project (Haotian Liu)"
  type: "community"
  url: "https://github.com/haotian-liu/LLaVA"
links:
  official_site: null
  documentation: "https://docs.vllm.ai/en/stable/examples/generate/multimodal/"
  repository: "https://github.com/haotian-liu/LLaVA"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "llava-hf checkpoints are downloadable; underlying backbone weight terms may differ and your serving costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "LLaVA-1.5 reference checkpoints (7B/13B); later LLaVA-NeXT/OneVision lines track separately, pin exact checkpoint."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.2.0
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need downloadable vision-language weights for local image+text chat with a 4096-token context budget.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a reproducible CLIP-backbone VLM baseline to fine-tune or benchmark.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need long multi-image/video context or current SOTA VLM quality; newer VLM families supersede LLaVA-1.5.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot confirm backbone-weight terms for commercial use before shipping.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Reproducible open VLM checkpoints trade against ageing LLaVA-1.5 quality and per-backbone licence differences.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:clip", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LLaVA couples a CLIP vision encoder to its language backbone.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:blip", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Vision-language alternative covering captioning/VQA tasks beyond LLaVA chat.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {target_id: "tech:transformers", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Hugging Face Transformers provides model code for loading and running LLaVA checkpoints.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision, load safetensors where available, and review any remote code before enabling it."
evidence:
  - {"id": "ev-001", "claim": "llava-hf publishes LLaVA-1.5 checkpoints on Hugging Face, and the LLaVA project publishes its code on GitHub.", "source_url": "https://huggingface.co/llava-hf/llava-1.5-7b-hf", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The vLLM multimodal example serves llava-1.5-7b-hf with max_model_len=4096.", "source_url": "https://docs.vllm.ai/en/stable/examples/generate/multimodal/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official haotian-liu/LLaVA release v1.2.0 publishes LLaVA 1.2.0."
    source_url: "https://github.com/haotian-liu/LLaVA/releases/tag/v1.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.0"
    observed_at: "2026-12-15"
unknowns:
  - "Context window 4096 is the conservative LLaVA-1.5 length (Vicuna-v1.5 backbone); confirm per checkpoint before relying on it."
  - "max_output_tokens is recorded as 1024, a conservative generation budget after image tokens, not a reported architecture cap; verify per checkpoint."
  - "Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision."
spec:
  modality_in: ["text", "image"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 4096
  max_output_tokens: 1024
  parameter_count: "7B and 13B (LLaVA-1.5, Vicuna backbones)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["transformers", "huggingface", "vllm"]
  knowledge_cutoff: null
---

# LLaVA

## Overview
LLaVA-1.5 is an open-weight vision-language model family (7B/13B) that aligns a CLIP vision encoder to a Vicuna language backbone for image+text chat. The llava-hf LLaVA-1.5 checkpoints are served with a 4096-token maximum model length (for example in vLLM's multimodal example), recorded here as the conservative family context with a per-checkpoint confirmation note; image tokens count against it.

## When to use
- You need downloadable vision-language weights for local image+text chat with a 4096-token context budget.
- You want a reproducible CLIP-backbone VLM baseline to fine-tune or benchmark.

## When to avoid
- You need long multi-image/video context or current SOTA VLM quality; newer VLM families supersede LLaVA-1.5.
- You cannot confirm backbone-weight terms for commercial use before shipping.

## Installation and setup
Load one pinned LLaVA-1.5 checkpoint with Transformers:
```bash
pip install transformers torch pillow
```

## Configuration and usage
Load a pinned LLaVA-1.5 checkpoint and confirm its model length before prompting:
```python
from transformers import AutoProcessor, LlavaForConditionalGeneration

model_id = "llava-hf/llava-1.5-7b-hf"  # pin exact checkpoint/revision
processor = AutoProcessor.from_pretrained(model_id)
model = LlavaForConditionalGeneration.from_pretrained(model_id, device_map="auto")
print(processor.tokenizer.model_max_length)  # 4096 conservative LLaVA-1.5 context
```

## Limitations and trade-offs
- Image tokens (576 for LLaVA-1.5) consume the shared 4096 budget; multi-image prompts shrink text room quickly.
- LLaVA-1.5 quality/licence details trail newer VLMs and vary by backbone weights; benchmark and check terms per checkpoint.

## Security and trust
- Download checkpoints only from official llava-hf/project sources at pinned revisions and verify hashes.
- Only enable trust_remote_code for revisions you have reviewed; treat weights as local code execution.

## Version notes
- Checkpoint family is unversioned; pin size, backbone, revision, and processor settings together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LLaVA-1.5 7B (Hugging Face) | https://huggingface.co/llava-hf/llava-1.5-7b-hf | 2026-12-11 |
| `ev-002` | vLLM multimodal example | https://docs.vllm.ai/en/stable/examples/generate/multimodal/ | 2026-12-11 |

**Unknowns:** Context window 4096 is the conservative LLaVA-1.5 length (Vicuna-v1.5 backbone); confirm per checkpoint before relying on it. max_output_tokens is recorded as 1024, a conservative generation budget after image tokens, not a reported architecture cap; verify per checkpoint. Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision.
