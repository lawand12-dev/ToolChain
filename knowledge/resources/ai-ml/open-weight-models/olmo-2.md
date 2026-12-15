---
schema_version: 2.0.0
id: tech:olmo-2
record_revision: 2
kind: ai_model
name: OLMo 2 (Allen Institute)
aliases:
- OLMo-2
- OLMo 2
- allenai/OLMo-2-1124-7B
summary: Allen Institute's fully-open OLMo 2 model family (Apache-2.0 weights, code, data, and training details) trained on the Dolma corpus.
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- open-source
- self-hosted
- llm
maintainer:
  name: Allen Institute for AI (AI2)
  type: company
  url: https://allenai.org
external_ids: {}
links:
  official_site: null
  documentation: https://huggingface.co/allenai/OLMo-2-1124-7B/blob/main/README.md
  repository: https://huggingface.co/allenai/OLMo-2-1124-7B
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 weights and code for self-hosting, per the model card.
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
  note: Family record anchored on OLMo-2-1124-7B; other sizes have different configs.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want maximally open weights+data+code for research or self-hosting under Apache-2.0.
    evidence_ids:
    - ev-001
    - ev-003
  avoid_when:
  - statement: You need long context; the recorded 7B checkpoint is 4K context (config-verified).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Openness/transparency trades against raw capability versus closed frontier models.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:transformers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card Installation: "OLMo 2 will be supported in the next version of Transformers ... You can use OLMo with the standard HuggingFace transformers library"'
  status: conditional
  evidence_ids:
    - ev-004
- target_id: "tech:qwen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "OLMo 2 and Qwen are both open-weight LLM families; OLMo 2 also publishes its training data and code under Apache-2.0."
  status: "conditional"
  evidence_ids: ["ev-001", "ev-005"]
- target_id: "tech:huggingface"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "OLMo 2 checkpoints are distributed through Hugging Face Hub model cards."
  status: "verified"
  evidence_ids: ["ev-001", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - gpu_compute
  - filesystem_read
  trust_notes: Self-host safetensors weights pinned to an exact Hugging Face commit; avoid untrusted pickle checkpoints and scan downloaded weights like code.
evidence:
- id: ev-001
  claim: Hugging Face model card for allenai/OLMo-2-1124-7B states Apache-2.0 licence for code and model and lists a 4096 context length for the 7B size.
  source_url: https://huggingface.co/allenai/OLMo-2-1124-7B
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: config.json for OLMo-2-1124-7B sets max_position_embeddings 4096 (Olmo2ForCausalLM architecture).
  source_url: https://huggingface.co/allenai/OLMo-2-1124-7B/raw/main/config.json
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: AllenAI Hugging Face search results show OLMo 2 family checkpoints (1B/7B/13B/32B-class) tagged license:apache-2.0.
  source_url: https://huggingface.co/api/models?search=OLMo-2&author=allenai
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-004"
  claim: "Official allenai/OLMo-2-1124-7B README on Hugging Face states OLMo 2 can be used with the standard Hugging Face transformers library."
  source_url: "https://huggingface.co/allenai/OLMo-2-1124-7B/raw/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Qwen site presents the Qwen family of large language models."
  source_url: "https://qwenlm.github.io/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-006"
  claim: "Official Hugging Face site presents the Hub for publishing and sharing machine-learning models and datasets."
  source_url: "https://huggingface.co/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine.
- Context/max-output values recorded here are for the OLMo-2-1124-7B checkpoint (config-verified); other family sizes differ - check their config.json.
- Tool-calling and structured-output support were not verified; left null.
spec:
  modality_in:
  - text
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 4096
  max_output_tokens: 4096
  parameter_count: Family sizes include 1B, 7B, 13B, 32B-class checkpoints (7B recorded here)
  tool_calling: null
  structured_outputs: null
---

# OLMo 2 (Allen Institute)

## Overview
OLMo 2 is AI2's fully-open successor family: Apache-2.0 code and weights, Dolma training data, and published training details. This record anchors on the OLMo-2-1124-7B checkpoint (Olmo2ForCausalLM, 4096 context per card table and config) and covers the family sold under the allenai org, whose checkpoints are tagged Apache-2.0.

## When to use
- Research on training/data transparency where provenance matters.
- Self-hosted Apache-2.0 inference without licence negotiation.

## When to avoid
- Long-context applications (4K on the recorded 7B checkpoint).
- Assuming chat/tool behaviour of hosted APIs; verify per checkpoint.

## Installation and setup
Pull the pinned checkpoint from Hugging Face and serve with transformers/vLLM:

```bash
vllm serve allenai/OLMo-2-1124-7B
```

## Configuration and usage
Pin the exact commit SHA; check each size's config.json for its own max_position_embeddings before setting serving limits.

## Limitations and trade-offs
- Short context on the recorded checkpoint versus modern 128K+ families.
- Base-model card focus; instruction/chat variants are separate checkpoints.

## Security and trust
- Use safetensors checkpoints pinned by SHA.
- Review Dolma-derived outputs for memorized-content risks in sensitive uses.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card for allenai/OLMo-2-1124-7B states Apache-2.0 licence for code and model and lists a 4096 context length for the 7B size. | huggingface.co/allenai/OLMo-2-1124-7B | 2026-12-11 |
| `ev-002` | config.json for OLMo-2-1124-7B sets max_position_embeddings 4096 (Olmo2ForCausalLM architecture). | huggingface.co/allenai/OLMo-2-1124-7B/raw/main/config.json | 2026-12-11 |
| `ev-003` | AllenAI Hugging Face search results show OLMo 2 family checkpoints (1B/7B/13B/32B-class) tagged license:apache-2.0. | huggingface.co/api/models?search=OLMo-2&author=allenai | 2026-12-11 |

**Unknowns:** No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine. Context/max-output values recorded here are for the OLMo-2-1124-7B checkpoint (config-verified); other family sizes differ - check their config.json. Tool-calling and structured-output support were not verified; left null.
