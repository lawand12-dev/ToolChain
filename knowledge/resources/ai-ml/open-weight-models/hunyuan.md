---
schema_version: "2.0.0"
id: "tech:hunyuan"
record_revision: 1
kind: "ai_model"
name: "Tencent Hunyuan"
aliases: ["Hunyuan", "Hy3"]
summary: "Tencent Hunyuan family of open-weight Chinese LLMs spanning small dense models to large MoE flagships with long context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "Tencent"
  type: "company"
  url: "https://www.tencent.com"
links:
  official_site: "https://hunyuan.tencent.com"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-Tencent-Hunyuan-Community-License-Agreement
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Weights are downloadable from Tencent/Hugging Face under per-checkpoint terms; GPU infrastructure is separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Dense small models through MoE flagships (incl. Hy3 preview/GA); pin one checkpoint and its licence."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You need a Chinese-ecosystem open-weight LLM, from small dense edge models to large MoE flagships.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want long-context downloadable checkpoints you can fine-tune or serve on your own GPUs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You cannot accept Tencent's per-checkpoint community/custom licence terms for a given release.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need the smallest possible runtime; the flagship MoE checkpoints are hundreds of gigabytes.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Broad size range with long context trades against heavyweight flagship checkpoints and custom licences.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Chinese open-weight LLM family alternative with a different size and licence spread.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hunyuan checkpoints are published for the Hugging Face / Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision, load safetensors where available, and read the licence attached to that checkpoint."
evidence:
  - {"id": "ev-001", "claim": "Tencent publishes Hunyuan checkpoints including the Hy3 flagship on Hugging Face under tencent/Hy3.", "source_url": "https://huggingface.co/tencent/Hy3", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Tencent presents the Hunyuan model family on its official Hunyuan site.", "source_url": "https://hunyuan.tencent.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:hunyuan: license.spdx (source: https://huggingface.co/tencent/HunyuanVideo/raw/main/LICENSE).'
    source_url: https://huggingface.co/tencent/HunyuanVideo/raw/main/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "context_window_tokens is recorded as 128000, a conservative floor: Hunyuan-Large instruct reports 128K while pretrained/Hy3 checkpoints report 256K; confirm per checkpoint."
  - "Licence is Tencent per-checkpoint community/custom terms (some releases differ) and is not pinned to a single SPDX identifier here."
  - "max_output_tokens is recorded as 4096, a conservative generation budget, not a reported architecture cap; verify per checkpoint."
  - "Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision."
spec:
  modality_in: ["text", "code"]
  modality_out: ["text", "code"]
  weights_availability: "open_weights"
  context_window_tokens: 128000
  max_output_tokens: 4096
  parameter_count: "0.5B dense to ~295B MoE (Hy3, 21B active) across Hunyuan checkpoints"
  tool_calling: null
  structured_outputs: null
  quantization_formats: ["FP8"]
  hosting_providers: ["transformers", "huggingface"]
  knowledge_cutoff: null
---

# Tencent Hunyuan

## Overview
Tencent Hunyuan is Tencent's open-weight LLM family, spanning small dense models (0.5B-7B class) for edge and consumer GPUs through large mixture-of-experts flagships such as Hy3 (reported ~295B total / 21B active parameters). Modern checkpoints report long native context — 128K for Hunyuan-Large instruct up to 256K for pretrained and Hy3 releases — so this record pins the conservative 128000 floor and requires per-checkpoint confirmation.

## When to use
- You need a Chinese-ecosystem open-weight LLM, from small dense edge models to large MoE flagships.
- You want long-context downloadable checkpoints you can fine-tune or serve on your own GPUs.

## When to avoid
- You cannot accept Tencent's per-checkpoint community/custom licence terms for a given release.
- You need the smallest possible runtime; the flagship MoE checkpoints are hundreds of gigabytes.

## Installation and setup
Load one pinned checkpoint with Transformers and a quantization/serving stack sized to the checkpoint:
```bash
pip install transformers torch
```

## Configuration and usage
Load a Hunyuan checkpoint and inspect its recorded context before generating:
```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "tencent/Hy3"
tok = AutoTokenizer.from_pretrained(model_id, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(model_id, trust_remote_code=True, device_map="auto")
print(model.config.max_position_embeddings)
```

## Limitations and trade-offs
- Flagship MoE weights are very large even quantized; small dense models trade capability for footprint.
- Per-checkpoint licence and context terms vary by release; the recorded floor understates 256K checkpoints.

## Security and trust
- Download checkpoints only from official Tencent/Hugging Face sources at pinned revisions and verify hashes.
- Some historical checkpoints used remote code; only enable trust_remote_code for revisions you have reviewed.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact Hunyuan checkpoint (dense/MoE, size) and revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Tencent Hy3 checkpoint (Hugging Face) | https://huggingface.co/tencent/Hy3 | 2026-12-11 |
| `ev-002` | Tencent Hunyuan official site | https://hunyuan.tencent.com | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded as 128000, a conservative floor: Hunyuan-Large instruct reports 128K while pretrained/Hy3 checkpoints report 256K; confirm per checkpoint. Licence is Tencent per-checkpoint community/custom terms (some releases differ) and is not pinned to a single SPDX identifier here. max_output_tokens is recorded as 4096, a conservative generation budget, not a reported architecture cap; verify per checkpoint. Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision.
