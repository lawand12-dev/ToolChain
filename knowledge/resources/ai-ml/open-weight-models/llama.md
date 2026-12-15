---
schema_version: "2.0.0"
id: "tech:llama"
record_revision: 3
kind: "ai_model"
name: "Llama (Llama 4 Scout & Maverick Open-Weight Family)"
aliases:
  - "Llama 4"
  - "Llama-4-Scout"
  - "Llama-4-Maverick"
summary: "Meta multimodal MoE family with 10M-token Scout context and 17B active parameters per token, released under the Llama 4 Community License."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags:
  - "source-available"
  - "open-weights"
  - "llm"
  - "gpu-inference"
  - "coding-agent"
maintainer:
  name: "Meta"
  type: "company"
  url: "https://www.llama.com"
external_ids:
  github_repo: "meta-llama/llama-models"
  context7_id: "/meta-llama/llama-models"
links:
  official_site: "https://www.llama.com"
  documentation: "https://dev.meta.ai/llama/docs/model-cards-and-prompt-formats/llama4"
  repository: "https://github.com/meta-llama/llama-models"
  changelog: "https://huggingface.co/meta-llama"
  pricing: null
  security_advisories: null
license:
  spdx: "LicenseRef-Llama-4-Community"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "free"
  summary: "Weights are free to download from Hugging Face under the Llama 4 Community License Agreement, subject to its usage thresholds and attribution terms."
  status: "verified"
  evidence_ids:
    - "ev-001"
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
  note: "Scout offers a 10M-token context window; Maverick trades context for depth with 1M tokens and 128 experts."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "unversioned"
  latest_stable: "Llama-4-Scout-17B-16E-Instruct"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need open weights with a 10M-token context window for long-document or whole-repository reasoning on your own GPUs."
      evidence_ids:
        - "ev-003"
    - statement: "You want a multimodal MoE model tuned for coding, tool-calling, and agentic systems that you can self-host."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You cannot accept the Llama 4 Community License conditions, including the 700M monthly-active-user threshold."
      evidence_ids:
        - "ev-001"
    - statement: "You want permissive Apache-2.0 or MIT weights with no attribution or acceptable-use constraints."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Scout serves 109B total parameters with only 17B active per token, so full weights must still fit GPU memory."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:vllm"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Production OpenAI-compatible serving for Llama 4 Scout and Maverick checkpoints."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:qwen"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Apache-2.0 alternative family with a full 0.6B-to-MoE size ladder and no licence thresholds."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:transformers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hugging Face model cards declare transformers as the library_name for Llama 4 checkpoints."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 4.5
  permissions_required:
    - "gpu_compute"
    - "filesystem_read"
    - "huggingface_token"
  trust_notes: "Downloads are gated on Hugging Face behind license acceptance; pin the exact checkpoint revision and review the 700M MAU clause before commercial use."
evidence:
  - id: "ev-001"
    claim: "Llama 4 Scout is a 109B-total, 17B-active multimodal MoE released under the Llama 4 Community License Agreement."
    source_url: "https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct"
    source_tier: "tier1_official_primary"
    version_scope: "Llama-4-Scout-17B-16E-Instruct"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Meta model cards describe Scout and Maverick as multimodal MoE models optimized for coding, tool-calling, and agentic systems."
    source_url: "https://dev.meta.ai/llama/docs/model-cards-and-prompt-formats/llama4"
    source_tier: "tier1_official_primary"
    version_scope: "Llama 4"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "AWS Bedrock model card lists Scout context window as 10M tokens, max output 8K tokens, knowledge cutoff Aug 2024."
    source_url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-meta-llama-4-scout-17b-instruct.html"
    source_tier: "tier1_official_primary"
    version_scope: "Llama-4-Scout-17B-16E-Instruct"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Llama 4 Maverick is the larger 128-expert sibling checkpoint in the same gated Hugging Face family."
    source_url: "https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct"
    source_tier: "tier1_official_primary"
    version_scope: "Llama 4"
    observed_at: "2026-12-11"
unknowns:
  - "Effective recall near the 10M-token tail depends on serving stack, rope scaling, and KV-cache budget; benchmark on your documents."
spec:
  modality_in:
    - "text"
    - "image"
  modality_out:
    - "text"
    - "code"
  weights_availability: "open_weights"
  context_window_tokens: 10485760
  max_output_tokens: 8192
  parameter_count: "109B total / 17B active per token (Scout, 16 experts); Maverick has 128 experts"
  tool_calling: true
  structured_outputs: null
  hosting_providers:
    - "vllm"
    - "sglang"
    - "transformers"
  knowledge_cutoff: "2024-08"
---

# Llama (Llama 4 Scout & Maverick Open-Weight Family)

## Overview
Llama 4 is Meta's open-weight multimodal mixture-of-experts family: Scout pairs 109B total parameters (17B active, 16 experts) with a 10M-token context window, while Maverick uses 128 experts for deeper reasoning at 1M context. Both accept text and image input, are tuned for coding, tool-calling, and agentic systems, and are gated on Hugging Face under the Llama 4 Community License Agreement.

## When to use
- Whole-repository or long-document reasoning where a 10M-token window removes chunking on Scout.
- Self-hosted multimodal coding agents that need downloadable weights rather than a hosted API.

## When to avoid
- Products over the 700M monthly-active-user licence threshold, or any use barred by the Llama Acceptable Use Policy.
- Teams that need unconditional Apache-2.0/MIT redistribution terms (prefer Qwen, Gemma 4, or gpt-oss).

## Installation and setup
Accept the license on the Hugging Face model page, then serve the pinned checkpoint with vLLM:

```bash
export HF_TOKEN=hf_replace_with_your_token
vllm serve meta-llama/Llama-4-Scout-17B-16E-Instruct --max-model-len 65536 --port 8000
```

## Configuration and usage
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"meta-llama/Llama-4-Scout-17B-16E-Instruct","messages":[{"role":"user","content":"Summarize the changes in this diff."}]}'
```

## Limitations and trade-offs
- All experts must fit in memory even though only 17B activate per token; Scout needs multi-GPU or heavy quantization on workstations.
- The 10M window is evaluated with 5D parallelism across 512 GPUs by Meta; usable context on a single node is far smaller.
- License conditions (thresholds, "Built with Llama" attribution, naming rules) travel with the weights.

## Security and trust
- Treat the HF token as a secret and pin checkpoint revisions by commit SHA for reproducible deployments.
- Review the Llama 4 Community License and Acceptable Use Policy before any commercial or hosted offering.

## Version notes
- Family recorded at `Llama-4-Scout-17B-16E-Instruct` (verified 2026-12-11 via Hugging Face and Meta model cards).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Scout size, MoE shape, Llama 4 Community License | Hugging Face Scout card | 2026-12-11 |
| `ev-002` | Scout/Maverick multimodal, coding, tool-calling | Meta model cards | 2026-12-11 |
| `ev-003` | 10M context, 8K max output, Aug 2024 cutoff | AWS Bedrock model card | 2026-12-11 |
| `ev-004` | Maverick sibling checkpoint | Hugging Face Maverick card | 2026-12-11 |

**Unknowns:** Effective recall near the 10M-token tail depends on serving stack, rope scaling, and KV-cache budget; benchmark on your documents.
