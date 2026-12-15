---
schema_version: "2.0.0"
id: "tech:starcoder-2"
record_revision: 2
kind: "ai_model"
name: "StarCoder2"
aliases: ["StarCoder2-15B", "bigcode/starcoder2"]
summary: "BigCode open-weight code-generation model family (3B, 7B, 15B) trained on code and natural language with a 16384-token context window."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-source", "open-weights", "self-hosted", "local-inference", "coding-agent", "code-review"]
maintainer:
  name: "BigCode Project"
  type: "community"
  url: "https://www.bigcodeproject.org"
external_ids:
  github_repo: "bigcode-project/starcoder2"
links:
  official_site: "https://www.bigcodeproject.org"
  documentation: "https://github.com/bigcode-project/starcoder2/blob/HEAD/README.md"
  repository: "https://github.com/bigcode-project/starcoder2"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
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
  note: "Base completion models (not chat/instruct tuned); the 15B checkpoint is the flagship of the family."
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
    - {"statement": "You want an open-weight code-completion base model with a documented 16384-token context for local or GPU inference.", "evidence_ids": ["ev-001"]}
  avoid_when:
    - {"statement": "You need an instruction-tuned chat/coding-agent model out of the box; use an instruct variant such as Qwen-Coder instead.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Base-model completion behaviour requires few-shot prompting or fine-tuning to follow chat-style instructions reliably.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Apache-2.0 instruct-tuned coding alternative with chat variants.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Serve StarCoder2 checkpoints with vLLM's OpenAI-compatible server.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:ollama", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Run quantized StarCoder2 checkpoints locally through Ollama.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Verify each checkpoint's license file on Hugging Face and load safetensors weights pinned by commit SHA."
evidence:
  - {"id": "ev-001", "claim": "StarCoder2 checkpoints (3B, 7B, 15B) are open-weight code models with a 16384-token context length published by BigCode.", "source_url": "https://huggingface.co/bigcode/starcoder2-15b", "source_tier": "tier1_official_primary", "version_scope": "StarCoder2", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official StarCoder2 repository publishes training code and model details for the StarCoder2 family.", "source_url": "https://github.com/bigcode-project/starcoder2", "source_tier": "tier1_official_primary", "version_scope": "StarCoder2", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "The bigcode-project/starcoder2 LICENSE file states the Apache License 2.0 terms for the repository code.", "source_url": "https://github.com/bigcode-project/starcoder2/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
unknowns: ["The model weights carry the BigCode Open RAIL-M licence while repository code is Apache-2.0; confirm the exact checkpoint licence before commercial redistribution.", "A conservative 4096-token maximum generation length is used here; the family is primarily evaluated as a completion model, so benchmark your own settings."]
spec:
  modality_in: ["text", "code"]
  modality_out: ["text", "code"]
  weights_availability: "open_weights"
  context_window_tokens: 16384
  max_output_tokens: 4096
  parameter_count: "3B/7B/15B"
  tool_calling: null
  structured_outputs: null
  hosting_providers: ["huggingface-transformers", "vllm", "ollama", "llama.cpp"]
---

# StarCoder2

## Overview
StarCoder2 is BigCode's family of open-weight code-generation models (3B, 7B, and 15B parameters) trained on a deduplicated mix of source code and natural-language text. The checkpoints support a 16384-token context window and fill-in-the-middle completion, positioning them as base models for code completion, repository-level context tasks after fine-tuning, and local/self-hosted code tooling.

## When to use
- Local or self-hosted code completion and fill-in-the-middle editing inside IDE integrations.
- Fine-tuning a code base model on your own corpus where instruct-tuning behaviour is not required.

## When to avoid
- Chat-style coding agents needing reliable instruction following and tool calling without extra fine-tuning.
- Workloads exceeding the 16384-token context window for very large repositories.

## Installation and setup
```bash
# Local workstation with Ollama:
ollama run starcoder2

# Or serve on GPU with vLLM:
vllm serve bigcode/starcoder2-15b --max-model-len 16384
```

## Configuration and usage
```bash
curl http://localhost:11434/v1/completions -H "Content-Type: application/json" \
  -d '{"model":"starcoder2","prompt":"def retry_with_backoff(fn):\n    # exponential backoff around fn()\n","max_tokens":256}'
```

## Limitations and trade-offs
- Base completion models: expect raw continuation behaviour unless you fine-tune or use careful few-shot prompts.
- 16K context limits whole-repository prompting; combine with retrieval/chunking for large codebases.

## Security and trust
- Confirm the exact checkpoint licence on Hugging Face (weights use BigCode Open RAIL-M terms) before redistribution.
- Pin model revisions and load safetensors weights; generated code still needs review and tests like any untrusted patch.

## Version notes
- StarCoder2 is an unversioned model family; no exact latest-stable release is asserted. The 16384-token context is the documented family context used in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card | https://huggingface.co/bigcode/starcoder2-15b | 2026-12-11 |
| `ev-002` | Official repository | https://github.com/bigcode-project/starcoder2 | 2026-12-11 |

**Unknowns:** The model weights carry the BigCode Open RAIL-M licence while repository code is Apache-2.0; confirm the exact checkpoint licence before commercial redistribution. A conservative 4096-token maximum generation length is used here; the family is primarily evaluated as a completion model, so benchmark your own settings.
