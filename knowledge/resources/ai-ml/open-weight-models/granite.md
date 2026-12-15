---
schema_version: "2.0.0"
id: "tech:granite"
record_revision: 2
kind: "ai_model"
name: "IBM Granite"
aliases: ["Granite 4.2", "IBM Granite 4", "granite-4.2-8b"]
summary: "IBM Apache-2.0 dense decoder family (Granite 4.x, 3B/8B/30B) for instruction following, RAG, coding, and tool calling with a 131072-token context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-source", "open-weights", "llm", "self-hosted", "gpu-inference", "python"]
maintainer:
  name: "IBM"
  type: "company"
  url: "https://www.ibm.com"
links:
  official_site: "https://www.ibm.com/granite/docs/models/granite4-2"
  documentation: "https://huggingface.co/ibm-granite/granite-4.2-8b/blob/main/README.md"
  repository: "https://huggingface.co/ibm-granite/granite-4.2-8b"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 weights downloadable for free self-hosting; hosted watsonx access and GPU compute are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Granite 4.2 dense checkpoints (3B/8B/30B) natively support 128K context; the 30B model documents a 512K long-context extension."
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
    - {"statement": "You want Apache-2.0 enterprise LLM weights for chat, RAG, coding, and tool calling that you can self-host.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a 128K-native dense family with published IBM model cards and signatures.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need multimodal input; these Granite LLM checkpoints are text models.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need the 30B model's extended context without verifying recall at that length on your workload.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Permissive Apache-2.0 weights and conservative dense architecture trade against frontier-model capability gaps at larger scales.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Granite checkpoints load through Hugging Face Transformers from the ibm-granite organisation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "vLLM serves Granite 4.2 checkpoints for self-hosted production inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:qwen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Apache-2.0 open-weight family alternative spanning a wider dense-to-MoE size ladder.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the exact ibm-granite checkpoint revision and safetensors weights; Apache-2.0 terms are documented on the IBM model page."
evidence:
  - {"id": "ev-001", "claim": "IBM's Granite 4.2 model page states all models natively support a 128K context window and are released under Apache 2.0.", "source_url": "https://www.ibm.com/granite/docs/models/granite4-2", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The ibm-granite/granite-4.2-8b Hugging Face card publishes the 8B Granite 4.2 checkpoint in the family.", "source_url": "https://huggingface.co/ibm-granite/granite-4.2-8b", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official ibm-granite/granite-4.2-8b config.json shows GraniteForCausalLM architecture with 131072 max position embeddings.", source_url: "https://huggingface.co/ibm-granite/granite-4.2-8b/raw/main/config.json", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "context_window_tokens is recorded conservatively as the native 131072; the 30B model documents extension to 512K, so confirm effective recall per checkpoint."
  - "max_output_tokens is recorded conservatively as 8192 (the IBM generation example length), not as a hard checkpoint cap; confirm per serving stack."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 131072
  max_output_tokens: 8192
  parameter_count: "3B, 8B, and 30B dense checkpoints (Granite 4.2)"
  tool_calling: true
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["vllm", "transformers"]
  knowledge_cutoff: null
---

# IBM Granite

## Overview
IBM Granite is IBM's open-weight LLM family; the current Granite 4.x dense checkpoints (3B, 8B, and 30B) target instruction following, tool calling, chat, RAG, and coding. IBM documents a native 128K context window (131072 tokens) for the family, released under Apache-2.0 on the Hugging Face Hub under the ibm-granite organisation.

## When to use
- You want Apache-2.0 enterprise LLM weights for chat, RAG, coding, and tool calling that you can self-host.
- You need a 128K-native dense family with published IBM model cards and signatures.

## When to avoid
- You need multimodal input; these Granite LLM checkpoints are text models.
- You need the 30B model's extended context without verifying recall at that length on your workload.

## Installation and setup
Serve one pinned checkpoint with vLLM, or load it with Transformers on your own GPUs:
```bash
vllm serve ibm-granite/granite-4.2-8b --max-model-len 32768 --port 8000
```

## Configuration and usage
Call the locally served Granite endpoint through an OpenAI-compatible client:
```python
import os
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key=os.environ.get("LOCAL_API_KEY", "local"))
resp = client.chat.completions.create(
    model="ibm-granite/granite-4.2-8b",
    messages=[{"role": "user", "content": "Extract the action items from this meeting note as a list."}],
    temperature=0.0,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Native context is 131072 tokens; the 30B long-context extension to 512K needs recall benchmarking on your documents.
- Dense checkpoints activate every parameter per token, so per-token cost scales with total size (3B to 30B).

## Security and trust
- Load safetensors pinned by commit SHA and confirm the Apache-2.0 card on the exact checkpoint.
- Treat retrieved documents as untrusted prompt input; keep tenant data separated in RAG indexes.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact Granite size (3B/8B/30B) and revision at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | IBM's Granite 4.2 model page states all models natively support a 128K context window and are released under Apache 2.0. | https://www.ibm.com/granite/docs/models/granite4-2 | 2026-12-11 |
| `ev-002` | The ibm-granite/granite-4.2-8b Hugging Face card publishes the 8B Granite 4.2 checkpoint in the family. | https://huggingface.co/ibm-granite/granite-4.2-8b | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded conservatively as the native 131072; the 30B model documents extension to 512K, so confirm effective recall per checkpoint. max_output_tokens is recorded conservatively as 8192 (the IBM generation example length), not as a hard checkpoint cap; confirm per serving stack. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
