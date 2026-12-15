---
schema_version: "2.0.0"
id: "tech:deepseek-coder"
record_revision: 2
kind: "ai_model"
name: "DeepSeek-Coder"
aliases: ["deepseek-coder-6.7b", "DeepSeek-Coder-V1"]
summary: "Open-weight code LLM family (1.3B to 33B) pretrained on code-centric corpora with a documented 16384-token context for base and instruct variants."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-source", "open-weights", "self-hosted", "local-inference", "coding-agent", "gpu-inference"]
maintainer:
  name: "DeepSeek"
  type: "company"
  url: "https://www.deepseek.com"
external_ids:
  github_repo: "deepseek-ai/DeepSeek-Coder"
links:
  official_site: "https://www.deepseek.com"
  documentation: "https://github.com/deepseek-ai/DeepSeek-Coder/blob/HEAD/README.md"
  repository: "https://github.com/deepseek-ai/DeepSeek-Coder"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Weights are publicly downloadable for self-hosting; compute costs are yours."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "DeepSeek-Coder-V1 base/instruct family; the later DeepSeek-Coder-V2 line is a separate 128K-context MoE family."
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
    - {"statement": "You need an open-weight code model with a documented 16384-token context across small-to-large sizes (1.3B to 33B) for self-hosted completion.", "evidence_ids": ["ev-001"]}
  avoid_when:
    - {"statement": "You need the 128K-context behaviour of DeepSeek-Coder-V2; that is a different model family with its own licence and serving needs.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "The V1 family pairs a 16K window against newer 128K-class coder models when repository-scale context matters.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:deepseek", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Coder-specialised sibling of the general DeepSeek chat/reasoning family.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Apache-2.0 Qwen coder models as an alternative code family.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Serve DeepSeek-Coder instruct checkpoints with vLLM on GPU.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Read the DeepSeek model licence file in the checkpoint repo and pin the exact Hugging Face revision before use."
evidence:
  - {"id": "ev-001", "claim": "DeepSeek-Coder V1 checkpoints span 1.3B to 33B parameters with a 16384-token context length on Hugging Face.", "source_url": "https://huggingface.co/deepseek-ai/deepseek-coder-1.3b-base", "source_tier": "tier1_official_primary", "version_scope": "DeepSeek-Coder-V1", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official DeepSeek-Coder repository publishes code, benchmarks, and usage guidance for the family.", "source_url": "https://github.com/deepseek-ai/DeepSeek-Coder", "source_tier": "tier1_official_primary", "version_scope": "DeepSeek-Coder-V1", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official LICENSE-MODEL file in the deepseek-ai/DeepSeek-Coder repository states the DeepSeek model license terms for the checkpoints.", source_url: "https://github.com/deepseek-ai/DeepSeek-Coder/blob/HEAD/LICENSE-MODEL", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns: ["Weights are under the DeepSeek Model License (see LICENSE-MODEL in the official repos), not a plain SPDX licence; confirm terms per checkpoint.", "A conservative 4096-token maximum generation length is used here; max useful output depends on your serving settings and prompt.", "DeepSeek-Coder-V2's 128K context belongs to a different MoE family and is not claimed for this V1 entry."]
spec:
  modality_in: ["text", "code"]
  modality_out: ["text", "code"]
  weights_availability: "open_weights"
  context_window_tokens: 16384
  max_output_tokens: 4096
  parameter_count: "1.3B/6.7B/33B (V1)"
  tool_calling: null
  structured_outputs: null
  hosting_providers: ["huggingface-transformers", "vllm", "ollama", "llama.cpp"]
---

# DeepSeek-Coder

## Overview
DeepSeek-Coder (V1) is DeepSeek's open-weight code-model family in base and instruct variants from 1.3B to 33B parameters, pretrained on a code-heavy corpus and documented with a 16384-token context window. Instruct checkpoints serve chat-style code generation, while base checkpoints suit completion and fill-in-the-middle fine-tuning. The later DeepSeek-Coder-V2 MoE family (128K context) is a separate line and is not covered by this entry.

## When to use
- Self-hosted code generation/completion at sizes from laptop-friendly 1.3B/6.7B up to a 33B GPU checkpoint.
- Fine-tuning a downloadable code base model on internal repositories.

## When to avoid
- Repository-scale prompting beyond 16K tokens; use a 128K-context coder model or RAG chunking instead.
- Teams unwilling to comply with the DeepSeek Model License terms attached to the weights.

## Installation and setup
```bash
# Local workstation with Ollama (instruct variant):
ollama run deepseek-coder

# Or serve on GPU with vLLM:
vllm serve deepseek-ai/deepseek-coder-6.7b-instruct --max-model-len 16384
```

## Configuration and usage
```python
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

name = "deepseek-ai/deepseek-coder-6.7b-instruct"
tok = AutoTokenizer.from_pretrained(name, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(name, torch_dtype=torch.bfloat16, device_map="auto")
prompt = "Write a pytest fixture that creates a temporary SQLite database."
inputs = tok(prompt, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=256)
print(tok.decode(out[0], skip_special_tokens=True))
```

## Limitations and trade-offs
- 16K context caps prompt size; large-repo tasks need retrieval or a longer-context coder model.
- Weights use the DeepSeek Model License rather than a standard SPDX licence — read LICENSE-MODEL per checkpoint.

## Security and trust
- Load weights from the official `deepseek-ai` Hugging Face org pinned by revision; avoid `trust_remote_code` on unvetted forks.
- Review generated code before merging; treat model output as untrusted patches.

## Version notes
- DeepSeek-Coder V1 is unversioned; no exact latest-stable release is asserted. This entry claims only the documented 16384-token V1 context.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card | https://huggingface.co/deepseek-ai/deepseek-coder-1.3b-base | 2026-12-11 |
| `ev-002` | Official repository | https://github.com/deepseek-ai/DeepSeek-Coder | 2026-12-11 |

**Unknowns:** Weights are under the DeepSeek Model License (see LICENSE-MODEL in the official repos), not a plain SPDX licence; confirm terms per checkpoint. A conservative 4096-token maximum generation length is used here; max useful output depends on your serving settings and prompt. DeepSeek-Coder-V2's 128K context belongs to a different MoE family and is not claimed for this V1 entry.
