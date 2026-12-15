---
schema_version: "2.0.0"
id: "tech:pythia"
record_revision: 2
kind: "ai_model"
name: "Pythia"
aliases: ["EleutherAI Pythia", "pythia-12b"]
summary: "EleutherAI Pythia suite of open-weight decoder LLMs (70M to 12B) trained on the Pile with a 2048-token context for research and self-hosting."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "local-inference", "open-source"]
maintainer:
  name: "EleutherAI"
  type: "community"
  url: "https://www.eleuther.ai"
external_ids:
  github_repo: "EleutherAI/gpt-neox"
links:
  official_site: "https://huggingface.co/EleutherAI/pythia-12b"
  documentation: "https://huggingface.co/docs/transformers/model_doc/gpt_neox"
  repository: "https://github.com/EleutherAI/gpt-neox"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open weights downloadable for self-hosting; GPU or hosted-inference costs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Research suite with intermediate checkpoints for training-dynamics studies; 2048-token context across sizes."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: '2.0'
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You need a fully open base-model suite with intermediate training checkpoints for research or fine-tuning.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are studying training dynamics, scaling, or dedup effects where Pythia checkpoints are designed for that.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need an instruction-tuned production chat model with long context and tool calling.", "evidence_ids": ["ev-001"]}
    - {"statement": "You expect frontier reasoning or coding quality from a 2048-context base suite.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Transparent research checkpoints and Apache-2.0 weights trade against short context and base-model behaviour.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers loads Pythia checkpoints (GPT-NeoX architecture) for generation and fine-tuning.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:trl", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TRL can supervised-fine-tune Pythia checkpoints as an accessible open base family.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:huggingface", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pythia checkpoints are distributed through Hugging Face Hub model cards.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Download pinned safetensors revisions from the official EleutherAI Hugging Face org and avoid untrusted pickle checkpoints."
evidence:
  - {"id": "ev-001", "claim": "EleutherAI's Pythia-12B model card describes the Pythia suite trained on the Pile with a 2048-token context.", "source_url": "https://huggingface.co/EleutherAI/pythia-12b", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GPT-NeoX is the codebase used to train Pythia models, covering distributed pretraining workflows.", "source_url": "https://github.com/EleutherAI/gpt-neox", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official EleutherAI/gpt-neox release v2.0 publishes GPT-NeoX version 2.0."
    source_url: "https://github.com/EleutherAI/gpt-neox/releases/tag/v2.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.0"
    observed_at: "2026-12-15"
unknowns:
  - "max_output_tokens is set conservatively equal to the 2048-token context; Pythia base checkpoints have no separate documented API output cap."
  - "Context window 2048 is the trained context for the suite; any extension via fine-tuning was not asserted."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 2048
  max_output_tokens: 2048
  parameter_count: "12B largest (suite from 70M to 12B)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["transformers", "gpt-neox"]
  knowledge_cutoff: null
---

# Pythia

## Overview
Pythia is EleutherAI's suite of decoder-only language models from 70M to 12B parameters, trained on the Pile and released with intermediate checkpoints so researchers can study training dynamics. All suite models share a 2048-token context window and Apache-2.0 weights for self-hosting and fine-tuning.

## When to use
- Research on training dynamics, scaling laws, and checkpoint analysis with fully open suites.
- Fine-tuning a small Apache-2.0 base model on modest hardware (smaller Pythia sizes).

## When to avoid
- Production chat or agent features needing instruction following, tools, or long context.
- Tasks expecting modern long-context reasoning from a 2K-context base suite.

## Installation and setup
Install Transformers and PyTorch, then load a suite checkpoint sized to your hardware:
```bash
pip install transformers torch
```

## Configuration and usage
Run a small Pythia checkpoint locally (swap in pythia-12b on GPU hardware):
```python
from transformers import pipeline

gen = pipeline("text-generation", model="EleutherAI/pythia-410m")
out = gen("The chemical symbol for gold is", max_new_tokens=20, do_sample=False)
print(out[0]["generated_text"])
```

## Limitations and trade-offs
- 2048-token context limits document-scale prompting; chunk or retrieve outside the model.
- Base-model completions need your own prompting and fine-tuning to behave like an assistant.

## Security and trust
- Pin exact Hugging Face revisions and prefer safetensors weights over pickle artifacts.
- Keep research checkpoints off production data paths until outputs are evaluated for leakage and bias.

## Version notes
- Suite is unversioned as a product; pin the exact checkpoint size and revision (for example EleutherAI/pythia-12b) at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pythia-12B model card | https://huggingface.co/EleutherAI/pythia-12b | 2026-12-11 |
| `ev-002` | GPT-NeoX repository | https://github.com/EleutherAI/gpt-neox | 2026-12-11 |

**Unknowns:** max_output_tokens is set conservatively equal to the 2048-token context; Pythia base checkpoints have no separate documented API output cap. Context window 2048 is the trained context for the suite; any extension via fine-tuning was not asserted. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
