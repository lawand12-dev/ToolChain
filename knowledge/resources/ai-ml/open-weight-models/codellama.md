---
schema_version: "2.0.0"
id: "tech:codellama"
record_revision: 2
kind: "ai_model"
name: "Code Llama"
aliases: ["CodeLlama", "meta-llama/CodeLlama"]
summary: "Meta open-weight code LLM family (7B to 70B, plus Python-tuned variants) fine-tuned from Llama 2 for code generation and infilling with 16384-token context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-source", "open-weights", "self-hosted", "local-inference", "coding-agent", "code-review"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://ai.meta.com"
external_ids:
  github_repo: "meta-llama/codellama"
links:
  official_site: "https://ai.meta.com"
  documentation: "https://github.com/meta-llama/codellama/blob/main/MODEL_CARD.md"
  repository: "https://github.com/meta-llama/codellama"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-Llama-2-Community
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
  note: "Derived from Llama 2 under the Llama Community License; base, instruct, and Python-specialised checkpoints exist."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {"statement": "You want Meta's Llama-2-derived code family with a documented 16384-token context from 7B laptop sizes to 70B GPU checkpoints.", "evidence_ids": ["ev-001"]}
  avoid_when:
    - {"statement": "You need Apache-2.0 weights without Llama Community License constraints, or a newer instruct-tuned coder family.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Llama Community License terms (including acceptable-use limits) follow the weights, unlike permissive Apache-2.0 coder models.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:llama", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Code Llama is fine-tuned from Llama 2 base models under the Llama Community License.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Apache-2.0 Qwen3-Coder as a permissive alternative code family.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:ollama", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Run quantized Code Llama checkpoints locally through Ollama.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Accept the Llama Community License on Hugging Face, pin checkpoint revisions, and check the acceptable-use policy before deployment."
evidence:
  - {"id": "ev-001", "claim": "Meta's Code Llama model card documents the 7B/13B/34B/70B family fine-tuned from Llama 2 for code generation and infilling.", "source_url": "https://github.com/meta-llama/codellama/blob/main/MODEL_CARD.md", "source_tier": "tier1_official_primary", "version_scope": "Code Llama", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Code Llama weights are released under the same custom Llama Community License as Llama 2, per the official paper and model card.", "source_url": "https://arxiv.org/abs/2308.12950", "source_tier": "tier1_official_primary", "version_scope": "Code Llama", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official facebookresearch/llama LICENSE file is the Llama 2 Community License Agreement referenced by the Code Llama repository."
    source_url: "https://raw.githubusercontent.com/facebookresearch/llama/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Weights use the custom Llama Community License (not an SPDX licence); the 100K-context Llama 2 Long variants are separate checkpoints not claimed here.", "A conservative 4096-token maximum generation length is used; practical output limits depend on serving configuration."]
spec:
  modality_in: ["text", "code"]
  modality_out: ["text", "code"]
  weights_availability: "open_weights"
  context_window_tokens: 16384
  max_output_tokens: 4096
  parameter_count: "7B/13B/34B/70B"
  tool_calling: null
  structured_outputs: null
  hosting_providers: ["huggingface-transformers", "vllm", "ollama", "llama.cpp"]
---

# Code Llama

## Overview
Code Llama is Meta's family of code LLMs fine-tuned from Llama 2 (7B, 13B, 34B, and 70B), including base, instruction-tuned, and Python-specialised checkpoints, released for code generation and fill-in-the-middle infilling. Checkpoints carry a documented 16384-token context window in this entry (the separate Llama 2 Long 100K variants are not claimed) and are distributed under the Llama Community License.

## When to use
- Code completion/infilling and generation from a mature, widely quantized Llama-2-derived family.
- Fine-tuning on the Llama ecosystem where tooling (llama.cpp, Ollama, vLLM) support is broad.

## When to avoid
- Products that cannot accept Llama Community License acceptable-use terms, or that need a plain SPDX licence.
- New chat/coding-agent builds where newer instruct-tuned Apache-2.0 coder models are stronger defaults.

## Installation and setup
```bash
# Local workstation with Ollama (instruct variant):
ollama run codellama

# Or download a checkpoint from Hugging Face: meta-llama/CodeLlama-7b-hf (gated; accept the Llama licence)
```

## Configuration and usage
```bash
curl http://localhost:11434/v1/completions -H "Content-Type: application/json" \
  -d '{"model":"codellama","prompt":"def fib(n):\n    # iterative Fibonacci\n","max_tokens":200}'
```

## Limitations and trade-offs
- Licensed under the custom Llama Community License with acceptable-use restrictions, not Apache-2.0/MIT.
- 16K context in this entry; whole-repo prompting beyond that needs retrieval or a long-context variant.

## Security and trust
- Accept the Llama Community License in the gated Hugging Face repo and pin the exact checkpoint revision.
- Review generated code like any untrusted contribution before merging.

## Version notes
- Code Llama is an unversioned model family; no exact latest-stable release is asserted. The 16384-token context is the documented Code Llama context used here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Code Llama model card | https://github.com/meta-llama/codellama/blob/main/MODEL_CARD.md | 2026-12-11 |
| `ev-002` | Code Llama paper (arXiv) | https://arxiv.org/abs/2308.12950 | 2026-12-11 |

**Unknowns:** Weights use the custom Llama Community License (not an SPDX licence); the 100K-context Llama 2 Long variants are separate checkpoints not claimed here. A conservative 4096-token maximum generation length is used; practical output limits depend on serving configuration.
