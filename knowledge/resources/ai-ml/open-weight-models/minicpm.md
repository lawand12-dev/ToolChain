---
schema_version: "2.0.0"
id: "tech:minicpm"
record_revision: 2
kind: "ai_model"
name: "MiniCPM"
aliases: ["MiniCPM-V", "MiniCPM4"]
summary: "OpenBMB family of small open-weight LLMs (MiniCPM text and MiniCPM-V vision checkpoints) for on-device and local use."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "local-inference", "python"]
maintainer:
  name: "OpenBMB"
  type: "community"
  url: "https://github.com/OpenBMB"
external_ids:
  github_repo: "OpenBMB/MiniCPM"
links:
  official_site: "https://huggingface.co/openbmb"
  documentation: "https://github.com/OpenBMB/MiniCPM/blob/HEAD/README.md"
  repository: "https://github.com/OpenBMB/MiniCPM"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Weights are downloadable from OpenBMB/Hugging Face under per-checkpoint terms; your hardware is separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Small text (MiniCPM4/5) and vision-language (MiniCPM-V) checkpoints from OpenBMB; pin one checkpoint."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: '5.0'
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need a small open-weight LLM you can run on-device or on modest local hardware.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want downloadable text or vision-language checkpoints to fine-tune for a narrow local task.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need frontier reasoning quality; a larger open-weight or hosted frontier model fits better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot accept per-checkpoint custom licence terms, which are not a single SPDX licence.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Very small downloadable checkpoints trade against capability ceiling and widely varying per-checkpoint context.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Small open-weight LLM family alternative with broader size and context options.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MiniCPM checkpoints are published for the Hugging Face / Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MiniCPM checkpoints are published on Hugging Face Hub, including MiniCPM4-8B."
    status: "verified"
    evidence_ids: ["ev-001", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision, load safetensors where available, and read the licence attached to that checkpoint."
evidence:
  - {"id": "ev-001", "claim": "OpenBMB publishes MiniCPM checkpoints including the 8B-class MiniCPM4-8B text model on Hugging Face.", "source_url": "https://huggingface.co/openbmb/MiniCPM4-8B", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The OpenBMB/MiniCPM repository presents the MiniCPM model family and its checkpoints.", "source_url": "https://github.com/OpenBMB/MiniCPM", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official OpenBMB/MiniCPM LICENSE file is the Apache License, Version 2.0 text.", source_url: "https://raw.githubusercontent.com/OpenBMB/MiniCPM/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official OpenBMB/MiniCPM release 5.0 confirms MiniCPM version 5.0."
    source_url: "https://github.com/OpenBMB/MiniCPM/releases/tag/5.0"
    source_tier: "tier1_official_primary"
    version_scope: "5.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Hugging Face site presents the Hub for publishing and sharing machine-learning models and datasets."
    source_url: "https://huggingface.co/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "context_window_tokens is recorded as 4096, a conservative floor across checkpoints; later releases report far larger windows (131072+), confirm per checkpoint."
  - "Licence is OpenBMB per-checkpoint terms and is not pinned to a single SPDX identifier here."
  - "max_output_tokens is recorded as 1024, a conservative generation budget, not a reported architecture cap; verify per checkpoint."
  - "Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision."
spec:
  modality_in: ["text", "image"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 4096
  max_output_tokens: 1024
  parameter_count: "Small class (roughly 1B-8B) across MiniCPM text and MiniCPM-V vision checkpoints"
  tool_calling: null
  structured_outputs: null
  quantization_formats: ["GGUF"]
  hosting_providers: ["transformers", "huggingface"]
  knowledge_cutoff: null
---

# MiniCPM

## Overview
MiniCPM is OpenBMB's family of small open-weight models: text-only MiniCPM checkpoints (MiniCPM4/5 generations) and MiniCPM-V vision-language checkpoints, sized for phones, laptops, and modest GPUs. Context length varies sharply by generation — early vision checkpoints used 4096 tokens while newer text releases report 131072+ — so this record pins the conservative 4096 floor and asks adopters to confirm the chosen checkpoint.

## When to use
- You need a small open-weight LLM you can run on-device or on modest local hardware.
- You want downloadable text or vision-language checkpoints to fine-tune for a narrow local task.

## When to avoid
- You need frontier reasoning quality; a larger open-weight or hosted frontier model fits better.
- You cannot accept per-checkpoint custom licence terms, which are not a single SPDX licence.

## Installation and setup
Load one pinned checkpoint with Transformers (GPU or capable CPU for the larger sizes):
```bash
pip install transformers torch
```

## Configuration and usage
Load a MiniCPM text checkpoint and generate a short reply:
```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "openbmb/MiniCPM4-8B"
tok = AutoTokenizer.from_pretrained(model_id, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(model_id, trust_remote_code=True, device_map="auto")
print(model.config.max_position_embeddings)
```

## Limitations and trade-offs
- Small checkpoints cap reasoning and knowledge quality well below frontier models; benchmark your task first.
- Per-checkpoint context and licence terms vary by generation; the recorded 4096 floor understates newer checkpoints.

## Security and trust
- Download checkpoints only from official OpenBMB/Hugging Face sources at pinned revisions and verify hashes.
- Some historical checkpoints used remote code; only enable trust_remote_code for revisions you have reviewed.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact MiniCPM generation, size, and revision you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MiniCPM4-8B checkpoint (Hugging Face) | https://huggingface.co/openbmb/MiniCPM4-8B | 2026-12-11 |
| `ev-002` | OpenBMB MiniCPM repository | https://github.com/OpenBMB/MiniCPM | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded as 4096, a conservative floor across checkpoints; later releases report far larger windows (131072+), confirm per checkpoint. Licence is OpenBMB per-checkpoint terms and is not pinned to a single SPDX identifier here. max_output_tokens is recorded as 1024, a conservative generation budget, not a reported architecture cap; verify per checkpoint. Latest stable version is not asserted here; checkpoint family is unversioned, pin the exact checkpoint and revision.
