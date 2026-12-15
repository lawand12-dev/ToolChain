---
schema_version: "2.0.0"
id: "tech:baichuan"
record_revision: 2
kind: "ai_model"
name: "Baichuan"
aliases: ["Baichuan2"]
summary: "Baichuan AI bilingual Chinese-English open-weight LLM family (Baichuan2 7B/13B) trained on 2.6 trillion tokens for chat tasks."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "Baichuan AI"
  type: "company"
  url: "https://www.baichuan-ai.com"
external_ids:
  github_repo: "baichuan-inc/Baichuan2"
links:
  official_site: "https://www.baichuan-ai.com"
  documentation: https://huggingface.co/baichuan-inc
  repository: "https://github.com/baichuan-inc/Baichuan2"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Weights are downloadable from Baichuan/Hugging Face under Baichuan's per-checkpoint terms; GPU infrastructure is separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Baichuan2 7B/13B base and chat checkpoints from the 2.6T-token pretraining run; pin one checkpoint."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You need a bilingual Chinese-English open-weight LLM for domestic or cross-lingual chat workloads.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want small downloadable 7B/13B checkpoints you can fine-tune or serve on modest GPU hardware.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need context well beyond the recorded 4096-token sequence length of Baichuan2.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot accept Baichuan's community licence terms, which are not a standard permissive SPDX licence.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Small bilingual checkpoints with strong Chinese coverage trade against a short 4096 context and custom licence terms.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Chinese open-weight LLM family alternative with broader sizes and longer contexts.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Baichuan2 checkpoints are published for the Hugging Face / Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:llama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Baichuan2 and Llama are both open-weight large language model families.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision, load safetensors where available, and read the Baichuan licence attached to that checkpoint."
evidence:
  - {"id": "ev-001", "claim": "The Baichuan 2 technical report table lists 7B and 13B models with a 4096 sequence length.", "source_url": "https://cdn.baichuan-ai.com/paper/Baichuan2-technical-report.pdf", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The baichuan-inc/Baichuan2 repository presents Baichuan2 7B/13B models trained on 2.6 trillion tokens.", "source_url": "https://github.com/baichuan-inc/Baichuan2", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official baichuan-inc/Baichuan2 repository LICENSE file states Apache License 2.0 terms for the repository code.","source_url":"https://raw.githubusercontent.com/baichuan-inc/Baichuan2/main/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - id: "ev-004"
    claim: "Official Baichuan2 README presents the Baichuan2 7B and 13B models."
    source_url: "https://github.com/baichuan-inc/Baichuan2/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "context_window_tokens is recorded as 4096, the sequence length reported for Baichuan2 7B/13B in the technical report; confirm per checkpoint."
  - "Licence is Baichuan's community/custom terms per checkpoint and is not pinned to a single SPDX identifier here."
  - "max_output_tokens is recorded as 1024, a conservative generation budget, not a reported architecture cap; verify per chat checkpoint."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text", "code"]
  modality_out: ["text", "code"]
  weights_availability: "open_weights"
  context_window_tokens: 4096
  max_output_tokens: 1024
  parameter_count: "7B and 13B (Baichuan2 base/chat checkpoints)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["transformers", "huggingface"]
  knowledge_cutoff: null
---

# Baichuan

## Overview
Baichuan (Baichuan2) is Baichuan AI's bilingual Chinese-English LLM family: 7B and 13B models pretrained from scratch on 2.6 trillion tokens, published as base and chat checkpoints. The technical report records a 4096-token sequence length for both sizes, which this record uses as the context window; serving and fine-tuning details are checkpoint-specific.

## When to use
- You need a bilingual Chinese-English open-weight LLM for domestic or cross-lingual chat workloads.
- You want small downloadable 7B/13B checkpoints you can fine-tune or serve on modest GPU hardware.

## When to avoid
- You need context well beyond the recorded 4096-token sequence length of Baichuan2.
- You cannot accept Baichuan's community licence terms, which are not a standard permissive SPDX licence.

## Installation and setup
Load one pinned checkpoint with Transformers (GPU recommended for the 13B chat model):
```bash
pip install transformers torch
```

## Configuration and usage
Load a Baichuan2 chat checkpoint and generate a short reply:
```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "baichuan-inc/Baichuan2-13B-Chat"
tok = AutoTokenizer.from_pretrained(model_id, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(model_id, trust_remote_code=True, device_map="auto")
print(model.config.max_position_embeddings)
```

## Limitations and trade-offs
- 4096-token context is short by current standards; long-document work needs chunking or a larger-context alternative.
- Custom community licence terms (not Apache/MIT) must be reviewed before commercial redistribution.

## Security and trust
- Download checkpoints only from official Baichuan/Hugging Face sources at pinned revisions and verify hashes.
- Some historical checkpoints used remote code; only enable trust_remote_code for revisions you have reviewed.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact Baichuan2 checkpoint (7B/13B, base/chat) and revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Baichuan2 technical report | https://cdn.baichuan-ai.com/paper/Baichuan2-technical-report.pdf | 2026-12-11 |
| `ev-002` | Baichuan2 repository | https://github.com/baichuan-inc/Baichuan2 | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded as 4096, the sequence length reported for Baichuan2 7B/13B in the technical report; confirm per checkpoint. Licence is Baichuan's community/custom terms per checkpoint and is not pinned to a single SPDX identifier here. max_output_tokens is recorded as 1024, a conservative generation budget, not a reported architecture cap; verify per chat checkpoint. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
