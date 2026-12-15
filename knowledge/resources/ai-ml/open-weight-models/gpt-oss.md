---
schema_version: "2.0.0"
id: "tech:gpt-oss"
record_revision: 3
kind: "ai_model"
name: "GPT-OSS (120B & 20B Open-Weight Models)"
aliases:
  - "gpt-oss-120b"
  - "gpt-oss-20b"
  - "GPT-OSS-120B"
summary: "OpenAI Apache-2.0 text reasoning models (120B for one 80GB GPU, 20B for consumer hardware) with 128K context and native tool calling."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags:
  - "open-source"
  - "open-weights"
  - "llm"
  - "local-inference"
  - "gpu-inference"
  - "coding-agent"
maintainer:
  name: "OpenAI"
  type: "company"
  url: "https://openai.com"
external_ids:
  github_repo: "openai/gpt-oss"
links:
  official_site: "https://openai.com/index/introducing-gpt-oss/"
  documentation: "https://huggingface.co/openai/gpt-oss-120b"
  repository: "https://github.com/openai/gpt-oss"
  changelog: "https://huggingface.co/openai"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "gpt-oss weights are Apache-2.0 open weights; self-hosting is free, while managed MaaS inference is billed by the hosting provider."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-002"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "Text-only reasoning models: 120B runs on a single 80GB GPU in MXFP4, 20B targets consumer hardware."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "unversioned"
  latest_stable: "gpt-oss-120b"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need Apache-2.0 reasoning weights with function calling that fit one 80GB GPU (120B) or a consumer card (20B)."
      evidence_ids:
        - "ev-002"
        - "ev-003"
    - statement: "You want OpenAI-harmony tool-calling behavior in a fully self-hosted, air-gappable deployment."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You need image, audio, or video input; gpt-oss is text-only."
      evidence_ids:
        - "ev-002"
    - statement: "You expect thinking-mode controls; hosted specs list thinking as not supported."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "MXFP4 quantization makes 120B runnable on one GPU but trades some quality versus full precision."
      evidence_ids:
        - "ev-003"
relationships:
  - target_id: "tech:vllm"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tagged vllm on the Hugging Face card for production OpenAI-compatible serving."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:ollama"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Local developer runs of gpt-oss:20b and gpt-oss:120b via Ollama library tags."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:qwen"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Apache-2.0 alternative adding multimodal and coding-specialized checkpoints Qwen ships."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 5.8
  permissions_required:
    - "gpu_compute"
    - "filesystem_read"
  trust_notes: "Pin checkpoint SHAs; MXFP4 weights still execute tool plans, so keep function calling behind allowlists and sandboxes."
evidence:
  - id: "ev-001"
    claim: "gpt-oss-120b card declares apache-2.0 license, text-generation pipeline, and vllm tag on Hugging Face."
    source_url: "https://huggingface.co/api/models/openai/gpt-oss-120b"
    source_tier: "tier1_official_primary"
    version_scope: "gpt-oss-120b"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Hosted spec lists 120B as Apache-2.0, function calling and structured output supported, image/audio/video unsupported."
    source_url: "https://docs.cloud.google.com/gemini/platform/models/maas/openai/gpt-oss-120b"
    source_tier: "tier1_official_primary"
    version_scope: "gpt-oss-120b"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "120B config shows 131072 max positions, 128 local experts, MXFP4 quantization, 36 layers."
    source_url: "https://huggingface.co/openai/gpt-oss-120b/raw/main/config.json"
    source_tier: "tier1_official_primary"
    version_scope: "gpt-oss-120b"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "gpt-oss-20b sibling card declares apache-2.0 for consumer-hardware runs of the same family."
    source_url: "https://huggingface.co/api/models/openai/gpt-oss-20b"
    source_tier: "tier1_official_primary"
    version_scope: "gpt-oss-20b"
    observed_at: "2026-12-11"
unknowns:
  - "Maximum output tokens depend on the serving stack and harmony template; verify against your runtime config."
spec:
  modality_in:
    - "text"
  modality_out:
    - "text"
    - "code"
  weights_availability: "open_weights"
  context_window_tokens: 131072
  max_output_tokens: 8192
  parameter_count: "120B total (MXFP4, 128 experts, 4 active/token); 20B sibling for consumer hardware"
  tool_calling: true
  structured_outputs: true
  quantization_formats:
    - "MXFP4"
  hosting_providers:
    - "vllm"
    - "ollama"
    - "sglang"
  knowledge_cutoff: null
---

# GPT-OSS (120B & 20B Open-Weight Models)

## Overview
GPT-OSS is OpenAI's Apache-2.0 open-weight reasoning family: gpt-oss-120b (128 experts, 4 active per token, MXFP4-quantized to run on a single 80GB GPU) and gpt-oss-20b for consumer hardware. Both are text-only with a 128K context window, native function calling, and structured outputs, served through the OpenAI harmony format on vLLM, SGLang, or Ollama.

## When to use
- Air-gappable reasoning agents needing Apache-2.0 weights and structured tool calls without a frontier API.
- Local development with the 20B checkpoint on a high-memory consumer GPU.

## When to avoid
- Any multimodal input requirement; gpt-oss accepts text only.
- Workloads expecting a thinking-mode toggle; hosted specs do not support it.

## Installation and setup
```bash
ollama run gpt-oss:20b

# Production serving of the 120B checkpoint:
vllm serve openai/gpt-oss-120b --quantization mxfp4 --max-model-len 32768 --port 8000
```

## Configuration and usage
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"openai/gpt-oss-120b","messages":[{"role":"user","content":"Refactor this function and return JSON with keys summary and risks."}]}'
```

## Limitations and trade-offs
- MXFP4 is a quality/memory trade: it is what makes 120B single-GPU feasible.
- 128K context is the smallest window among the major 2026 open-weight flagships.
- Harmony prompting differs from plain ChatML; use a runtime with gpt-oss template support.

## Security and trust
- Pin Hugging Face commit SHAs and keep function calling behind explicit tool allowlists.
- Apache-2.0 covers the weights; hosted MaaS terms are separate if you buy hosted inference.

## Version notes
- Family recorded at `gpt-oss-120b` with the `gpt-oss-20b` sibling (verified 2026-12-11 via Hugging Face API and config).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0, text-generation, vllm tag | HF API gpt-oss-120b | 2026-12-11 |
| `ev-002` | Function calling/structured output, text-only | Google Cloud model page | 2026-12-11 |
| `ev-003` | 131072 context, MXFP4, 128 experts | HF config.json | 2026-12-11 |
| `ev-004` | 20B sibling under Apache-2.0 | HF API gpt-oss-20b | 2026-12-11 |

**Unknowns:** Maximum output tokens depend on the serving stack and harmony template; verify against your runtime config.
