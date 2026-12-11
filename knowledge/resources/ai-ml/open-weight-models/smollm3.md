---
schema_version: 2.0.0
id: tech:smollm3
record_revision: 1
kind: ai_model
name: SmolLM3
aliases:
- SmolLM3-3B
- HuggingFaceTB/SmolLM3-3B
summary: 'Hugging Face''s 3B open model SmolLM3: Apache-2.0, multilingual, dual-mode reasoning, and 64K native context (128K with YaRN) for small self-hosted serving.'
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- open-source
- self-hosted
- local-inference
maintainer:
  name: Hugging Face
  type: company
  url: https://huggingface.co
external_ids: {}
links:
  official_site: null
  documentation: null
  repository: https://huggingface.co/HuggingFaceTB/SmolLM3-3B
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 weights for self-hosting per the model card.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: SmolLM3-3B checkpoint; 64K native context in config, YaRN extension per card.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: You need a small Apache-2.0 model with long context for local agents or edge serving.
    evidence_ids:
    - ev-001
    - ev-002
  avoid_when:
  - statement: You need frontier-scale capability; 3B is a deliberate small-model trade-off.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: 64K native context is strong for its size, but YaRN extension beyond that needs care.
    evidence_ids:
    - ev-001
relationships: []
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - gpu_compute
  - filesystem_read
  trust_notes: Self-host safetensors weights pinned to an exact Hugging Face commit; avoid untrusted pickle checkpoints and scan downloaded weights like code.
evidence:
- id: ev-001
  claim: Hugging Face model card for HuggingFaceTB/SmolLM3-3B states Apache-2.0 licence, 64K trained context (128K with YaRN), and dual-mode reasoning.
  source_url: https://huggingface.co/HuggingFaceTB/SmolLM3-3B
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: config.json for SmolLM3-3B sets max_position_embeddings 65536 (SmolLM3ForCausalLM).
  source_url: https://huggingface.co/HuggingFaceTB/SmolLM3-3B/raw/main/config.json
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
unknowns:
- max_output_tokens 32768 follows the card's generation example (max_new_tokens=32768), not a vendor hard cap; confirm in your serving engine.
- Tool-calling support was not verified from the checked card/config; left null.
spec:
  modality_in:
  - text
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 65536
  max_output_tokens: 32768
  parameter_count: 3B
  tool_calling: null
  structured_outputs: null
---

# SmolLM3

## Overview
SmolLM3-3B (`HuggingFaceTB/SmolLM3-3B`) is Hugging Face's Apache-2.0 small model: 3B parameters, dual-mode reasoning, six-language multilingual training, 64K-context training with YaRN extension to 128K/256K described on the card, and a 65,536-token native config window. It targets capable local/self-hosted inference where larger models are impractical.

## When to use
- On-device or single-GPU agents needing long context under Apache-2.0.
- Multilingual reasoning tasks in one of its six trained languages.

## When to avoid
- Frontier-difficulty reasoning where parameter count dominates.
- Treating YaRN-extended context as free: validate quality at your chosen length.

## Installation and setup
Serve the pinned checkpoint locally (transformers, Ollama community builds, or vLLM):

```bash
vllm serve HuggingFaceTB/SmolLM3-3B
```

## Configuration and usage
Native window is 65,536 tokens in config; for 128K+ follow the card's YaRN/rope-scaling guidance and re-evaluate quality. Toggle reasoning mode per the card's chat template.

## Limitations and trade-offs
- 3B ceiling on hard reasoning versus larger open families.
- YaRN extrapolation quality degrades with length if misconfigured.

## Security and trust
- Pin safetensors by commit SHA.
- Keep private prompts on your own serving boundary.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card for HuggingFaceTB/SmolLM3-3B states Apache-2.0 licence, 64K trained context (128K with YaRN), and dual-mode reasoning. | huggingface.co/HuggingFaceTB/SmolLM3-3B | 2026-12-11 |
| `ev-002` | config.json for SmolLM3-3B sets max_position_embeddings 65536 (SmolLM3ForCausalLM). | huggingface.co/HuggingFaceTB/SmolLM3-3B/raw/main/config.json | 2026-12-11 |

**Unknowns:** max_output_tokens 32768 follows the card's generation example (max_new_tokens=32768), not a vendor hard cap; confirm in your serving engine. Tool-calling support was not verified from the checked card/config; left null.
