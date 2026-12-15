---
schema_version: 2.0.0
id: tech:qwen
record_revision: 3
kind: ai_model
name: Qwen (Qwen3 & Qwen3-Coder Open-Weight Family)
aliases:
  - Qwen3
  - Qwen3-Coder
  - Qwen2.5
summary: Apache-2.0 open-weight dense and MoE model family spanning 0.6B laptop models to 256K-context coding-agent and multimodal checkpoints.
primary_category: ai-ml
subcategory: open-weight-models
tags:
  - open-source
  - open-weights
  - self-hosted
  - local-inference
  - gpu-inference
  - rag
maintainer:
  name: Alibaba Cloud Qwen Team
  type: company
  url: https://qwenlm.github.io
external_ids:
  github_repo: QwenLM/Qwen3
  context7_id: /qwenlm/qwen3
links:
  official_site: https://qwenlm.github.io
  documentation: https://qwen.readthedocs.io
  repository: https://github.com/QwenLM/Qwen3
  changelog: https://huggingface.co/Qwen
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Core Qwen3 and Qwen3-Coder open weights are released under Apache-2.0 for free self-hosting and commercial use.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Offers dense sizes (0.6B to 32B) for laptops and single GPUs alongside MoE and 256K-context Qwen3-Coder models.
verification:
  status: verified
  last_verified_at: 2026-12-15
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: Qwen3
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: You want Apache-2.0 open weights across a full size ladder (0.6B, 4B, 14B, 32B, and MoE) for local Ollama, single-GPU vLLM, or fine-tuning.
      evidence_ids:
        - ev-001
    - statement: You need an open-weight coding-agent model (Qwen3-Coder) supporting 256K native context for repository-scale edits.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You do not want to manage GPU infrastructure and prefer a turnkey hosted frontier API (use OpenAI, Anthropic, or Gemini).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Extended context via YaRN scaling beyond native length requires benchmarking recall accuracy on your exact retrieval workload.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:ollama
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Popular local developer runtime for Qwen3 4B-32B quantized checkpoints.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vllm
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: High-throughput production serving engine for Qwen3 and Qwen3-Coder.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:deepseek
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: MIT-licensed MoE and reasoning open-weight alternative.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: 2.7
  permissions_required:
    - gpu_compute
    - filesystem_read
  trust_notes: Verify license per specific checkpoint on Hugging Face (most Qwen3 models are Apache-2.0; confirm before commercial redistribution) and pin commit SHAs.
evidence:
  - id: ev-001
    claim: Qwen3 open-weight checkpoints (0.6B, 4B, 14B, 32B, and MoE) are published on Hugging Face under Apache-2.0.
    source_url: https://huggingface.co/Qwen/Qwen3-14B
    source_tier: tier1_official_primary
    version_scope: Qwen3
    observed_at: 2026-12-01
  - id: ev-002
    claim: Qwen3-Coder-30B-A3B-Instruct provides native 256K context length for repository-scale coding agents.
    source_url: https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct
    source_tier: tier1_official_primary
    version_scope: Qwen3-Coder
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Qwen (Qwen3 & Qwen3-Coder Open-Weight Family) lists versioned releases and changes.
    source_url: https://huggingface.co/Qwen
    source_tier: tier1_official_primary
    version_scope: Qwen3
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official documentation for Qwen (Qwen3 & Qwen3-Coder Open-Weight Family) describes setup, features, and usage workflows.
    source_url: https://qwen.readthedocs.io
    source_tier: tier1_official_primary
    version_scope: Qwen3
    observed_at: 2026-12-11
unknowns:
  - Specific token throughput and quantization accuracy vary by GGUF/AWQ/FP8 recipe and GPU architecture.
spec:
  modality_in:
    - text
    - code
  modality_out:
    - text
    - code
  weights_availability: open_weights
  context_window_tokens: 262144
  max_output_tokens: 32768
  tool_calling: true
  structured_outputs: true
  hosting_providers:
    - ollama
    - vllm
    - sglang
    - llama.cpp
---

# Qwen (Qwen3 & Qwen3-Coder Open-Weight Family)

## Overview
Qwen is an Apache-2.0 open-weight model family spanning ultra-compact dense checkpoints (0.6B to 32B) through MoE flagship models and 256K-context Qwen3-Coder checkpoints. Its breadth of parameter sizes makes it a practical default for local development, LoRA fine-tuning, and private cluster inference.

## When to use
- Local developer workflows via Ollama or llama.cpp needing capable 4B to 32B models on consumer Apple Silicon or single NVIDIA GPUs.
- Private coding agents and tool-calling pipelines requiring Apache-2.0 weights and long-context repository awareness.

## When to avoid
- Teams without GPU ops capacity that prefer fully managed frontier APIs.
- Workloads that require strict proprietary multimodal video/audio pipelines out of the box.

## Installation and setup
```bash
# Local workstation with Ollama:
ollama run qwen3:14b

# Production OpenAI-compatible serving with vLLM:
vllm serve Qwen/Qwen3-Coder-30B-A3B-Instruct --max-model-len 65536
```

## Configuration and usage
```bash
curl http://localhost:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"qwen3:14b","messages":[{"role":"user","content":"Write a parameterized Postgres query."}]}'
```

## Limitations and trade-offs
- Smaller dense variants (0.6B-4B) work well for classification and extraction but struggle with complex multi-file reasoning compared to larger MoE or frontier API models.
- Long-context KV cache memory grows linearly with sequence length; cap `--max-model-len` to fit GPU VRAM safely.

## Security and trust
- Always check the exact `LICENSE` file in each Hugging Face model repo before commercial deployment and load `safetensors` weights pinned by commit SHA.

## Version notes
- `Qwen3` and `Qwen3-Coder` families (verified 2026-12-01 via Hugging Face `Qwen` organization).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Qwen3 dense/MoE Apache-2.0 open weights | Hugging Face Qwen3-14B | 2026-12-01 |
| `ev-002` | Qwen3-Coder native 256K coding context | Hugging Face Qwen3-Coder | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Specific token throughput and quantization accuracy vary by GGUF/AWQ/FP8 recipe and GPU architecture.
