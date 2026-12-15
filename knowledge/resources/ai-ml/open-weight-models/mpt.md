---
schema_version: "2.0.0"
id: "tech:mpt"
record_revision: 2
kind: "ai_model"
name: "MPT"
aliases: ["MPT-30B", "MosaicML MPT"]
summary: "MosaicML MPT family of open-weight decoder LLMs (including MPT-30B) with an 8192-token base context and checkpoints for self-hosting and fine-tuning."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "local-inference"]
maintainer:
  name: "MosaicML (Databricks)"
  type: "company"
  url: "https://www.mosaicml.com"
external_ids:
  github_repo: "mosaicml/llm-foundry"
links:
  official_site: "https://huggingface.co/mosaicml/mpt-30b"
  documentation: "https://huggingface.co/mosaicml/mpt-30b/blob/main/README.md"
  repository: "https://github.com/mosaicml/llm-foundry"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-weight checkpoints downloadable for self-hosting; GPU or hosted-inference costs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Base MPT checkpoints are documented with 8192-token context; longer-context and instruct variants exist as separate checkpoints."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.22.0
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You want an Apache-2.0 base LLM family with an 8192-token context for self-hosting, research, or fine-tuning.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are reproducing MosaicML/Databricks training recipes or evaluating pre-2024 open LLMs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a current instruction-tuned chat model with native tool calling and structured outputs.", "evidence_ids": ["ev-001"]}
    - {"statement": "You expect context far beyond 8192 tokens from the base checkpoints without a long-context variant.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Apache-2.0 weights and an 8K base context trade against base-model behaviour and an ageing checkpoint generation.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers can load MPT checkpoints (with trust_remote_code where the checkpoint requires it).", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:trl", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TRL can fine-tune MPT checkpoints as part of an SFT/DPO post-training pipeline.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:huggingface", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MPT checkpoints are distributed through Hugging Face Hub model cards.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Some MPT checkpoints historically required trust_remote_code; audit remote code before loading and pin a safetensors revision."
evidence:
  - {"id": "ev-001", "claim": "MosaicML's MPT-30B model card describes an 8k-token context window and Apache-2.0 open-weight release.", "source_url": "https://huggingface.co/mosaicml/mpt-30b", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MosaicML LLM Foundry is the training codebase for MPT models, covering fine-tuning and deployment workflows.", "source_url": "https://github.com/mosaicml/llm-foundry", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official mosaicml/llm-foundry release v0.22.0 publishes LLM Foundry 0.22.0."
    source_url: "https://github.com/mosaicml/llm-foundry/releases/tag/v0.22.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.22.0"
    observed_at: "2026-12-15"
unknowns:
  - "max_output_tokens is set conservatively equal to the 8192-token context; base checkpoints have no separate documented API output cap."
  - "Base MPT context is recorded as 8192; longer-context variants (for example 8K-trained or extended checkpoints) differ per checkpoint and were not asserted here."
  - "Tool calling and structured outputs depend on instruct variants and serving templates and were not asserted for base checkpoints."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 8192
  max_output_tokens: 8192
  parameter_count: "30B (MPT-30B); family includes 7B-class checkpoints"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["transformers", "llm-foundry"]
  knowledge_cutoff: null
---

# MPT

## Overview
MPT is MosaicML's family of open-weight decoder-only language models, best known for MPT-30B. The base checkpoints ship with an 8192-token context window and Apache-2.0 weights, positioning them as base models for research, continued pretraining, and fine-tuning rather than hosted chat products.

## When to use
- Self-hosting an Apache-2.0 base LLM with an 8192-token context for research or fine-tuning.
- Reproducing or extending MosaicML LLM Foundry training recipes.

## When to avoid
- Chat products that need instruction tuning, tool calling, and long context out of the box.
- Workloads that assume newer context windows or reasoning behaviour from recent model families.

## Installation and setup
Install Transformers and PyTorch, then load a checkpoint (review any trust_remote_code requirement first):
```bash
pip install transformers torch
```

## Configuration and usage
Load a smaller MPT checkpoint for a local generation smoke test:
```python
from transformers import pipeline

gen = pipeline("text-generation", model="mosaicml/mpt-7b", trust_remote_code=True)
out = gen("Water boils at", max_new_tokens=20, do_sample=False)
print(out[0]["generated_text"])
```

## Limitations and trade-offs
- Base checkpoints complete text rather than follow chat instructions; you supply prompting, templating, and fine-tuning.
- 8192 tokens is the conservative recorded context for base checkpoints; extended variants vary and must be checked per checkpoint.

## Security and trust
- Treat trust_remote_code checkpoints as code execution: only load revisions you have audited, and pin the revision SHA.
- Prefer safetensors artifacts and verify hashes before loading weights on shared infrastructure.

## Version notes
- Model family is unversioned as a product; pin the exact checkpoint (for example mosaicml/mpt-30b at a revision) at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MPT-30B model card | https://huggingface.co/mosaicml/mpt-30b | 2026-12-11 |
| `ev-002` | LLM Foundry repository | https://github.com/mosaicml/llm-foundry | 2026-12-11 |

**Unknowns:** max_output_tokens is set conservatively equal to the 8192-token context; base checkpoints have no separate documented API output cap. Base MPT context is recorded as 8192; longer-context variants (for example 8K-trained or extended checkpoints) differ per checkpoint and were not asserted here. Tool calling and structured outputs depend on instruct variants and serving templates and were not asserted for base checkpoints. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
