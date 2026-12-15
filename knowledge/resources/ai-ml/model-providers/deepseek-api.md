---
schema_version: "2.0.0"
id: "tech:deepseek-api"
record_revision: 2
kind: "cloud_service"
name: "DeepSeek API"
aliases: ["DeepSeek Platform API"]
summary: "DeepSeek hosted OpenAI-compatible API for DeepSeek chat and reasoner models with per-token usage billing and streaming."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python"]
maintainer:
  name: "DeepSeek"
  type: "company"
  url: "https://www.deepseek.com"
links:
  official_site: "https://www.deepseek.com"
  documentation: "https://api-docs.deepseek.com"
  repository: null
  changelog: null
  pricing: "https://api-docs.deepseek.com/quick_start/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token billing on the DeepSeek API; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Per 1M tokens: input cache-hit $0.003 off-peak (flash)/$0.022 (v4-pro); input cache-miss $0.15-$0.66 off-peak; output $0.60-$1.98 off-peak.'
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted API surface for DeepSeek chat/reasoner models; distinct from the downloadable open weights."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You want DeepSeek chat or reasoning models through an official OpenAI-compatible hosted API.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You already use OpenAI-style clients and want a DeepSeek endpoint behind the same interface.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your data-residency or compliance policy forbids the hosted endpoint; self-host the open weights instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need offline inference; the API requires network access to DeepSeek's service.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Low-friction hosted DeepSeek access trades against per-token cost and sending prompts outside your boundary.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenAI-compatible hosted API alternative to the direct OpenAI API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepseek", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The hosted API serves DeepSeek models whose weights are also published for self-hosting.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:openrouter", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenRouter provides one hosted API over many models as an alternative to calling the DeepSeek API directly.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep API keys server-side; for regulated data prefer self-hosted DeepSeek weights inside your boundary."
evidence:
  - {"id": "ev-001", "claim": "DeepSeek API documentation describes OpenAI-compatible chat completions for hosted DeepSeek models.", "source_url": "https://api-docs.deepseek.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "DeepSeek's official site presents its hosted API and model offerings for developers.", "source_url": "https://www.deepseek.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official DeepSeek API pricing documentation lists usage prices for hosted DeepSeek model API calls."
    source_url: "https://api-docs.deepseek.com/quick_start/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted model identifiers, context/output limits, and per-token rates change over time; verify at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenAI-compatible"]
  auth_methods: ["api_key"]
---

# DeepSeek API

## Overview
DeepSeek API is DeepSeek's hosted, OpenAI-compatible inference API for its chat and reasoner models. Because the interface mirrors OpenAI chat completions, existing OpenAI SDK clients work by changing the base URL and key; billing is per-token and streaming is supported. It is the managed counterpart to DeepSeek's downloadable open weights.

## When to use
- You want DeepSeek chat or reasoning models through an official OpenAI-compatible hosted API.
- You already use OpenAI-style clients and want a DeepSeek endpoint behind the same interface.

## When to avoid
- Your data-residency or compliance policy forbids the hosted endpoint; self-host the open weights instead.
- You need offline inference; the API requires network access to DeepSeek's service.

## Installation and setup
No local service to install; use any OpenAI-compatible client pointed at the DeepSeek base URL.
```bash
pip install openai
```

## Configuration and usage
Call a hosted DeepSeek model with the OpenAI SDK:
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["DEEPSEEK_API_KEY"], base_url="https://api.deepseek.com")
resp = client.chat.completions.create(
    model="deepseek-chat",
    messages=[{"role": "user", "content": "Explain this error in one paragraph."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted identifiers and limits differ from self-hosted checkpoint behaviour; pin the model name you evaluated.
- Reasoner models can emit long thinking output; cap max_tokens to bound cost and latency.

## Security and trust
- Hold the DeepSeek API key server-side only and scope it per application.
- Prompts leave your boundary to a third-party endpoint; review data terms before sending sensitive content.

## Version notes
- Hosted service is unversioned; pin the model identifier (chat vs reasoner) and SDK version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DeepSeek API documentation | https://api-docs.deepseek.com | 2026-12-11 |
| `ev-002` | DeepSeek official site | https://www.deepseek.com | 2026-12-11 |

**Unknowns:** Hosted model identifiers, context/output limits, and per-token rates change over time; verify at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
