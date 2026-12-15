---
schema_version: "2.0.0"
id: "tech:kimi"
record_revision: 2
kind: "ai_model"
name: "Kimi (Kimi K2 Open-Weight Family)"
aliases:
  - "Kimi K2"
  - "Kimi-K2.6"
  - "Kimi K2.5"
summary: "Moonshot AI 1T-parameter MoE coding family (384 routed experts, 256K context) for long-horizon tool-using agents, under a Modified MIT license."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags:
  - "source-available"
  - "open-weights"
  - "llm"
  - "coding-agent"
  - "gpu-inference"
maintainer:
  name: "Moonshot AI"
  type: "company"
  url: "https://www.moonshot.ai"
external_ids:
  github_repo: "MoonshotAI/Kimi-K2"
links:
  official_site: "https://www.moonshot.ai"
  documentation: "https://huggingface.co/moonshotai/Kimi-K2.6"
  repository: "https://github.com/MoonshotAI/Kimi-K2"
  changelog: "https://huggingface.co/moonshotai"
  pricing: null
  security_advisories: null
license:
  spdx: "LicenseRef-Kimi-K2-Modified-MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "free"
  summary: "Weights are free to download under Moonshot's Modified MIT terms, which add conditions for very large hosted offerings."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "cloud"
languages:
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "K2.6 is the current checkpoint in the Hugging Face org; K2 Instruct-0905 and K2.5 remain published siblings."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "unversioned"
  latest_stable: "Kimi-K2.6"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need an open-weight coding model evaluated inside long-horizon agent harnesses with tool calls."
      evidence_ids:
        - "ev-002"
    - statement: "You need 256K context with up to 98304-token generations for deep research or multi-step debugging."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You cannot review Modified MIT conditions before offering the model as a hosted service."
      evidence_ids:
        - "ev-001"
    - statement: "You only have a single consumer GPU; the 1T MoE needs a multi-GPU node or aggressive quantization."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "384 routed experts with 8 active per token keep compute near a 32B dense model while total memory stays near 1T."
      evidence_ids:
        - "ev-003"
relationships:
  - target_id: "tech:vllm"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Multi-GPU production serving for Kimi K2 checkpoints."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:deepseek"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "MIT-licensed MoE alternative with a similar total-parameter scale and agent tuning."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:transformers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Checkpoint configs declare transformers/KimiK25 architectures for local loading."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "gpu_compute"
    - "filesystem_read"
  trust_notes: "Read the Modified MIT license text in the checkpoint repo before commercial hosting; pin commit SHAs and prefer safetensors."
evidence:
  - id: "ev-001"
    claim: "Kimi K2.6 card declares license other with license_name modified-mit on Hugging Face."
    source_url: "https://huggingface.co/api/models/moonshotai/Kimi-K2.6"
    source_tier: "tier1_official_primary"
    version_scope: "Kimi-K2.6"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "K2.6 README reports 256K context experiments and maximum generation length of 98304 tokens."
    source_url: "https://huggingface.co/moonshotai/Kimi-K2.6/raw/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "Kimi-K2.6"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "K2.6 config shows 384 routed experts, 8 experts per token, 262144 max positions, and a vision tower."
    source_url: "https://huggingface.co/moonshotai/Kimi-K2.6/raw/main/config.json"
    source_tier: "tier1_official_primary"
    version_scope: "Kimi-K2.6"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Kimi-K2-Instruct-0905 checkpoint remains published under the same modified-mit license family."
    source_url: "https://huggingface.co/api/models/moonshotai/Kimi-K2-Instruct-0905"
    source_tier: "tier1_official_primary"
    version_scope: "Kimi-K2-Instruct-0905"
    observed_at: "2026-12-11"
unknowns:
  - "Per-step tool-token limits in agent harnesses vary by client; the 49152 per-step figure is an evaluation setting, not a hard cap."
spec:
  modality_in:
    - "text"
    - "image"
    - "video"
  modality_out:
    - "text"
    - "code"
  weights_availability: "open_weights"
  context_window_tokens: 262144
  max_output_tokens: 98304
  parameter_count: "1T total / 32B active per token (384 routed experts, 8 selected plus 1 shared)"
  tool_calling: true
  structured_outputs: null
  hosting_providers:
    - "vllm"
    - "sglang"
    - "transformers"
  knowledge_cutoff: null
---

# Kimi (Kimi K2 Open-Weight Family)

## Overview
Kimi K2 is Moonshot AI's trillion-parameter mixture-of-experts family (384 routed experts, 8 active per token, roughly 32B active) tuned for agentic coding and long tool-use sessions. K2.6 carries a 256K context window and a vision tower for image/video input, and Moonshot evaluates it inside agent harnesses with tool calls rather than only static benchmarks. Weights ship under a Modified MIT license, not plain MIT.

## When to use
- Long-horizon open-weight coding agents that interleave many tool calls over a 256K window.
- Deep-research or debugging runs that need generations up to ~98K tokens.

## When to avoid
- Single-GPU workstations: usable serving needs a multi-GPU node or serious quantization.
- Hosted model offerings until counsel reviews the Modified MIT conditions for large providers.

## Installation and setup
Serve the pinned K2.6 checkpoint on a multi-GPU node with vLLM:

```bash
vllm serve moonshotai/Kimi-K2.6 --tensor-parallel-size 8 --max-model-len 65536 --port 8000
```

## Configuration and usage
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"moonshotai/Kimi-K2.6","messages":[{"role":"user","content":"Find the failing test and propose a minimal fix."}]}'
```

## Limitations and trade-offs
- Total memory tracks the full 1T parameters despite sparse activation; quantization quality becomes the main lever.
- Long generations are expensive: cap `max_tokens` per tool step in agent clients to bound runaway loops.
- Modified MIT is not OSI MIT; redistribution and hosted-service terms need a license read.

## Security and trust
- Pin checkpoint SHAs, load safetensors, and keep tool execution sandboxed; agent-tuned models will happily run multi-step tool plans.
- Review the checkpoint LICENSE before any commercial deployment.

## Version notes
- Family recorded at `Kimi-K2.6` (verified 2026-12-11 via Hugging Face API and config).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Modified MIT license_name | HF API Kimi-K2.6 | 2026-12-11 |
| `ev-002` | 256K context, 98304 max generation in evals | K2.6 README | 2026-12-11 |
| `ev-003` | 384 experts, 8/token, vision tower | HF config.json | 2026-12-11 |
| `ev-004` | K2-Instruct-0905 sibling checkpoint | HF API | 2026-12-11 |

**Unknowns:** Per-step tool-token limits in agent harnesses vary by client; the 49152 per-step figure is an evaluation setting, not a hard cap.
