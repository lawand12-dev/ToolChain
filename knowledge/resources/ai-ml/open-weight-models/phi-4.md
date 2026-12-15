---
schema_version: 2.0.0
id: tech:phi-4
record_revision: 2
kind: ai_model
name: Microsoft Phi-4
aliases:
- Phi-4
- microsoft/phi-4
summary: Microsoft's 14B-class Phi-4 open-weight language model under MIT, aimed at strong reasoning and math in a small self-hostable package.
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- open-source
- self-hosted
- llm
maintainer:
  name: Microsoft
  type: company
  url: https://www.microsoft.com
external_ids: {}
links:
  official_site: null
  documentation: https://huggingface.co/microsoft/phi-4/blob/main/README.md
  repository: https://huggingface.co/microsoft/phi-4
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed weights on Hugging Face for self-hosting; hosted Azure AI access follows Azure terms.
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
  note: Phi-4 checkpoint (microsoft/phi-4); 16K context per card/config.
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
  - statement: You need MIT-licensed weights for private reasoning/code workloads on modest GPUs.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need >16K context; this checkpoint's window is 16K per its card/config.
    evidence_ids:
    - ev-001
    - ev-002
  tradeoffs:
  - statement: Small-model efficiency trades against the large context of frontier families.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:transformers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card section "With transformers": transformers.pipeline("text-generation", model="microsoft/phi-4")'
  status: verified
  evidence_ids:
    - ev-003
- target_id: "tech:qwen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Phi-4 and Qwen are both open-weight LLM families; Phi-4 is a 14B-class MIT-licensed model aimed at reasoning and math."
  status: "conditional"
  evidence_ids: ["ev-001", "ev-004"]
- target_id: "tech:huggingface"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Phi-4 checkpoints are distributed through Hugging Face Hub model cards."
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
  claim: Hugging Face model card for microsoft/phi-4 lists MIT license and a 16K-token context length.
  source_url: https://huggingface.co/microsoft/phi-4
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: config.json for microsoft/phi-4 sets max_position_embeddings 16384 (Phi3ForCausalLM architecture).
  source_url: https://huggingface.co/microsoft/phi-4/raw/main/config.json
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official microsoft/phi-4 README on Hugging Face shows text generation with the transformers pipeline for microsoft/phi-4."
  source_url: "https://huggingface.co/microsoft/phi-4/raw/main/README.md"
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
- Tool-calling and structured-output support were not verified from the checked card/config; left null.
spec:
  modality_in:
  - text
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 16384
  max_output_tokens: 8192
  tool_calling: null
  structured_outputs: null
---

# Microsoft Phi-4

## Overview
Phi-4 (`microsoft/phi-4`) is Microsoft's MIT-licensed open-weight Phi-family model on Hugging Face, with a 16K context window (card and config agree) and a Phi3ForCausalLM architecture. It targets strong math/reasoning/code quality per parameter for self-hosted single-GPU or small-cluster serving via transformers-compatible engines.

## When to use
- Private reasoning, math, and code-generation tasks under MIT weights.
- Edge/small-cluster inference where frontier APIs are not allowed.

## When to avoid
- Long-document work beyond 16K tokens.
- Deployments assuming verified native tool-calling (not confirmed for this checkpoint here).

## Installation and setup
Load with transformers, or serve with a vLLM/Ollama build of the checkpoint:

```bash
ollama run phi4
```

## Configuration and usage
Pin the exact Hugging Face commit SHA. Serve with `--max-model-len 16384` (or your engine's equivalent) and treat outputs as untrusted generated text.

## Limitations and trade-offs
- 16K context ceiling is the main constraint versus newer families.
- Microsoft's card warns against high-risk uses without evaluation.

## Security and trust
- Download safetensors only, pinned by commit SHA.
- Keep prompts containing sensitive data inside your own serving boundary.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card for microsoft/phi-4 lists MIT license and a 16K-token context length. | huggingface.co/microsoft/phi-4 | 2026-12-11 |
| `ev-002` | config.json for microsoft/phi-4 sets max_position_embeddings 16384 (Phi3ForCausalLM architecture). | huggingface.co/microsoft/phi-4/raw/main/config.json | 2026-12-11 |

**Unknowns:** No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine. Tool-calling and structured-output support were not verified from the checked card/config; left null.
