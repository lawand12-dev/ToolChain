---
schema_version: "2.0.0"
id: "tech:bloom"
record_revision: 2
kind: "ai_model"
name: "BLOOM"
aliases: ["BigScience BLOOM", "bloom-176b"]
summary: "BigScience 176B-parameter multilingual and multitask language model trained on ROOTS, released for research-oriented self-hosting under a usage-based licence."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "local-inference"]
maintainer:
  name: "BigScience"
  type: "community"
  url: "https://bigscience.ai"
links:
  official_site: "https://bigscience.ai"
  documentation: "https://huggingface.co/docs/transformers/model_doc/bloom"
  repository: "https://huggingface.co/bigscience/bloom"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-BigScience-BLOOM-RAIL-1.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Weights are downloadable for self-hosting under the BLOOM RAIL licence; GPU or hosted-inference costs are separate."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Research release from the BigScience collaboration; use smaller bloom checkpoints for local experimentation."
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
    - {"statement": "You want a large multilingual base model for research, evaluation, or fine-tuning experiments you self-host.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a historically important open multilingual LM baseline for comparison studies.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a modern instruction-tuned chat model with tool calling and long context out of the box.", "evidence_ids": ["ev-001"]}
    - {"statement": "You lack multi-GPU capacity for the 176B checkpoint and cannot use a smaller bloom variant.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Multilingual breadth and research transparency trade against an ageing 2048-token context and base-model (non-chat) behaviour.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hugging Face Transformers loads BLOOM checkpoints for generation and fine-tuning.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "vLLM can serve BLOOM-family checkpoints where the serving version supports the architecture.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {target_id: "tech:huggingface", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "BLOOM checkpoints and their model card are published on Hugging Face Hub.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Download safetensors weights pinned to a revision; the 176B checkpoint needs substantial GPU memory and its RAIL terms restrict certain uses."
evidence:
  - {"id": "ev-001", "claim": "BigScience BLOOM model card describes a 176B multilingual multitask model trained on ROOTS with a 2048-token context.", "source_url": "https://huggingface.co/bigscience/bloom", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face Transformers documentation describes the BLOOM model architecture and loading for generation.", "source_url": "https://huggingface.co/docs/transformers/model_doc/bloom", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official BigScience BLOOM model-card README metadata declares the bigscience-bloom-rail-1.0 license."
    source_url: "https://huggingface.co/bigscience/bloom/raw/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "BLOOM is released under the BigScience RAIL licence, which is not an SPDX licence; spdx is left null rather than inventing a code (see model card)."
  - "max_output_tokens is set conservatively equal to the 2048-token context window; BLOOM base checkpoints have no separate documented API output cap."
  - "Context window 2048 is the documented trained context; longer-context behaviour was not asserted."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 2048
  max_output_tokens: 2048
  parameter_count: "176B (bloom); smaller variants down to 560M"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["transformers", "vllm (where supported)"]
  knowledge_cutoff: null
---

# BLOOM

## Overview
BLOOM is BigScience's 176B-parameter autoregressive language model trained on the multilingual and multitask ROOTS corpus. It is a base (pre-trained) model aimed at research and fine-tuning rather than an instruction-tuned chat product, and its weights are distributed with Responsible AI License (RAIL) use restrictions.

## When to use
- Research and evaluation of a large multilingual base model, including bias and capability studies.
- Fine-tuning experiments where a permissive-ish open multilingual base is needed under RAIL terms.

## When to avoid
- Production chat features that expect instruction following, tool calling, or long context without extra fine-tuning.
- Single-GPU local use of the full 176B checkpoint (use a small bloom variant or another model family).

## Installation and setup
Install Transformers and a DL framework, then load a checkpoint. Use a small variant such as bloom-560m for a local smoke test:
```bash
pip install transformers torch
```

## Configuration and usage
Load a small BLOOM checkpoint through a text-generation pipeline as a smoke test (the 176B model needs a multi-GPU setup):
```python
from transformers import pipeline

gen = pipeline("text-generation", model="bigscience/bloom-560m")
out = gen("The capital of France is", max_new_tokens=20, do_sample=False)
print(out[0]["generated_text"])
```

## Limitations and trade-offs
- Base model: expect completion behaviour, not chat-assistant behaviour, until you fine-tune and template prompts yourself.
- 2048-token context and RAIL use restrictions limit both prompt length and permitted downstream uses.

## Security and trust
- Pin the exact Hugging Face revision and prefer safetensors weights; never load untrusted pickle checkpoints.
- Review the RAIL licence terms for your intended use before any commercial deployment.

## Version notes
- Checkpoint family is unversioned as a product; pin an exact model revision (for example a bloom-560m or bloom commit SHA) at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BLOOM model card | https://huggingface.co/bigscience/bloom | 2026-12-11 |
| `ev-002` | Transformers BLOOM docs | https://huggingface.co/docs/transformers/model_doc/bloom | 2026-12-11 |

**Unknowns:** BLOOM is released under the BigScience RAIL licence, which is not an SPDX licence; spdx is left null rather than inventing a code (see model card). max_output_tokens is set conservatively equal to the 2048-token context window; BLOOM base checkpoints have no separate documented API output cap. Context window 2048 is the documented trained context; longer-context behaviour was not asserted. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
