---
schema_version: 2.0.0
id: tech:falcon3
record_revision: 2
kind: ai_model
name: TII Falcon 3
aliases:
- Falcon3
- Falcon 3
- tiiuae/Falcon3-7B-Instruct
summary: TII's Falcon 3 open-weight family (7B-class, 32K context) released under the custom TII Falcon-LLM License 2.0.
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- self-hosted
- llm
maintainer:
  name: Technology Innovation Institute (TII)
  type: company
  url: https://tii.ae
external_ids: {}
links:
  official_site: null
  documentation: https://huggingface.co/tiiuae/Falcon3-7B-Instruct/blob/main/README.md
  repository: https://huggingface.co/tiiuae/Falcon3-7B-Instruct
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-Falcon-LLM-License-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: free
  summary: Weights are freely downloadable under the TII Falcon-LLM License 2.0; review that custom licence before commercial use.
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
  note: 'Falcon3-7B-Instruct anchored; custom TII Falcon-LLM License 2.0 (license: other).'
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
  - statement: You want a permissively downloadable 32K-context 7B-class model under TII's terms.
    evidence_ids:
    - ev-001
    - ev-002
  avoid_when:
  - statement: You need a standard SPDX licence for compliance automation; this is a custom licence.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Custom-licence freedom needs human legal review versus Apache/MIT families.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:transformers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card Getting started code: "from transformers import AutoModelForCausalLM, AutoTokenizer" loading tiiuae/Falcon3-7B-Instruct'
  status: verified
  evidence_ids:
    - ev-003
- target_id: "tech:qwen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Falcon 3 and Qwen are both open-weight LLM families; Falcon3-7B-Instruct uses a custom TII licence while Qwen ships under its own model licences."
  status: "conditional"
  evidence_ids: ["ev-001", "ev-004"]
- target_id: "tech:huggingface"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Falcon3 checkpoints are distributed through Hugging Face Hub model cards."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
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
  claim: Hugging Face model card for tiiuae/Falcon3-7B-Instruct declares license other (falcon-llm-license) and a context length up to 32K under the TII Falcon-LLM License 2.0.
  source_url: https://huggingface.co/tiiuae/Falcon3-7B-Instruct
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: config.json for Falcon3-7B-Instruct sets max_position_embeddings 32768 (LlamaForCausalLM architecture).
  source_url: https://huggingface.co/tiiuae/Falcon3-7B-Instruct/raw/main/config.json
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official TII Falcon3-7B-Instruct README on Hugging Face shows loading the checkpoint with transformers AutoModelForCausalLM and AutoTokenizer."
  source_url: "https://huggingface.co/tiiuae/Falcon3-7B-Instruct/raw/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Qwen site presents the Qwen family of large language models."
  source_url: "https://qwenlm.github.io/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Hugging Face site presents the Hub for publishing and sharing machine-learning models and datasets."
  source_url: "https://huggingface.co/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine.
- 'spdx recorded as LicenseRef-Falcon-LLM-License-2.0 because HF declares license: other with license_name falcon-llm-license; no SPDX id exists.'
- Tool-calling/structured-output support not verified; left null.
spec:
  modality_in:
  - text
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 32768
  max_output_tokens: 8192
  parameter_count: 7B (Falcon3-7B-Instruct anchored)
  tool_calling: null
  structured_outputs: null
---

# TII Falcon 3

## Overview
Falcon 3 (`tiiuae/Falcon3` family; anchored on Falcon3-7B-Instruct) is TII's open-weight generation with 32K context, multilingual (English/French/Spanish/Portuguese per card) instruct checkpoints, and the custom TII Falcon-LLM License 2.0 (HF `license: other`, license_name `falcon-llm-license`). Config confirms a LlamaForCausalLM 7B instruct model at 32768 positions.

## When to use
- Self-hosted 32K-context chat/reasoning under TII's licence terms.
- Multilingual tasks in its four supported languages.

## When to avoid
- Deployments that cannot accept a custom (non-SPDX) licence.
- Languages beyond the card's four supported ones without evaluation.

## Installation and setup
Serve the pinned instruct checkpoint with transformers/vLLM-compatible engines:

```bash
vllm serve tiiuae/Falcon3-7B-Instruct
```

## Configuration and usage
Read the Falcon-LLM License 2.0 terms linked from the card before commercial use. Cap serving at 32768 positions.

## Limitations and trade-offs
- Custom licence requires legal review.
- 32K context trails current 128K+ families.

## Security and trust
- Pin safetensors by commit SHA.
- Keep the licence text with any redistributed weights.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card for tiiuae/Falcon3-7B-Instruct declares license other (falcon-llm-license) and a context length up to 32K under the TII Falcon-LLM License 2.0. | huggingface.co/tiiuae/Falcon3-7B-Instruct | 2026-12-11 |
| `ev-002` | config.json for Falcon3-7B-Instruct sets max_position_embeddings 32768 (LlamaForCausalLM architecture). | huggingface.co/tiiuae/Falcon3-7B-Instruct/raw/main/config.json | 2026-12-11 |

**Unknowns:** No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine. spdx recorded as LicenseRef-Falcon-LLM-License-2.0 because HF declares license: other with license_name falcon-llm-license; no SPDX id exists. Tool-calling/structured-output support not verified; left null.
