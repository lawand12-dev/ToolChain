---
schema_version: 2.0.0
id: tech:glm
record_revision: 3
kind: ai_model
name: GLM (GLM-4.5 & GLM-4.6 Open-Weight Family)
aliases:
- glm-4.5
- glm-4.6
- zhipu-glm
summary: Z.ai's open-weight MoE LLM family (GLM-4.5/4.6, 355B total / 32B active) for reasoning, coding, and agentic tool use, released under MIT for the weights.
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-source
- open-weights
- llm-api
- gpu-inference
- local-inference
maintainer:
  name: Z.ai (Zhipu AI)
  type: company
  url: https://z.ai
external_ids:
  github_repo: zai-org/GLM-4.5
  purl: pkg:huggingface/zai-org/GLM-4.6
  context7_id: /zai-org/glm-4.5
links:
  official_site: https://z.ai
  documentation: https://github.com/zai-org/GLM-4.5/blob/main/README.md
  repository: https://github.com/zai-org/GLM-4.5
  changelog: https://huggingface.co/zai-org/GLM-4.6
  security_advisories: https://github.com/zai-org/GLM-4.5/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Weights MIT-licensed (per project README); hosted Z.ai API usage is billed separately. Inference repo code is Apache-2.0.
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
  note: GLM-4.6 specs verified from the zai-org/GLM-4.5 README on 2026-12-11 (200K context, 355B-A32B, MIT weights; the same README now also lists GLM-4.7).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: GLM-4.6
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You need a frontier-class open-weight reasoning/coding model for agentic workflows that supports tool calling and long (200K) contexts.
    evidence_ids:
    - ev-002
  - statement: You self-host MoE inference (FP8 on multi-GPU) and want MIT-licensed weights without per-model license negotiation.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You have a single consumer GPU at home; a 355B MoE (even FP8/quantized) belongs on multi-GPU or hosted inference, while smaller quants trade quality.
    evidence_ids:
    - ev-002
  - statement: You need vendor support/SLA on model behavior; use the hosted Z.ai API (or a cloud provider) rather than self-hosted weights.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Top-tier open weights with a permissive license, traded against very large serving footprint (355B MoE) and fast-moving family revisions (4.5 -> 4.6 -> 4.7).
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:vllm
  relation: integrates_with
  source_version_range: null
  target_version_range: '>=0.11'
  conditions: vLLM serves GLM-4.5/4.6 (incl. FP8) via its glm4_moe model implementation.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:sglang
  relation: integrates_with
  source_version_range: null
  target_version_range: '>=0.5'
  conditions: SGLang implements glm4_moe and serves GLM checkpoints through its OpenAI-compatible server.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:deepseek
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Comparable open-weight MoE reasoning/coding family from a Chinese lab; GLM-4.6 emphasizes agentic coding and tool use.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qwen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Alibaba's Qwen family is the other leading open-weight MoE family with dense serving tooling (Ollama, llama.cpp).
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: 2.1
  permissions_required:
  - gpu_access
  - outbound_network
  trust_notes: Download weights only from the official zai-org Hugging Face repos (pinned revision), checksum them, and treat downloaded checkpoints as untrusted code-adjacent artifacts until verified.
evidence:
- id: ev-001
  claim: Project README (zai-org/GLM-4.5) states GLM-4.5/4.6 weights are released under MIT while the repo LICENSE file (Apache-2.0 via GitHub API) covers code; this record licenses the weights.
  source_url: https://github.com/zai-org/GLM-4.5/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: GLM-4.6
  observed_at: '2026-12-11'
- id: ev-002
  claim: README states GLM-4.6 expanded the context window from 128K to 200K tokens and supports tool use during inference.
  source_url: https://github.com/zai-org/GLM-4.5/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: GLM-4.6
  observed_at: '2026-12-11'
- id: ev-003
  claim: README model table lists GLM-4.6 and GLM-4.6-FP8 at 355B-A32B (355B total, 32B active) in BF16/FP8, with vLLM/SGLang/Transformers implementations.
  source_url: https://github.com/zai-org/GLM-4.5/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: GLM-4.6
  observed_at: '2026-12-11'
- id: ev-004
  claim: README notes GLM-4.7 is now listed in the same repo; this record pins the fully documented GLM-4.6 specifications.
  source_url: https://github.com/zai-org/GLM-4.5/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: GLM-4.7
  observed_at: '2026-12-11'
