---
schema_version: 2.0.0
id: tech:command-r-plus
record_revision: 2
kind: ai_model
name: Cohere Command R+
aliases:
- Command R+
- c4ai-command-r-plus
- command-r-plus
summary: 'Cohere''s Command R+ open-weight checkpoint (CC-BY-NC-4.0): 128K-context RAG/tool-use model, now superseded on Cohere''s API by newer Command generations.'
primary_category: ai-ml
subcategory: open-weight-models
tags:
- open-weights
- rag
- llm
- self-hosted
maintainer:
  name: Cohere
  type: company
  url: https://cohere.com
external_ids: {}
links:
  official_site: https://cohere.com
  documentation: https://docs.cohere.com/docs/models
  repository: https://huggingface.co/CohereLabs/c4ai-command-r-plus
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: CC-BY-NC-4.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: "usage_based"
  summary: HF weights are CC-BY-NC-4.0 (non-commercial); Cohere API/platform access is commercial - no price recorded here.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
    - name: Fixed
      price_usd_month: null
      summary: Model Vault pricing plan; pricing is based on the GPUs your model runs on and the number of replicas. No fixed monthly price shown.
    - name: Flex
      price_usd_month: null
      summary: Model Vault pricing plan; pricing is based on the GPUs your model runs on and the number of replicas. No fixed monthly price shown.
platforms:
- linux
- cloud
languages:
- Python
software_status:
  state: maintenance
  replaced_by: null
  note: HF weights CC-BY-NC-4.0; Cohere API alias deprecated 2025-09-15, 08-2024 refresh successor.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: You need a 128K-context RAG/tool-use checkpoint for non-commercial research or prototyping.
    evidence_ids:
    - ev-001
    - ev-002
  avoid_when:
  - statement: Commercial deployment of the HF weights (CC-BY-NC-4.0 forbids it); use Cohere's commercial API/models instead.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Licence, not capability, is the binding constraint for most production uses.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:cohere-api
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Cohere models docs table lists Live model command-r-plus-08-2024 ("update of the Command R+ model") served via Cohere Chat endpoints.
  status: verified
  evidence_ids:
    - ev-004
- target_id: "tech:llama"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Command R+ and Llama models are both large language models used for retrieval and tool-use workloads."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:qwen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Command R+ and Qwen models are both large language models used in retrieval-augmented generation applications."
  status: "conditional"
  evidence_ids: ["ev-002"]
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
  claim: Hugging Face metadata for CohereLabs/c4ai-command-r-plus tags the checkpoint license:cc-by-nc-4.0 (author CohereLabs).
  source_url: https://huggingface.co/api/models/CohereLabs/c4ai-command-r-plus
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: Cohere model docs table lists command-r-plus-08-2024 (live) and command-r-plus-04-2024 with 128k context and 4k max output tokens, describing tool-using RAG agents.
  source_url: https://docs.cohere.com/docs/models
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Cohere pricing FAQ states Command R+ 08-2024 pricing is $2.50/1M tokens for input and $10.00/1M tokens for output (older 04-2024 listed at $3.00/$15.00). (accessed 2026-12-12)."
  source_url: https://cohere.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "Official Cohere model documentation lists command-r-plus-08-2024 as a Live model delivered in August 2024 through the Cohere API."
  source_url: "https://docs.cohere.com/docs/models"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- HF checkpoint files return 401 unauthenticated, so config-level fields come from Cohere's official docs table (128k/4k for both R+ variants).
- Original command-r-plus API alias deprecated 2025-09-15 per Cohere docs; HF weights remain the artifact recorded here.
spec:
  modality_in:
  - text
  - code
  modality_out:
  - text
  - code
  weights_availability: open_weights
  context_window_tokens: 128000
  max_output_tokens: 4096
  tool_calling: true
  structured_outputs: null
---

# Cohere Command R+

## Overview
Command R+ (`CohereLabs/c4ai-command-r-plus` on Hugging Face; the candidate `CohereForAI/...` path resolves there) is Cohere's CC-BY-NC-4.0 open-weight checkpoint from its RAG/tool-use model generation: 128K context and 4K max output per Cohere's docs table. On Cohere's own API the original alias is deprecated, with the 08-2024 refresh as the commercial successor line.

## When to use
- Non-commercial research/prototyping of RAG and multi-step tool-use patterns.
- Evaluating Command-family behaviour from local weights.

## When to avoid
- Any commercial use of the HF weights (CC-BY-NC-4.0).
- New commercial builds: prefer current Cohere API models (Command A generation).

## Installation and setup
Download the gated HF checkpoint with an authenticated token and serve with transformers-compatible engines:

```bash
huggingface-cli download CohereLabs/c4ai-command-r-plus
```

## Configuration and usage
Mind the 4K max-output budget from Cohere's table when planning tool/RAG loops. Accept the HF licence terms with a token before download (unauthenticated config access returns 401).

## Limitations and trade-offs
- Non-commercial licence on the weights.
- Superseded generation versus Cohere's current API models.

## Security and trust
- Verify licence scope before any deployment use.
- Pin checkpoint SHA after authenticated download.

## Version notes
Recorded as `unversioned` with no `latest_stable`: checkpoints are named artifacts on Hugging Face, not a semver release train; pin an exact commit SHA for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face metadata for CohereLabs/c4ai-command-r-plus tags the checkpoint license:cc-by-nc-4.0 (author CohereLabs). | huggingface.co/api/models/CohereLabs/c4ai-command-r-plus | 2026-12-11 |
| `ev-002` | Cohere model docs table lists command-r-plus-08-2024 (live) and command-r-plus-04-2024 with 128k context and 4k max output tokens, describing tool-using RAG agents. | docs.cohere.com/docs/models | 2026-12-11 |

**Unknowns:** HF checkpoint files return 401 unauthenticated, so config-level fields come from Cohere's official docs table (128k/4k for both R+ variants). Original command-r-plus API alias deprecated 2025-09-15 per Cohere docs; HF weights remain the artifact recorded here.
