---
schema_version: "2.0.0"
id: "tech:mixtral"
record_revision: 2
kind: "ai_model"
name: "Mixtral (Mistral AI)"
aliases: ["Mixtral 8x7B", "Mixtral 8x22B"]
summary: "Apache-2.0 sparse mixture-of-experts open-weight LLM (Mixtral 8x7B, 47B total/13B active) with a 32k context window for self-hosted inference."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-source", "open-weights", "self-hosted", "llm", "gpu-inference", "local-inference"]
maintainer:
  name: "Mistral AI"
  type: "company"
  url: "https://mistral.ai"
external_ids:
  purl: "pkg:huggingface/mistralai/Mixtral-8x7B-Instruct-v0.1"
links:
  official_site: "https://mistral.ai/news/mixtral-of-experts/"
  documentation: "https://docs.mistral.ai/models/mixtral-8x7b-0-1"
  repository: "https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open weights free to download and self-host; GPU infrastructure and serving costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Open weights remain downloadable; Mistral docs mark the hosted Mixtral 8x7B v0.1 model retired since 2025-03-30, so pin self-hosted checkpoints."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need Apache-2.0 MoE open weights with roughly 13B active parameters per token and a 32k context window, self-hosted.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a sparse-expert alternative within the Mistral family for multilingual chat/code generation on your own GPUs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a currently hosted or vendor-supported Mixtral endpoint; Mistral retired the hosted v0.1 model in March 2025.", "evidence_ids": ["ev-002"]}
    - {"statement": "You cannot fit about 47B total parameters (bf16) or need frontier reasoning from a current flagship model instead.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "MoE efficiency (13B active of 47B total) trades against full-weight memory footprint and an ageing v0.1 checkpoint.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:mistral", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Dense Apache-2.0 Mistral family record tech:mistral covers 7B-to-Small checkpoints; Mixtral is its sparse MoE sibling.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Self-hosted serving of pinned Mixtral checkpoints through an OpenAI-compatible server.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Current Apache-2.0 dense/MoE family alternative with a broader size ladder and newer checkpoints.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact Hugging Face revision and load safetensors only; verify checkpoint hashes before serving and never enable untrusted remote code."
evidence:
  - {"id": "ev-001", "claim": "Mistral AI released Mixtral 8x7B as a sparse mixture-of-experts model with open weights licensed under Apache 2.0 and handling a 32k context.", "source_url": "https://mistral.ai/news/mixtral-of-experts/", "source_tier": "tier1_official_primary", "version_scope": "8x7B v0.1", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Mistral documentation lists Mixtral 8x7B base and instruct weights as Apache 2.0, about 47B total and 13B active parameters, with a 32K context; the hosted model is retired since 2025-03-30.", "source_url": "https://docs.mistral.ai/models/mixtral-8x7b-0-1", "source_tier": "tier1_official_primary", "version_scope": "8x7B v0.1", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Hugging Face model card for mistralai/Mixtral-8x7B-Instruct-v0.1 declares license apache-2.0 with library_name vllm and base_model Mixtral-8x7B-v0.1.", source_url: "https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1", source_tier: "tier1_official_primary", version_scope: "8x7B v0.1", observed_at: "2026-12-15"}
unknowns:
  - "Family record tech:mistral already exists for dense Mistral checkpoints; this record covers the sparse Mixtral MoE checkpoints only, and per-checkpoint revisions must be pinned."
  - "Conservative max_output_tokens 8192 asserted here; actual generation limits depend on the serving stack (vLLM/Transformers) and prompt length."
  - "Latest stable version is not asserted here; pin the exact checkpoint revision from Hugging Face at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 32768
  max_output_tokens: 8192
  parameter_count: "47B total, 13B active per token (Mixtral 8x7B)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: ["bf16"]
  hosting_providers: ["vllm", "ollama", "huggingface"]
  knowledge_cutoff: null
---

# Mixtral (Mistral AI)

## Overview
Mixtral 8x7B is Mistral AI's sparse mixture-of-experts (SMoE) open-weight LLM: eight expert feed-forward blocks per layer with a router activating two per token, giving about 47B total parameters but only about 13B active per token. The base and instruct weights are Apache-2.0 with a 32k context window, positioned for self-hosted multilingual and code-generation serving rather than as a hosted API.

## When to use
- You need Apache-2.0 MoE open weights with roughly 13B active parameters per token and a 32k context window, self-hosted.
- You want a sparse-expert alternative within the Mistral family for multilingual chat/code generation on your own GPUs.

## When to avoid
- You need a currently hosted or vendor-supported Mixtral endpoint; Mistral retired the hosted v0.1 model in March 2025.
- You cannot fit about 47B total parameters (bf16) or need frontier reasoning from a current flagship model instead.

## Installation and setup
Download a pinned instruct checkpoint and serve it with vLLM (weights are downloaded separately):
```bash
vllm serve mistralai/Mixtral-8x7B-Instruct-v0.1
```

## Configuration and usage
Send a chat request to the local OpenAI-compatible endpoint:
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"mistralai/Mixtral-8x7B-Instruct-v0.1","messages":[{"role":"user","content":"Summarize this ticket."}]}'
```

## Limitations and trade-offs
- All 47B weights must fit in memory even though only about 13B activate per token; budget VRAM for bf16 or quantize deliberately.
- The v0.1 checkpoint is old and its hosted endpoint is retired; benchmark against newer dense/MoE alternatives before committing.

## Security and trust
- Pin the exact Hugging Face commit SHA, load safetensors only, and never enable `trust_remote_code` for checkpoint repos.
- Treat prompts/documents sent to a self-hosted server as your own data responsibility; bind the endpoint to trusted networks.

## Version notes
- Checkpoints are identified by Hugging Face revision (`Mixtral-8x7B-Instruct-v0.1`); there is no semver release line to pin automatically.
- Mistral docs mark the hosted Mixtral 8x7B v0.1 model retired since 2025-03-30; self-hosted weights remain the supported path here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mixtral release, Apache 2.0, 32k context | https://mistral.ai/news/mixtral-of-experts/ | 2026-12-11 |
| `ev-002` | Apache 2.0, 47B/13B, 32K context, retired hosted model | https://docs.mistral.ai/models/mixtral-8x7b-0-1 | 2026-12-11 |

**Unknowns:** Family record tech:mistral already exists for dense Mistral checkpoints; this record covers the sparse Mixtral MoE checkpoints only, and per-checkpoint revisions must be pinned. Conservative max_output_tokens 8192 asserted here; actual generation limits depend on the serving stack (vLLM/Transformers) and prompt length. Latest stable version is not asserted here; pin the exact checkpoint revision from Hugging Face at adoption time.
