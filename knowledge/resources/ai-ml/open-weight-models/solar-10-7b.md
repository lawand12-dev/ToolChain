---
schema_version: 2.0.0
id: tech:solar-10-7b
record_revision: 2
kind: ai_model
name: Upstage Solar 10.7B Instruct
aliases:
- SOLAR-10.7B-Instruct-v1.0
- Solar-10.7B
- upstage/SOLAR-10.7B-Instruct-v1.0
summary: 'Upstage''s 10.7B Solar instruct model (CC-BY-NC-4.0 weights): depth-up-scaled Llama-architecture chat model for non-commercial self-hosting.'
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- self-hosted
- llm
maintainer:
  name: Upstage
  type: company
  url: https://www.upstage.ai
external_ids: {}
links:
  official_site: null
  documentation: https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0/blob/main/README.md
  repository: https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: CC-BY-NC-4.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: "free"
  summary: Instruct weights are CC-BY-NC-4.0 (non-commercial); no commercial price recorded here.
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
  note: Instruct v1.0 checkpoint (CC-BY-NC-4.0); base v1.0 is Apache-2.0 - see unknowns.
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
  - statement: You need a 10.7B instruct checkpoint for non-commercial experimentation.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: Commercial use of the instruct weights (CC-BY-NC-4.0); use the Apache-2.0 base checkpoint or Upstage's commercial offerings instead.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Short 4K context and NC licence limit where it fits versus modern Apache families.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:transformers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card Loading the Model code: "from transformers import AutoModelForCausalLM, AutoTokenizer" loading Upstage/SOLAR-10.7B-Instruct-v1.0'
  status: verified
  evidence_ids:
    - ev-004
- target_id: "tech:qwen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "SOLAR-10.7B-Instruct and Qwen are both open-weight instruct LLM families; the SOLAR instruct weights are CC-BY-NC-4.0 non-commercial."
  status: "conditional"
  evidence_ids: ["ev-001", "ev-005"]
- target_id: "tech:huggingface"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "SOLAR checkpoints are distributed through Hugging Face Hub model cards."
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
  claim: Hugging Face model card for upstage/SOLAR-10.7B-Instruct-v1.0 tags the instruct checkpoint cc-by-nc-4.0 and notes the base v1.0 model is apache-2.0.
  source_url: https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: config.json for SOLAR-10.7B-Instruct-v1.0 sets max_position_embeddings 4096 (LlamaForCausalLM architecture).
  source_url: https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0/raw/main/config.json
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Model card lists this Instruct model under cc-by-nc-4.0 (non-commercial; base SOLAR-10.7B-v1.0 listed apache-2.0); no price stated. (accessed 2026-12-12)."
  source_url: https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "Official upstage/SOLAR-10.7B-Instruct-v1.0 README on Hugging Face shows loading the model with transformers AutoModelForCausalLM and AutoTokenizer."
  source_url: "https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0/raw/main/README.md"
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
- 'Licence split matters: instruct checkpoint CC-BY-NC-4.0, base SOLAR-10.7B-v1.0 Apache-2.0 (per card). This record''s spdx is the instruct checkpoint''s.'
- Tool-calling/structured-output support not verified; left null.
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
  parameter_count: 10.7B
  tool_calling: null
  structured_outputs: null
---

# Upstage Solar 10.7B Instruct

## Overview
Upstage Solar 10.7B Instruct v1.0 (`upstage/SOLAR-10.7B-Instruct-v1.0`; candidate path `UpstageAI/Solar-10.7B` redirects to the upstage org) is a 10.7B depth-up-scaled Llama-architecture instruct model. The instruct weights are CC-BY-NC-4.0 (non-commercial fine-tuning data), distinct from the Apache-2.0 base v1.0 checkpoint noted on the same card; context is 4096 per config.

## When to use
- Non-commercial evaluation of a compact 10.7B instruct model.
- Fine-tuning experiments where CC-BY-NC-4.0 is acceptable.

## When to avoid
- Commercial deployment of the instruct weights.
- Long-context tasks (4K window).

## Installation and setup
Serve the pinned checkpoint with transformers/vLLM-compatible engines:

```bash
vllm serve upstage/SOLAR-10.7B-Instruct-v1.0
```

## Configuration and usage
Check the licence of the exact checkpoint you load: instruct = CC-BY-NC-4.0, base = Apache-2.0. Respect the 4096-token window in serving limits.

## Limitations and trade-offs
- Non-commercial instruct licence is the main constraint.
- 4K context versus modern long-context families.

## Security and trust
- Confirm licence scope for your use before downloading weights into production.
- Pin safetensors by commit SHA.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card for upstage/SOLAR-10.7B-Instruct-v1.0 tags the instruct checkpoint cc-by-nc-4.0 and notes the base v1.0 model is apache-2.0. | huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0 | 2026-12-11 |
| `ev-002` | config.json for SOLAR-10.7B-Instruct-v1.0 sets max_position_embeddings 4096 (LlamaForCausalLM architecture). | huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0/raw/main/config.json | 2026-12-11 |

**Unknowns:** No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine. Licence split matters: instruct checkpoint CC-BY-NC-4.0, base SOLAR-10.7B-v1.0 Apache-2.0 (per card). This record's spdx is the instruct checkpoint's. Tool-calling/structured-output support not verified; left null.