unknowns:
- Maximum output tokens are host/serving-stack dependent (no single value is stated in the README); the spec uses a conservative generation budget — confirm per serving engine (vLLM/SGLang/Ollama) before SLA commitments.
spec:
  modality_in:
  - text
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 200000
  max_output_tokens: 8192
  parameter_count: 355B total / 32B active (GLM-4.6 MoE)
  tool_calling: true
  structured_outputs: true
  quantization_formats:
  - bf16
  - fp8
  - GGUF (community/Ollama)
  hosting_providers:
  - vllm
  - sglang
  - ollama
  - huggingface
  knowledge_cutoff: null
---

# GLM (GLM-4.5 & GLM-4.6 Open-Weight Family)

## Overview
GLM is Z.ai's flagship open-weight family: GLM-4.5 introduced a 355B-total/32B-active MoE hybrid-reasoning design, and GLM-4.6 expanded the context window to 200K tokens with stronger coding and agentic tool use. The weights (BF16 and FP8) are MIT-licensed per the project README — the inference code in the GitHub repo is Apache-2.0 — and implementations exist in Transformers, vLLM, and SGLang. The family's center of gravity is long-horizon coding agents: interleaved/preserved thinking across tool calls and terminal-task performance.

## When to use
- You need a frontier-class open-weight reasoning/coding model for agentic workflows that supports tool calling and long (200K) contexts.
- You self-host MoE inference (FP8 on multi-GPU) and want MIT-licensed weights without per-model license negotiation.
- You evaluate open-weight coding agents (SWE-bench-style tasks, terminal agents) alongside DeepSeek/Qwen families.

## When to avoid
- You have a single consumer GPU at home; a 355B MoE (even FP8/quantized) belongs on multi-GPU or hosted inference, while smaller quants trade quality.
- You need vendor support/SLA on model behavior; use the hosted Z.ai API (or a cloud provider) rather than self-hosted weights.

## Installation and setup
Serve the pinned FP8 checkpoint with vLLM (or pull the community Ollama build locally):

```bash
ollama run glm-4.6
```

## Configuration and usage
Datacenter serving with vLLM's OpenAI-compatible API (tensor-parallel across GPUs):

```bash
vllm serve zai-org/GLM-4.6-FP8 --tensor-parallel-size 8 --max-model-len 200000
```

## Limitations and trade-offs
- 355B total parameters even at FP8 need multi-GPU hosts (or heavy quantization with quality loss); it is not a laptop model in full fidelity.
- Family revisions arrive quickly (4.7 already supersedes 4.6 in the same README); pin checkpoint revisions and re-eval before swapping.
- Serving maximal context (200K) multiplies KV-cache memory; production max-model-len is usually set well below the window.

## Security and trust
- Fetch weights from `zai-org/*` Hugging Face repos at pinned revisions and verify checksums before loading into serving stacks.
- Keep prompts/documents sent to hosted GLM endpoints within your data-processing terms; self-hosting keeps data in-boundary.

## Version notes
This record pins **GLM-4.6** (200K context, 355B-A32B, MIT weights) as documented in the project README verified on 2026-12-11.
The same README now lists **GLM-4.7**; treat 4.7 specs as a separate verification before updating this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Project README (zai-org/GLM-4.5) states GLM-4.5/4.6 weights are released under MIT while the repo LICENSE file (Apache-2.0 via GitHub API) covers code; this record licenses the weights. | github.com | 2026-12-11 |
| `ev-002` | README states GLM-4.6 expanded the context window from 128K to 200K tokens and supports tool use during inference. | github.com | 2026-12-11 |
| `ev-003` | README model table lists GLM-4.6 and GLM-4.6-FP8 at 355B-A32B (355B total, 32B active) in BF16/FP8, with vLLM/SGLang/Transformers implementations. | github.com | 2026-12-11 |
| `ev-004` | README notes GLM-4.7 is now listed in the same repo; this record pins the fully documented GLM-4.6 specifications. | github.com | 2026-12-11 |

**Unknowns:** Maximum output tokens are host/serving-stack dependent (no single value is stated in the README); the spec uses a conservative generation budget — confirm per serving engine (vLLM/SGLang/Ollama) before SLA commitments.
