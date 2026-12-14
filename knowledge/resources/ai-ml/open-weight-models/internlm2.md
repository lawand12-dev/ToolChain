---
schema_version: 2.0.0
id: tech:internlm2
record_revision: 1
kind: ai_model
name: InternLM2
aliases:
- InternLM2
- internlm2-chat-7b
- InternLM 2
summary: 'Shanghai AI Laboratory''s InternLM2 family: Apache-2.0 code with weights open for research and free-commercial-use application, 32K config context on the 7B chat checkpoint.'
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- self-hosted
- llm
maintainer:
  name: Shanghai AI Laboratory
  type: company
  url: https://github.com/InternLM
external_ids: {}
links:
  official_site: null
  documentation: null
  repository: https://huggingface.co/internlm/internlm2-chat-7b
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: null
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: free
  summary: 'Weights are free for academic research and free commercial use on application per the card (license: other); no price charged.'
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
  note: 'Anchored on internlm2-chat-7b (config 32768); weights license: other, code Apache-2.0.'
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: You can accept InternLM2's application-based free-commercial weight terms for research/self-hosting.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: 'You need a plain SPDX licence with no application step (weights are license: other).'
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Capability is strong for its size, but licence friction is real versus Apache families.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:lmdeploy
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card: "Try it with LMDeploy for 200K-context inference"'
  status: conditional
  evidence_ids:
    - ev-003
- target_id: tech:transformers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card: "To load the InternLM2 7B Chat model using Transformers, use the following code: from transformers import AutoTokenizer, AutoModelForCausalLM"'
  status: verified
  evidence_ids:
    - ev-004
- target_id: tech:vllm
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Model card vLLM Launch section: "Launch OpenAI compatible server with vLLM ... python -m vllm.entrypoints.openai.api_server --model internlm/internlm2-chat-7b"'
  status: verified
  evidence_ids:
    - ev-005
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
  claim: 'Hugging Face model card for internlm/internlm2-chat-7b states code is Apache-2.0 while weights are open for academic research with free commercial use via application (license: other).'
  source_url: https://huggingface.co/internlm/internlm2-chat-7b
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: config.json for internlm2-chat-7b sets max_position_embeddings 32768 (InternLM2ForCausalLM architecture).
  source_url: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/config.json
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: relationship draft applied to tech:internlm2: works_with -> tech:lmdeploy (source: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/README.md). Model card: "Try it with LMDeploy for 200K-context inference"'
  source_url: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/README.md
  source_tier: tier2_registry_advisory
  version_scope: null
  observed_at: '2026-12-14'
- id: ev-004
  claim: 'Staging draft evidence: relationship draft applied to tech:internlm2: works_with -> tech:transformers (source: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/README.md). Model card: "To load the InternLM2 7B Chat model using Transformers, use the…'
  source_url: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/README.md
  source_tier: tier2_registry_advisory
  version_scope: null
  observed_at: '2026-12-14'
- id: ev-005
  claim: 'Staging draft evidence: relationship draft applied to tech:internlm2: works_with -> tech:vllm (source: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/README.md). Model card vLLM Launch section: "Launch OpenAI compatible server with vLLM ... python…'
  source_url: https://huggingface.co/internlm/internlm2-chat-7b/raw/main/README.md
  source_tier: tier2_registry_advisory
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- 'Licence spdx unknown by design: HF card says license: other (code Apache-2.0; weights academic-open + free commercial on application). Do not reduce this to Apache-2.0 for the weights.'
- No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine.
- Card advertises 200K context (needle-in-haystack/long-context variants); the anchored 7B chat config is 32768, recorded here. Verify extension settings before claiming 200K.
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
  parameter_count: 7B / 20B-class family (7B chat anchored)
  tool_calling: null
  structured_outputs: null
---

# InternLM2

## Overview
InternLM2 (`internlm/internlm2-chat-7b` anchored; family includes 7B/20B base and chat) is Shanghai AI Laboratory's open-weight generation. Its HF card declares `license: other`: code under Apache-2.0, weights fully open for academic research with free commercial usage available on application. The anchored 7B chat config (InternLM2ForCausalLM) sets 32768 positions, while the card advertises 200K-class long-context capability under extension settings.

## When to use
- Research and self-hosted chat under InternLM2's free-weight terms.
- Long-context experiments after enabling/validating the card's extension guidance.

## When to avoid
- Assuming Apache-2.0 covers the weights (it covers the code; weights are custom terms).
- Claiming 200K context from the anchored 7B config alone (32768).

## Installation and setup
Serve the pinned checkpoint with transformers/vLLM-compatible engines (LMDeploy is the lab's suggested engine on the card):

```bash
vllm serve internlm/internlm2-chat-7b
```

## Configuration and usage
Complete the free commercial-use application where your use requires it, per the card. Set serving window from config (32768) unless you deliberately apply and validate long-context extension settings.

## Limitations and trade-offs
- Custom weight licence with an application step for commercial use.
- Anchor checkpoint context (32K) trails the family's advertised 200K capability.

## Security and trust
- Keep licence application records with your deployment documentation.
- Pin safetensors by commit SHA.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face model card for internlm/internlm2-chat-7b states code is Apache-2.0 while weights are open for academic research with free commercial use via application (license: other). | huggingface.co/internlm/internlm2-chat-7b | 2026-12-11 |
| `ev-002` | config.json for internlm2-chat-7b sets max_position_embeddings 32768 (InternLM2ForCausalLM architecture). | huggingface.co/internlm/internlm2-chat-7b/raw/main/config.json | 2026-12-11 |

**Unknowns:** Licence spdx unknown by design: HF card says license: other (code Apache-2.0; weights academic-open + free commercial on application). Do not reduce this to Apache-2.0 for the weights. No vendor-published max-output cap was found in the checked config/README; max_output_tokens is a conservative serving cap within the context window - confirm against your serving engine. Card advertises 200K context (needle-in-haystack/long-context variants); the anchored 7B chat config is 32768, recorded here. Verify extension settings before claiming 200K.
