---
schema_version: "2.0.0"
id: "tech:poolside"
record_revision: 2
kind: "cloud_service"
name: "Poolside"
aliases: ["Laguna"]
summary: "Hosted OpenAI-compatible API for Poolside Laguna agentic coding models, with open weights also runnable self-managed."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["llm-api", "coding-agent", "open-weights", "managed-saas"]
maintainer:
  name: "Poolside"
  type: "company"
  url: "https://poolside.ai"
links:
  official_site: "https://poolside.ai"
  documentation: "https://docs.poolside.ai"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted access described as free for a limited time; OpenRouter dedicated 1M-context endpoint $0.10 input / $0.20 output / $0.01 cache-read per 1M tokens. Poolside-hosted per-token prices not pinned."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-003"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Paid API endpoints priced at $0.10 / $0.20 / $0.05 per 1M input / output / cache-read tokens (Laguna XS.2-matched pricing stated for XS 2.1).
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted inference rolls with model releases; Laguna weights are also published for self-managed serving."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need an OpenAI-compatible hosted API for agentic coding models with long context (Laguna S 2.1 up to 1M tokens)."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want open Laguna weights you can serve yourself behind your existing OpenAI-compatible tooling."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "You need a pinned per-token price list for Poolside-hosted inference; none was published on the pages checked."
      evidence_ids: ["ev-001"]
    - statement: "You need a general chat/embeddings model family rather than coding-agent-tuned Laguna models."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Hosted convenience and self-hostable weights, traded against licenses that vary by model and fast-moving model revisions."
      evidence_ids: ["ev-001", "ev-003"]
relationships:
  - target_id: "tech:anthropic-api"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Poolside offers a hosted OpenAI-compatible API for its Laguna coding models, while the Anthropic API is a hosted platform for Claude models via the Messages API."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_https"]
  trust_notes: "Hosted API keys are secrets: store in env/secret manager, never commit, and review what code/context you send to hosted inference."
evidence:
  - id: "ev-001"
    claim: "Official models page lists Laguna S 2.1 (118B total / 8B active, 1M context) and Laguna XS 2.1 (33B / 3B active, 256K context), OpenAI-compatible Chat API, weights on Hugging Face, licenses vary by model, free to use for a limited time."
    source_url: "https://poolside.ai/models"
    source_tier: "tier1_official_primary"
    version_scope: "Laguna 2.1"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official API docs cover Poolside-hosted inference at inference.poolside.ai/v1 with Bearer API-key auth, the /v1/chat/completions endpoint, plus OpenRouter and self-managed base URLs."
    source_url: "https://docs.poolside.ai/api/overview"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Laguna S 2.1 blog post states the model is on Hugging Face under OpenMDW-1.1 and lists the OpenRouter dedicated 1M-context endpoint at $0.10 input, $0.20 output, $0.01 cache-read per 1M tokens."
    source_url: "https://poolside.ai/blog/introducing-laguna-s-2-1"
    source_tier: "tier1_official_primary"
    version_scope: "Laguna S 2.1"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:poolside: license.spdx (source: https://poolside.ai/legal).'
    source_url: https://poolside.ai/legal
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:poolside: pricing.tiers (source: https://poolside.ai/blog/introducing-laguna-xs-2-1).'
    source_url: https://poolside.ai/blog/introducing-laguna-xs-2-1
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Poolside-hosted per-token pricing beyond the limited-time free offer was not pinned on the pages checked."
  - "Exact license per Laguna model varies and was not pinned for every model; check each model card."
  - "SLA, rate limits, and data-retention terms for hosted inference were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["OpenAI-compatible REST"]
  auth_methods: ["api_key", "bearer_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free to use for a limited time per official models page; exact limits not pinned."
  data_portability: "OpenAI-compatible API and downloadable weights reduce porting cost; prompts, logs, and API keys stay with the provider account."
---

# Poolside

## Overview
Poolside builds the Laguna family of open-weight agentic coding models and serves them through an OpenAI-compatible hosted API. Laguna S 2.1 is a 118B-total / 8B-active MoE model with up to 1M context; Laguna XS 2.1 is 33B / 3B-active with 256K context. The same weights are published on Hugging Face for self-managed serving.

## When to use
- You need an OpenAI-compatible hosted API for agentic coding models with long context (Laguna S 2.1 up to 1M tokens).
- You want open Laguna weights you can serve yourself behind your existing OpenAI-compatible tooling.

## When to avoid
- You need a pinned per-token price list for Poolside-hosted inference; none was published on the pages checked.
- You need a general chat/embeddings model family rather than coding-agent-tuned Laguna models.

## Installation and setup
Get an API key from the Poolside Platform (API Keys tab), export it, and point an OpenAI SDK at the hosted base URL:

```bash
export POOLSIDE_API_KEY="<api-key>"
pip install openai
```

## Configuration and usage
```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["POOLSIDE_API_KEY"],
    base_url="https://inference.poolside.ai/v1",
)
completion = client.chat.completions.create(
    model="poolside/laguna-s-2.1",
    messages=[{"role": "user", "content": "Explain cURL"}],
)
print(completion.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted convenience and self-hostable weights, traded against licenses that vary by model and fast-moving model revisions.
- The official blog notes harness-overfitting and nested tool-call limitations for Laguna S 2.1 in third-party harnesses.

## Security and trust
- Hosted API keys are secrets: store in env/secret manager, never commit, and review what code/context you send to hosted inference.
- Treat code sent to hosted inference as disclosed to the provider; use self-managed weights where that is not acceptable.

## Version notes
- The hosted service is `unversioned` here; Laguna model revisions (for example S 2.1, XS 2.1) roll separately and are not pinned as a service version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Laguna S/XS 2.1 sizes, context, API, weights, licenses vary | poolside.ai/models | 2026-12-12 |
| `ev-002` | Hosted OpenAI-compatible API, Bearer key, base URLs | docs.poolside.ai/api/overview | 2026-12-12 |
| `ev-003` | OpenMDW-1.1 weights; OpenRouter per-1M-token prices | poolside.ai/blog/introducing-laguna-s-2-1 | 2026-12-12 |

**Unknowns:** Poolside-hosted per-token pricing beyond the limited-time free offer, exact per-model licenses, SLA/rate limits, and data-retention terms were not pinned here.
