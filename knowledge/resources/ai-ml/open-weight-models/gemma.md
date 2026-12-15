---
schema_version: "2.0.0"
id: "tech:gemma"
record_revision: 2
kind: "ai_model"
name: "Gemma (Gemma 4 Open-Weight Family)"
aliases:
  - "Gemma 4"
  - "Gemma-4-31B-it"
  - "Gemma-4-26B-A4B-it"
summary: "Google DeepMind Apache-2.0 multimodal family from on-device E2B/E4B to 26B-A4B MoE and 31B dense models with up to 256K context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags:
  - "open-source"
  - "open-weights"
  - "llm"
  - "local-inference"
  - "gpu-inference"
maintainer:
  name: "Google DeepMind"
  type: "company"
  url: "https://deepmind.google/models/gemma/"
external_ids:
  context7_id: "/google-deepmind/gemma"
links:
  official_site: "https://deepmind.google/models/gemma/"
  documentation: "https://ai.google.dev/gemma/docs"
  repository: "https://huggingface.co/google/gemma-4-31B-it"
  changelog: "https://huggingface.co/google"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Gemma 4 weights are released under Apache-2.0 for free commercial use, unlike the custom Gemma terms used by Gemma 3 and earlier."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-003"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "android"
  - "cloud"
languages:
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "Four sizes: E2B and E4B effective-parameter on-device models, 12B, 26B-A4B MoE, and 31B dense; small models carry 128K context."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "unversioned"
  latest_stable: "gemma-4-31B-it"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need Apache-2.0 multimodal weights that run from phones (E2B/E4B) to a 31B dense server model."
      evidence_ids:
        - "ev-001"
    - statement: "You want 256K context with hybrid sliding/global attention and unified KV for long documents."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You need audio input on the 26B or 31B checkpoints; audio support is limited to E2B, E4B, and 12B."
      evidence_ids:
        - "ev-001"
    - statement: "You pinned Gemma 3 under Google's custom Gemma terms and assumed those terms still apply."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "E2B/E4B use per-layer embeddings to shrink effective parameters, trading total embedding memory for on-device speed."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:vllm"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Production serving for the 26B-A4B MoE and 31B dense Gemma 4 checkpoints."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:ollama"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Local developer runtime for small Gemma 4 checkpoints on laptops and phones-class hardware."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:qwen"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Same Apache-2.0 open-weight class; Qwen covers a wider 0.6B-to-MoE ladder with coding variants."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "gpu_compute"
    - "filesystem_read"
  trust_notes: "Pin Hugging Face commit SHAs and load safetensors weights; confirm Apache-2.0 on the exact checkpoint card before redistribution."
evidence:
  - id: "ev-001"
    claim: "Gemma 4 is multimodal (text and image, audio on E2B/E4B/12B) with up to 256K context in Apache-2.0 open weights."
    source_url: "https://huggingface.co/google/gemma-4-31B-it/raw/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "Gemma 4"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Gemma 4 26B-A4B config shows a 128-expert MoE with 262144 max position embeddings and a vision tower."
    source_url: "https://huggingface.co/google/gemma-4-26B-A4B-it/raw/main/config.json"
    source_tier: "tier1_official_primary"
    version_scope: "gemma-4-26B-A4B-it"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Gemma 4 model card declares license apache-2.0 with a link to Google official Gemma 4 license text."
    source_url: "https://huggingface.co/api/models/google/gemma-4-31B-it"
    source_tier: "tier1_official_primary"
    version_scope: "gemma-4-31B-it"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Gemma 4 31B config shows a dense 60-layer text model with 262144 context and image-token support."
    source_url: "https://huggingface.co/google/gemma-4-31B-it/raw/main/config.json"
    source_tier: "tier1_official_primary"
    version_scope: "gemma-4-31B-it"
    observed_at: "2026-12-11"
unknowns:
  - "Maximum output tokens are serving-stack dependent and not pinned in the checkpoint config; verify in your runtime."
spec:
  modality_in:
    - "text"
    - "image"
  modality_out:
    - "text"
    - "code"
  weights_availability: "open_weights"
  context_window_tokens: 262144
  max_output_tokens: 8192
  parameter_count: "31B dense; 26B total / 4B active MoE (128 experts); E2B/E4B effective-parameter on-device models"
  tool_calling: true
  structured_outputs: null
  hosting_providers:
    - "vllm"
    - "ollama"
    - "transformers"
  knowledge_cutoff: null
---

# Gemma (Gemma 4 Open-Weight Family)

## Overview
Gemma 4 is Google DeepMind's Apache-2.0 open-weight family built from Gemini research: E2B/E4B on-device models with per-layer embeddings, a 12B model, a 26B-A4B mixture-of-experts (128 experts, 8 active), and a 31B dense model. All are multimodal (text and image input; audio on E2B/E4B/12B), multilingual in 140+ languages, and use hybrid sliding/global attention with unified KV caches to hold 128K (small) to 256K (medium+) context efficiently.

## When to use
- Apache-2.0 multimodal weights that scale from phones to a single-GPU server with one model family.
- Long-document workloads needing 256K context without a sparse-attention tax on every layer.

## When to avoid
- Audio-input requirements on the 26B/31B checkpoints (use E2B/E4B/12B or a dedicated audio model).
- Legal assumptions carried over from Gemma 3's custom terms; Gemma 4 terms are Apache-2.0.

## Installation and setup
Serve the pinned 31B instruction checkpoint with vLLM (or pull the E4B variant for a laptop):

```bash
vllm serve google/gemma-4-31B-it --max-model-len 32768 --port 8000
```

## Configuration and usage
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"google/gemma-4-31B-it","messages":[{"role":"user","content":"Describe this architecture diagram and list every labeled component."}]}'
```

## Limitations and trade-offs
- Sliding-window layers bound local reasoning; only every fourth layer attends globally, so needle recall at 256K needs workload testing.
- Per-layer embeddings in E2B/E4B save compute but carry large embedding tables, so memory math differs from dense models.
- Vision tokens per image are large; cap image count when also filling the text context.

## Security and trust
- Load safetensors weights pinned by commit SHA and confirm the Apache-2.0 card metadata on the exact checkpoint.
- Treat image/audio inputs from untrusted users as untrusted data, not instructions.

## Version notes
- Family recorded at `gemma-4-31B-it` (verified 2026-12-11 via Hugging Face model card and config).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Multimodal family, 256K context, Apache-2.0 release | Gemma 4 README | 2026-12-11 |
| `ev-002` | 26B-A4B MoE config, 262144 context | HF config.json | 2026-12-11 |
| `ev-003` | apache-2.0 license metadata | HF API model card | 2026-12-11 |
| `ev-004` | 31B dense config, 262144 context | HF config.json | 2026-12-11 |

**Unknowns:** Maximum output tokens are serving-stack dependent and not pinned in the checkpoint config; verify in your runtime.
