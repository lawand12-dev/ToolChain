---
schema_version: "2.0.0"
id: "tech:codegemma"
record_revision: 2
kind: "ai_model"
name: "CodeGemma"
aliases: ["CodeGemma 2B", "CodeGemma 7B"]
summary: "Google CodeGemma open-weight code models (2B/7B) fine-tuned from Gemma for code completion and chat, with 8192-token context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "local-inference", "python", "quantization"]
maintainer:
  name: "Google DeepMind"
  type: "company"
  url: "https://deepmind.google"
links:
  official_site: "https://huggingface.co/google/codegemma-7b"
  documentation: "https://developers.googleblog.com/en/gemma-explained-overview-gemma-model-family-architectures/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-Gemma-Terms-of-Use
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Downloadable weights under the Gemma Terms of Use; your GPU/cloud serving costs are separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Fine-tuned Gemma code checkpoints (completion and instruction variants, 2B/7B); pin exact variant and revision."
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
    - {"statement": "You need downloadable code-completion/chat weights derived from Gemma for self-hosted inference.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want fill-in-the-middle capable open code models to fine-tune or serve locally.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a general chat/vision model; CodeGemma is code-focused and text-only.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot accept the Gemma Terms of Use or evaluate code quality on your own tasks first.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Small downloadable code checkpoints trade against Gemma-terms licensing and per-variant capability tuning.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:gemma", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "General Gemma family alternative; CodeGemma is the code-fine-tuned variant.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "CodeGemma checkpoints are published for the Hugging Face / Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:codellama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CodeGemma and Code Llama are both code-focused language model families for code generation and completion.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision, load safetensors where available, and review any remote code before enabling it."
evidence:
  - {"id": "ev-001", "claim": "Google states Gemma models are trained on an 8192-token context and describes CodeGemma 2B/7B code fine-tunes.", "source_url": "https://developers.googleblog.com/en/gemma-explained-overview-gemma-model-family-architectures/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Google publishes CodeGemma checkpoints on Hugging Face for download.", "source_url": "https://huggingface.co/google/codegemma-7b", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Google's official Hugging Face model page for codegemma-7b publishes the CodeGemma 7B checkpoint details."
    source_url: "https://huggingface.co/google/codegemma-7b"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Context window 8192 is the Gemma-family training length confirmed for CodeGemma; confirm per variant before relying on it."
  - "max_output_tokens is recorded as 4096, a conservative generation budget within the shared context, not a reported architecture cap; verify per variant."
  - "Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact variant and revision."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 8192
  max_output_tokens: 4096
  parameter_count: "2B and 7B (completion and instruction variants)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["transformers", "huggingface"]
  knowledge_cutoff: null
---

# CodeGemma

## Overview
CodeGemma is Google's family of open-weight code models fine-tuned from Gemma (2B and 7B, including completion and instruction variants) for code generation, completion, and fill-in-the-middle. Google's Gemma overview states the models are trained on an 8192-token context length, recorded here conservatively for the family with a per-variant confirmation note.

## When to use
- You need downloadable code-completion/chat weights derived from Gemma for self-hosted inference.
- You want fill-in-the-middle capable open code models to fine-tune or serve locally.

## When to avoid
- You need a general chat/vision model; CodeGemma is code-focused and text-only.
- You cannot accept the Gemma Terms of Use or evaluate code quality on your own tasks first.

## Installation and setup
Load one pinned CodeGemma checkpoint with Transformers (accept the Gemma terms first):
```bash
pip install transformers torch
```

## Configuration and usage
Load a pinned CodeGemma checkpoint and confirm its advertised context before generating:
```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "google/codegemma-7b"  # pin exact variant/revision; accept Gemma terms first
tok = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(model_id, device_map="auto")
print(model.config.max_position_embeddings)  # 8192 for CodeGemma context
```

## Limitations and trade-offs
- Context is shared between prompt and generation; long files plus long completions must fit within 8192 tokens.
- Licence is the Gemma Terms of Use rather than an OSI licence; complete/instruction variants differ per checkpoint.

## Security and trust
- Download checkpoints only from official Google/Hugging Face sources at pinned revisions and verify hashes.
- Only enable trust_remote_code for revisions you have reviewed; treat weights as local code execution.

## Version notes
- Checkpoint family is unversioned as a product; pin generation size, variant (completion/instruction), and revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Gemma family overview (Google) | https://developers.googleblog.com/en/gemma-explained-overview-gemma-model-family-architectures/ | 2026-12-11 |
| `ev-002` | CodeGemma 7B (Hugging Face) | https://huggingface.co/google/codegemma-7b | 2026-12-11 |

**Unknowns:** Context window 8192 is the Gemma-family training length confirmed for CodeGemma; confirm per variant before relying on it. max_output_tokens is recorded as 4096, a conservative generation budget within the shared context, not a reported architecture cap; verify per variant. Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact variant and revision.
