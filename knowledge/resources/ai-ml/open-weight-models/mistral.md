---
schema_version: 2.0.0
id: tech:mistral
record_revision: 2
kind: ai_model
name: Mistral (Open-Weight Models)
aliases:
- Mistral Small 3.1
- Mistral 7B
- Ministral
- Mistral Nemo
summary: Family of Apache-2.0 open-weight Mistral AI models (Mistral 7B through Mistral Small 3.1 multimodal) for self-hosted inference via vLLM or local runtimes.
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-source
- open-weights
- self-hosted
- llm
- gpu-inference
maintainer:
  name: Mistral AI
  type: company
  url: https://mistral.ai
external_ids:
  purl: pkg:huggingface/mistralai/Mistral-Small-3.1-24B-Instruct-2503
  github_repo: mistralai/mistral-inference
  context7_id: /mistralai/mistral-inference
links:
  official_site: https://mistral.ai
  documentation: https://docs.mistral.ai/getting-started/models/models
  repository: https://github.com/mistralai/mistral-inference
  changelog: https://huggingface.co/mistralai
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Flagship open-weight checkpoints cited here (Mistral 7B v0.3, Mistral Small 3.1) are Apache-2.0 on Hugging Face; some newer Mistral releases use research/commercial terms — verify the license per checkpoint.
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
  note: "Verified 2026-12-11: HF cards declare apache-2.0 (Mistral Small 3.1, 7B v0.3); mistral-inference code is Apache-2.0."
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: Mistral-Small-3.1-24B-Instruct-2503
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: You want Apache-2.0 open weights you can self-host (Mistral 7B for single-GPU work, Mistral Small 3.1 for multimodal 128k-context tasks) via vLLM.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need frontier reasoning quality and can use a hosted frontier API; small open Mistral checkpoints trail flagship proprietary models.
    evidence_ids:
    - ev-002
  - statement: Your compliance review cannot distinguish per-checkpoint licenses; several newer Mistral releases are not Apache-2.0.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Permissive licensing and efficient dense architectures, traded against a fragmented checkpoint/license landscape across Mistral releases.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:vllm
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Primary production inference server for self-hosted Mistral checkpoints (OpenAI-compatible API).
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:ollama
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Quantized Mistral 7B variants run locally through Ollama for development.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qwen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Apache-2.0 open-weight alternative family with broader size/coding coverage.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:deepseek
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Open-weight alternative family with stronger large-MoE reasoning at much higher serving cost.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - gpu_compute
  - filesystem_read
  - network_outbound
  trust_notes: Download safetensors weights pinned to the exact Hugging Face commit SHA; verify each checkpoint's license field (Mistral terms vary by release) before commercial redistribution.
evidence:
- id: ev-001
  claim: Hugging Face model card for mistralai/Mistral-Small-3.1-24B-Instruct-2503 declares license apache-2.0, a 128k context window, and vision understanding; Mistral-7B-v0.3 is likewise apache-2.0.
  source_url: https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503
  source_tier: tier1_official_primary
  version_scope: Small-3.1-2503
  observed_at: '2026-12-11'
- id: ev-002
  claim: Mistral docs/help center state most open models are Apache-2.0 and publish per-model feature/weight/license tables; mistral-inference is the official Apache-2.0 inference code.
  source_url: https://docs.mistral.ai/getting-started/models/models
  source_tier: tier1_official_primary
  version_scope: all
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Hugging Face model card for mistralai/Mistral-7B-v0.3 declares license apache-2.0 and recommends mistral-inference for use with the checkpoint."
  source_url: "https://huggingface.co/mistralai/Mistral-7B-v0.3"
  source_tier: "tier1_official_primary"
  version_scope: "7B-v0.3"
  observed_at: "2026-12-15"
unknowns:
- License terms differ across Mistral releases (some newer checkpoints use Mistral Research or commercial licenses); always read the target checkpoint's card.
spec:
  modality_in:
  - text
  - image
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 128000
  max_output_tokens: 8192
  parameter_count: 7B-24B (Mistral 7B; Mistral Small 3.1 = 24B)
  tool_calling: true
  structured_outputs: true
  quantization_formats:
  - bf16
  - fp8
  - GGUF (community/Ollama)
  hosting_providers:
  - vllm
  - ollama
  - huggingface
  knowledge_cutoff: 2023-10-01 (Mistral Small 3.1 model card)
---

# Mistral (Open-Weight Models)

## Overview
Mistral AI releases a ladder of open-weight models from the dense Mistral 7B (single-GPU friendly) up to Mistral Small 3.1, a 24B multimodal model with a 128k context window and vision input. The checkpoints verified here — Mistral 7B v0.3 and Mistral Small 3.1 — are Apache-2.0 on Hugging Face, and `mistralai/mistral-inference` (formerly mistral-src) is the official Apache-2.0 inference library. Note that Mistral's licensing varies by release: some newer checkpoints ship under research/commercial terms, so always check the individual model card.

## When to use
- Self-hosted Apache-2.0 inference where data must stay in your VPC and per-token API costs dominate.
- Multimodal/document tasks on Mistral Small 3.1 (image + text, 128k context) via vLLM.
- Edge/local development with quantized Mistral 7B through Ollama.

## When to avoid
- Frontier-reasoning workloads where flagship hosted models are materially stronger.
- Deployments that cannot audit per-checkpoint licenses (terms differ across Mistral releases).

## Installation and setup
```bash
# Serve Mistral Small 3.1 with vLLM (OpenAI-compatible API):
vllm serve mistralai/Mistral-Small-3.1-24B-Instruct-2503 \
  --tokenizer_mode mistral --config_format mistral --load_format mistral \
  --tool-call-parser mistral --enable-auto-tool-choice \
  --limit_mm_per_prompt 'image=10' --tensor-parallel-size 2

# Or pull the small dense model locally:
ollama run mistral:7b
```

## Configuration and usage
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"mistralai/Mistral-Small-3.1-24B-Instruct-2503","messages":[{"role":"user","content":"Summarize this support ticket."}]}'
```

## Limitations and trade-offs
- License fragmentation: older open checkpoints are Apache-2.0, but several newer Mistral releases are not — pin exact checkpoint + revision.
- Small models trail frontier hosted models on hard reasoning/coding benchmarks.
- Mistral Small 3.1 needs multi-GPU serving at bf16 (24B multimodal); quantize or use 7B for single-GPU.

## Security and trust
- Pin Hugging Face commit SHAs and load `safetensors` only; never run untrusted `trust-remote-code`.
- Record the checkpoint license (model card `license` field) in your model inventory for compliance.

## Version notes
- Latest verified checkpoints (2026-12-11): `Mistral-Small-3.1-24B-Instruct-2503` (apache-2.0, 128k context, knowledge cutoff 2023-10-01 per model card) and `Mistral-7B-v0.3` (apache-2.0).
- `mistral-inference` v1.6.0 is the official inference library release on GitHub.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Small 3.1 apache-2.0 + 128k context; 7B v0.3 apache-2.0 | Hugging Face mistralai model cards | 2026-12-11 |
| `ev-002` | Per-model license/feature tables; official inference code | docs.mistral.ai + GitHub mistralai/mistral-inference | 2026-12-11 |

**Unknowns:** Newer Mistral releases may carry non-Apache terms; verify the target checkpoint's card before adoption.
