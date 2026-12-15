---
schema_version: 2.0.0
id: tech:deepseek
record_revision: 3
kind: ai_model
name: DeepSeek (V3 & R1 Open-Weight Family)
aliases:
  - DeepSeek-V3
  - DeepSeek-V3.2
summary: MIT-licensed open-weight Mixture-of-Experts (MoE) and reasoning model family offering frontier coding and math performance for self-hosted GPU clusters or API serving.
primary_category: ai-ml
subcategory: open-weight-models
tags:
  - open-source
  - open-weights
  - self-hosted
  - gpu-inference
  - local-inference
  - rag
maintainer:
  name: DeepSeek AI
  type: company
  url: https://www.deepseek.com
external_ids:
  context7_id: /deepseek-ai/deepseek-v3
  github_repo: deepseek-ai/DeepSeek-V3
links:
  official_site: https://www.deepseek.com
  documentation: https://api-docs.deepseek.com
  repository: https://github.com/deepseek-ai/DeepSeek-V3
  changelog: https://huggingface.co/deepseek-ai
  pricing: https://api-docs.deepseek.com/quick_start/pricing
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Model weights and code are released under the MIT license for self-hosting; hosted API access is usage-based.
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
  note: Includes DeepSeek-V3.2 general MoE models and DeepSeek-R1 reasoning models plus distilled dense variants.
verification:
  status: verified
  last_verified_at: 2026-12-15
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: DeepSeek-V3.2
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: You want MIT-licensed open-weight models with strong coding and reasoning accuracy that you can self-host via vLLM or SGLang on private GPUs.
      evidence_ids:
        - ev-001
    - statement: You need distilled smaller R1 variants (e.g., 7B-32B) for local Ollama or single-GPU workstations.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You lack multi-GPU H100/H200 VRAM for full 671B-parameter MoE weights and cannot use a trusted regional cloud host or smaller distilled model.
      evidence_ids:
        - ev-001
    - statement: Your compliance policy forbids using DeepSeek's direct hosted API endpoints (self-host the MIT weights on your own VPC instead).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Full flagship MoE checkpoints require multi-GPU clusters (FP8/BF16) even though active parameters per token are a small fraction of total weights.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:vllm
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Primary production inference server for self-hosted DeepSeek MoE checkpoints.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:qwen
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Apache-2.0 open-weight alternative with broader dense and 256K coding-agent sizes.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:ollama
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Quantized DeepSeek models can be run locally through Ollama model serving.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: 3.3
  permissions_required:
    - gpu_compute
    - filesystem_read
  trust_notes: Self-host verified safetensors weights from Hugging Face inside your own VPC if data residency forbids external vendor APIs; avoid pickle checkpoints.
evidence:
  - id: ev-001
    claim: DeepSeek-V3 and DeepSeek-V3.2 weights are published on Hugging Face under the MIT license with 128K context support.
    source_url: https://huggingface.co/deepseek-ai/DeepSeek-V3
    source_tier: tier1_official_primary
    version_scope: V3.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: DeepSeek Hugging Face organization hosts DeepSeek-V3.2 and DeepSeek-R1 open-weight checkpoints.
    source_url: https://huggingface.co/deepseek-ai
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official documentation for DeepSeek (V3 & R1 Open-Weight Family) describes setup, features, and usage workflows.
    source_url: https://api-docs.deepseek.com
    source_tier: tier1_official_primary
    version_scope: DeepSeek-V3.2
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for DeepSeek (V3 & R1 Open-Weight Family) describes the product, its features, and intended use.
    source_url: https://www.deepseek.com
    source_tier: tier1_official_primary
    version_scope: DeepSeek-V3.2
    observed_at: 2026-12-11
unknowns:
  - Exact FP8/INT4 quantization quality degradation varies by calibration dataset and serving engine.
spec:
  modality_in:
    - text
    - code
  modality_out:
    - text
    - code
  weights_availability: open_weights
  context_window_tokens: 128000
  max_output_tokens: 8192
  tool_calling: true
  structured_outputs: true
  hosting_providers:
    - vllm
    - sglang
    - ollama
---

# DeepSeek (V3 & R1 Open-Weight Family)

## Overview
DeepSeek publishes MIT-licensed open-weight Mixture-of-Experts (MoE) foundation models (DeepSeek-V3 / V3.2) and reinforcement-learning reasoning models (DeepSeek-R1). Their permissive licensing allows teams to self-host weights privately on vLLM, SGLang, or cloud GPU platforms without vendor lock-in.

## When to use
- Private VPC or on-premises inference needing strong reasoning, math, and code synthesis under an MIT license.
- Cost-optimized batch processing and agent sub-tasks where self-hosted or third-party-hosted open weights outperform proprietary per-token costs.

## When to avoid
- Small deployments with only a single consumer GPU trying to run the full unquantized 671B MoE model (use distilled variants or Qwen3 dense sizes instead).
- Regulated organizations mistakenly pointing directly at the public vendor API instead of self-hosting the MIT weights in-region.

## Installation and setup
```bash
# Example: serve a distilled variant locally with Ollama
ollama run deepseek-r1:14b

# Production multi-GPU cluster with vLLM:
vllm serve deepseek-ai/DeepSeek-V3.2 --tensor-parallel-size 8 --trust-remote-code
```

## Configuration and usage
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-ai/DeepSeek-V3.2","messages":[{"role":"user","content":"Review this SQL index."}]}'
```

## Limitations and trade-offs
- Full MoE models demand substantial GPU VRAM (typically 8x H100/H200 in FP8) to hold all routed experts.
- Reasoning checkpoints emit verbose thinking tokens that increase latency and output token budgets if uncalibrated.

## Security and trust
- Download `safetensors` weights pinned to exact Hugging Face commit SHAs and never run untrusted pickle files.
- Separate self-hosted MIT weights from hosted third-party APIs in data-governance reviews.

## Version notes
- `DeepSeek-V3.2` and `DeepSeek-R1` (verified 2026-12-01 via Hugging Face `deepseek-ai` organization).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and 128K context window on DeepSeek-V3 | Hugging Face deepseek-ai | 2026-12-01 |
| `ev-002` | Active DeepSeek-V3.2 and DeepSeek-R1 checkpoints | Hugging Face deepseek-ai | 2026-12-01 |
| `ev-003` | Official documentation | Official docs | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact FP8/INT4 quantization quality degradation varies by calibration dataset and serving engine.
