---
schema_version: "2.0.0"
id: "tech:nemotron"
record_revision: 2
kind: "ai_model"
name: "NVIDIA Nemotron"
aliases: ["Nemotron 3", "NVIDIA Nemotron 3 Super", "Nemotron-3-8B"]
summary: "NVIDIA open hybrid Mamba-Transformer MoE family for agentic reasoning; the documented Nemotron 3 Super deployment records a 256K context window."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "NVIDIA"
  type: "company"
  url: "https://www.nvidia.com"
links:
  official_site: "https://research.nvidia.com/labs/nemotron/Nemotron-3/"
  documentation: "https://huggingface.co/nvidia/nemotron-3-8b-base-4k/blob/main/README.md"
  repository: "https://huggingface.co/nvidia/nemotron-3-8b-base-4k"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-NVIDIA-Open-Model-License-Agreement
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
pricing:
  model: "free"
  summary: "Weights are downloadable from Hugging Face under NVIDIA's per-checkpoint terms; GPU infrastructure is separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Family spans small dense bases (4K context) through hybrid MoE Super/Ultra checkpoints with up to 1M context; pin one checkpoint."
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
    - {"statement": "You want NVIDIA's hybrid Mamba-Transformer MoE checkpoints for agentic, reasoning, or coding workloads you can self-host.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need downloadable weights with published training recipes rather than an API-only model.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You cannot accept NVIDIA's per-checkpoint licence terms, which differ from permissive Apache-2.0/MIT terms.", "evidence_ids": ["ev-001"]}
    - {"statement": "You lack GPU capacity for the larger MoE checkpoints and smaller bases do not meet quality needs.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Open weights and hybrid-MoE efficiency trade against large GPU footprints and per-checkpoint licence verification.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "vLLM serves Nemotron checkpoints for self-hosted production inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002", "ev-003"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Nemotron checkpoints are published on Hugging Face for the Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002", "ev-003"]}
  - {"target_id": "tech:llama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Open-weight MoE/reasoning family alternative with NVIDIA hybrid architecture and licence terms.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002", "ev-003"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact checkpoint revision and safetensors, verify hashes, and read the NVIDIA licence for that checkpoint before redistribution."
evidence:
  - {"id": "ev-001", "claim": "NVIDIA's Nemotron 3 research page describes the Nano/Super/Ultra hybrid MoE family with context length up to 1M tokens.", "source_url": "https://research.nvidia.com/labs/nemotron/Nemotron-3/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Amazon Bedrock's Nemotron 3 Super 120B model card lists a 256K context window and 32K max output tokens for that deployment.", "source_url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-nvidia-nemotron-super-3-120b.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "The Nemotron-3-8B-Base-4k Hugging Face card describes an 8B base checkpoint with a 4096-token context length.", "source_url": "https://huggingface.co/nvidia/nemotron-3-8b-base-4k", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-004"
    claim: "NVIDIA's Nemotron lab page presents the Nemotron model family and its hybrid Mamba-Transformer research programme."
    source_url: "https://research.nvidia.com/labs/nemotron/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "context_window_tokens is recorded as 262144, matching the documented Nemotron 3 Super hosted deployment; other checkpoints range from 4096 (8B base) to 1M (Ultra), so confirm per checkpoint."
  - "Licence terms vary by checkpoint (for example NVIDIA community terms on some bases); the exact SPDX identifier was not pinned for the family."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 262144
  max_output_tokens: 32768
  parameter_count: "Varies by checkpoint: 8B base to 550B total / 55B active (Nemotron 3 Ultra)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["vllm", "transformers"]
  knowledge_cutoff: null
---

# NVIDIA Nemotron

## Overview
NVIDIA Nemotron is a family of open foundation models culminating in Nemotron 3's hybrid Mamba-Transformer mixture-of-experts (Nano, Super, and Ultra) tuned for agentic reasoning and coding. Checkpoints range from an 8B base model with 4K context to Ultra-class models advertising up to 1M context; this record pins the documented 256K Super deployment as its conservative family value.

## When to use
- You want NVIDIA's hybrid Mamba-Transformer MoE checkpoints for agentic, reasoning, or coding workloads you can self-host.
- You need downloadable weights with published training recipes rather than an API-only model.

## When to avoid
- You cannot accept NVIDIA's per-checkpoint licence terms, which differ from permissive Apache-2.0/MIT terms.
- You lack GPU capacity for the larger MoE checkpoints and smaller bases do not meet quality needs.

## Installation and setup
Serve one pinned checkpoint with vLLM (multi-GPU for MoE checkpoints) or load it with Transformers:
```bash
# vllm serve <pinned-nemotron-checkpoint> --tensor-parallel-size 8
pip install vllm
```

## Configuration and usage
Call the locally served endpoint through an OpenAI-compatible client:
```python
import os
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key=os.environ.get("LOCAL_API_KEY", "local"))
resp = client.chat.completions.create(
    model="<pinned-nemotron-checkpoint>",
    messages=[{"role": "user", "content": "Plan the migration steps for this service, then call out risks."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Context and output limits are checkpoint-specific: 4K bases and 1M Ultra variants bracket the 256K Super value recorded here.
- Flagship MoE checkpoints need multi-GPU memory even though only a subset of experts activates per token.

## Security and trust
- Load only safetensors at a pinned revision and verify the NVIDIA licence text attached to that checkpoint.
- Keep agent traces with sensitive inputs inside your boundary; do not forward them to third-party logs unchecked.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact checkpoint ID (Nano, Super, Ultra, or base) and revision at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NVIDIA's Nemotron 3 research page | https://research.nvidia.com/labs/nemotron/Nemotron-3/ | 2026-12-11 |
| `ev-002` | Amazon Bedrock's Nemotron 3 Super 120B model card lists a 256K context window and 32K max output tokens for that deployment. | https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-nvidia-nemotron-super-3-120b.html | 2026-12-11 |
| `ev-003` | The Nemotron-3-8B-Base-4k Hugging Face card | https://huggingface.co/nvidia/nemotron-3-8b-base-4k | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded as 262144, matching the documented Nemotron 3 Super hosted deployment; other checkpoints range from 4096 (8B base) to 1M (Ultra), so confirm per checkpoint. Licence terms vary by checkpoint (for example NVIDIA community terms on some bases); the exact SPDX identifier was not pinned for the family. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
