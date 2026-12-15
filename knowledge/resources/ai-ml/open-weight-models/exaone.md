---
schema_version: "2.0.0"
id: "tech:exaone"
record_revision: 2
kind: "ai_model"
name: "LG EXAONE"
aliases: ["EXAONE 4.5", "EXAONE MoE", "K-EXAONE", "EXAONE Deep"]
summary: "LG AI Research open-weight LLM family (EXAONE 4.x and EXAONE MoE) for multilingual reasoning and agentic tool use with a documented 256K context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "LG AI Research"
  type: "company"
  url: "https://www.lgresearch.ai"
links:
  official_site: "https://huggingface.co/LGAI-EXAONE"
  documentation: "https://huggingface.co/docs/transformers/model_doc/exaone4_5"
  repository: "https://github.com/LG-AI-EXAONE/EXAONE-4.5"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-EXAONE-AI-Model-License-Agreement-1.1-NC
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Weights are downloadable from Hugging Face under LG's per-checkpoint terms; GPU infrastructure is separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Generations differ: EXAONE 4.5 and the MoE (K-EXAONE) document 256K context, while EXAONE Deep checkpoints are smaller reasoning models."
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
    - {"statement": "You want LG's multilingual (including Korean) open-weight checkpoints for reasoning, coding, and tool-use workloads you can self-host.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a hybrid-attention long-context model optimised for memory-efficient long-document processing.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You cannot accept LG's per-checkpoint research/commercial terms without legal review of the exact checkpoint card.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need guaranteed 256K recall; effective long-context quality is checkpoint- and stack-dependent.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Long-context hybrid attention and multilingual strength trade against large MoE checkpoints and per-checkpoint licence review.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers documents EXAONE MoE and EXAONE 4.5 architectures for loading Hub checkpoints.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "vLLM serves EXAONE checkpoints for self-hosted production inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Apache-2.0 open-weight multilingual alternative family with a broad size ladder.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact LGAI-EXAONE checkpoint revision and read that checkpoint's licence card before commercial redistribution."
evidence:
  - {"id": "ev-001", "claim": "Hugging Face Transformers documentation for EXAONE MoE describes a 236B MoE (23B active) natively supporting a 256K context window.", "source_url": "https://huggingface.co/docs/transformers/model_doc/exaone_moe", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face Transformers documentation for EXAONE 4.5 states the context window supports up to 256K tokens.", "source_url": "https://huggingface.co/docs/transformers/model_doc/exaone4_5", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official EXAONE 3.0 LICENSE file in the LG-AI-EXAONE repository states the EXAONE AI Model License Agreement 1.1 - NC terms."
    source_url: "https://raw.githubusercontent.com/LG-AI-EXAONE/EXAONE-3.0/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "context_window_tokens is recorded as 262144 for EXAONE 4.5/MoE per Transformers docs; earlier and Deep generations differ, so confirm per checkpoint."
  - "max_output_tokens is recorded conservatively as 8192, not as a hard checkpoint cap; confirm generation limits in your serving stack."
  - "Licence terms vary by checkpoint generation; the exact family SPDX identifier was not pinned."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 262144
  max_output_tokens: 8192
  parameter_count: "EXAONE MoE: 236B total, 23B active; 4.5 and Deep generations vary by checkpoint"
  tool_calling: true
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["vllm", "transformers"]
  knowledge_cutoff: null
---

# LG EXAONE

## Overview
LG EXAONE is LG AI Research's open-weight LLM family, spanning EXAONE Deep reasoning checkpoints, the EXAONE 4.x dense line, and the K-EXAONE MoE model. Current 4.5/MoE documentation describes native 256K context with hybrid sliding/global attention for multilingual, agentic workloads across Korean, English, and other languages.

## When to use
- You want LG's multilingual (including Korean) open-weight checkpoints for reasoning, coding, and tool-use workloads you can self-host.
- You need a hybrid-attention long-context model optimised for memory-efficient long-document processing.

## When to avoid
- You cannot accept LG's per-checkpoint research/commercial terms without legal review of the exact checkpoint card.
- You need guaranteed 256K recall; effective long-context quality is checkpoint- and stack-dependent.

## Installation and setup
Serve one pinned checkpoint with vLLM or load it with Transformers (pin the exact LGAI-EXAONE revision):
```bash
# vllm serve <pinned-exaone-checkpoint> --max-model-len 32768 --port 8000
pip install vllm transformers
```

## Configuration and usage
Call the locally served endpoint through an OpenAI-compatible client:
```python
import os
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key=os.environ.get("LOCAL_API_KEY", "local"))
resp = client.chat.completions.create(
    model="<pinned-exaone-checkpoint>",
    messages=[{"role": "user", "content": "Solve step by step: if a train travels 60 km/h for 2.5 hours, how far does it go?"}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- The 256K figure belongs to EXAONE 4.5/MoE documentation; Deep and earlier checkpoints have different limits.
- Hybrid sliding-window attention bounds local layers; verify needle recall at long context on your workload.

## Security and trust
- Load safetensors at a pinned revision and verify the licence card for the exact EXAONE checkpoint.
- Keep multilingual prompts and retrieved context tenant-separated; treat documents as untrusted input.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact generation and checkpoint (Deep, 4.x, or MoE) at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face Transformers documentation for EXAONE MoE | https://huggingface.co/docs/transformers/model_doc/exaone_moe | 2026-12-11 |
| `ev-002` | Hugging Face Transformers documentation for EXAONE 4.5 states the context window supports up to 256K tokens. | https://huggingface.co/docs/transformers/model_doc/exaone4_5 | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded as 262144 for EXAONE 4.5/MoE per Transformers docs; earlier and Deep generations differ, so confirm per checkpoint. max_output_tokens is recorded conservatively as 8192, not as a hard checkpoint cap; confirm generation limits in your serving stack. Licence terms vary by checkpoint generation; the exact family SPDX identifier was not pinned. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
