---
schema_version: "2.0.0"
id: "tech:ernie"
record_revision: 2
kind: "ai_model"
name: "ERNIE (Baidu)"
aliases: ["ERNIE 4.5", "ERNIE-4.5"]
summary: "Baidu ERNIE 4.5 family of Apache-2.0 open-weight text and vision-language models with 131072-token context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "local-inference", "python", "quantization"]
maintainer:
  name: "Baidu"
  type: "company"
  url: "https://www.baidu.com"
links:
  official_site: "https://huggingface.co/baidu"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Apache-2.0 downloadable weights; your GPU/cloud infrastructure and serving costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "ERNIE 4.5 open release (dense/MoE text and VL checkpoints on Hugging Face); pin one checkpoint and revision."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You need downloadable Baidu ERNIE weights with long context for self-hosted inference.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want Apache-2.0 text or vision-language checkpoints to fine-tune or serve locally.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need the smallest possible local model; ERNIE 4.5 families include very large MoE checkpoints.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot evaluate Chinese/English bilingual behaviour on your own tasks before adopting.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Open Apache-2.0 long-context checkpoints trade against wide size range and per-checkpoint tuning.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Bilingual open-weight LLM family alternative with a different size/context catalogue.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ERNIE 4.5 checkpoints are published for the Hugging Face / Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision, load safetensors where available, and review any remote code before enabling it."
evidence:
  - {"id": "ev-001", "claim": "Baidu publishes ERNIE-4.5 checkpoints on Hugging Face under an Apache-2.0 licence tag.", "source_url": "https://huggingface.co/baidu/ERNIE-4.5-VL-28B-A3B-PT", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Baidu Hugging Face organisation presents the ERNIE model family and its checkpoints.", "source_url": "https://huggingface.co/baidu", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "The Baidu models tab lists the organisation's models, including baidu/ERNIE-4.5-VL-28B-A3B-Thinking and baidu/ERNIE-4.5-VL-424B-A47B-PT checkpoints.", "source_url": "https://huggingface.co/baidu/models", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-16"}
  - {"id": "ev-004", "claim": "The checkpoint README metadata tags license apache-2.0 and pipeline_tag image-text-to-text; its License section states the ERNIE 4.5 models are provided under the Apache License 2.0.", "source_url": "https://huggingface.co/baidu/ERNIE-4.5-VL-28B-A3B-PT/blob/main/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-16"}
unknowns:
  - "Context window 131072 is the ERNIE 4.5 model-card length confirmed for flagship checkpoints; confirm per checkpoint before relying on it."
  - "max_output_tokens is recorded as 8192, a conservative generation budget, not a reported architecture cap; verify per checkpoint."
  - "Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision."
spec:
  modality_in: ["text", "image"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 131072
  max_output_tokens: 8192
  parameter_count: "Family spanning small dense to large MoE/VL checkpoints (e.g. 28B-A3B vision-language)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: ["GGUF"]
  hosting_providers: ["transformers", "huggingface"]
  knowledge_cutoff: null
---

# ERNIE (Baidu)

## Overview
ERNIE is Baidu's large-model family; the ERNIE 4.5 open release published Apache-2.0 text dense/MoE checkpoints and vision-language (VL) variants on Hugging Face for download and fine-tuning. Flagship model cards report a 131072-token context window, recorded here for the family with a per-checkpoint confirmation note.

## When to use
- You need downloadable Baidu ERNIE weights with long context for self-hosted inference.
- You want Apache-2.0 text or vision-language checkpoints to fine-tune or serve locally.

## When to avoid
- You need the smallest possible local model; ERNIE 4.5 families include very large MoE checkpoints.
- You cannot evaluate Chinese/English bilingual behaviour on your own tasks before adopting.

## Installation and setup
Load one pinned checkpoint with Transformers (choose a size your GPU can serve):
```bash
pip install transformers torch
```

## Configuration and usage
Load a pinned ERNIE checkpoint, checking its advertised context before generating:
```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "<pinned-baidu-ernie-checkpoint>"
tok = AutoTokenizer.from_pretrained(model_id, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(model_id, trust_remote_code=True, device_map="auto")
print(model.config.max_position_embeddings)
```

## Limitations and trade-offs
- Checkpoint sizes span orders of magnitude; the 131072 context does not make a 300B-class MoE locally runnable.
- Tool-calling, structured-output, and cutoff behaviour are per-checkpoint and not asserted here.

## Security and trust
- Download checkpoints only from official Baidu/Hugging Face sources at pinned revisions and verify hashes.
- Only enable trust_remote_code for revisions you have reviewed; treat weights as local code execution.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact ERNIE generation, size, modality, and revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Baidu ERNIE-4.5 VL checkpoint (Hugging Face) | https://huggingface.co/baidu/ERNIE-4.5-VL-28B-A3B-PT | 2026-12-11 |
| `ev-002` | Baidu organisation (Hugging Face) | https://huggingface.co/baidu | 2026-12-11 |

**Unknowns:** Context window 131072 is the ERNIE 4.5 model-card length confirmed for flagship checkpoints; confirm per checkpoint before relying on it. max_output_tokens is recorded as 8192, a conservative generation budget, not a reported architecture cap; verify per checkpoint. Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision.
