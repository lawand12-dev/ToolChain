---
schema_version: "2.0.0"
id: "tech:siliconflow"
record_revision: 2
kind: "cloud_service"
name: "SiliconFlow"
aliases: ["SiliconFlow AI"]
summary: "SiliconFlow hosted inference platform serving open-weight LLMs, embeddings, and image models via OpenAI-compatible APIs."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "gpu-inference"]
maintainer:
  name: "SiliconFlow"
  type: "company"
  url: "https://www.siliconflow.com"
links:
  official_site: "https://www.siliconflow.com"
  documentation: "https://docs.siliconflow.com"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token and per-request API billing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Per-1M-token model pricing, e.g. GLM-5.3-Flash on SiliconFlow: $0.15 input / $0.03 cached input / $0.50 output per 1M tokens (as of Sep 4, 2026); rates vary by model.'
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted inference for open-weight models (LLM, embedding, and image APIs); catalogue evolves by release."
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
    - {"statement": "You want hosted open-weight models through an API without operating GPU inference yourself.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need Chinese-ecosystem open models served through an OpenAI-compatible endpoint.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need offline or self-hosted weights only; run the open checkpoints on your own inference stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a frontier proprietary model the SiliconFlow catalogue does not carry in your region.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Hosted open-model access removes GPU operations but adds per-token cost and a remote data boundary.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted open-weight inference API alternative with a similar OpenAI-compatible surface.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:novita", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted open-model API alternative focused on a different provider catalogue.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:groq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Groq serves hosted fast LLM inference APIs; SiliconFlow instead focuses on OpenAI-compatible hosted open-weight model APIs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep API keys server-side and scoped per environment; treat prompts sent to the hosted API as data leaving your boundary."
evidence:
  - {"id": "ev-001", "claim": "SiliconFlow documentation describes hosted model APIs for LLM, embedding, and image endpoints.", "source_url": "https://docs.siliconflow.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "SiliconFlow presents its hosted AI inference platform and model catalogue on its official site.", "source_url": "https://www.siliconflow.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official SiliconFlow site presents its hosted AI inference platform and model catalogue."
    source_url: "https://www.siliconflow.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:siliconflow: pricing.tiers (source: https://www.siliconflow.com/blog/glm-5-3-flash-architecture-pricing).'
    source_url: https://www.siliconflow.com/blog/glm-5-3-flash-architecture-pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Available models, rate limits, and per-token rates vary by plan and change over time; verify at adoption."
  - "Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK and model name at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenAI-compatible"]
  auth_methods: ["api_key"]
---

# SiliconFlow

## Overview
SiliconFlow is a hosted inference platform serving open-weight LLMs, embeddings, rerankers, and image models through OpenAI-compatible APIs. Teams call hosted checkpoints with API keys and usage-based billing instead of running GPU serving stacks themselves, with particular coverage of Chinese-ecosystem open releases.

## When to use
- You want hosted open-weight models through an API without operating GPU inference yourself.
- You need Chinese-ecosystem open models served through an OpenAI-compatible endpoint.

## When to avoid
- You need offline or self-hosted weights only; run the open checkpoints on your own inference stack.
- You need a frontier proprietary model the SiliconFlow catalogue does not carry in your region.

## Installation and setup
No local service to install; hold an API key from the environment and call the OpenAI-compatible endpoint.
```bash
export SILICONFLOW_API_KEY="..."
```

## Configuration and usage
Call a hosted open model through the OpenAI-compatible client:
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["SILICONFLOW_API_KEY"], base_url="https://api.siliconflow.com/v1")
resp = client.chat.completions.create(
    model="Qwen/Qwen2.5-72B-Instruct",
    messages=[{"role": "user", "content": "Summarize this release note in one line."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted catalogue, limits, and routing change independently of the open weights; pin model names at adoption.
- Per-token billing and remote processing replace local GPU cost and data-boundary control.

## Security and trust
- Scope keys per environment and rotate them; never ship keys in client-side code.
- Review SiliconFlow's data-processing terms for any confidential prompts or documents you send.

## Version notes
- Hosted service is unversioned; pin the exact model identifier and SDK version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SiliconFlow docs (hosted model APIs) | https://docs.siliconflow.com | 2026-12-11 |
| `ev-002` | SiliconFlow official site | https://www.siliconflow.com | 2026-12-11 |

**Unknowns:** Available models, rate limits, and per-token rates vary by plan and change over time; verify at adoption. Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK and model name at adoption time.
