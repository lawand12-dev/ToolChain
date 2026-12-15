---
schema_version: "2.0.0"
id: "tech:xai"
record_revision: 2
kind: "cloud_service"
name: "xAI API"
aliases: ["xAI"]
summary: "xAI hosted API for Grok models with chat completions, tool calling, and Responses-style endpoints billed per token."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python"]
maintainer:
  name: "xAI"
  type: "company"
  url: "https://x.ai"
links:
  official_site: "https://x.ai"
  documentation: "https://docs.x.ai"
  repository: null
  changelog: null
  pricing: "https://x.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token API billing for Grok models; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month; limited AI usage, including limited Chat requests and Grok Build agent requests.
    - name: Plus
      price_usd_month: 8
      summary: $8/month; shared AI usage pool; includes Grok Chat, Grok Build, and Grok API access.
    - name: Premium
      price_usd_month: 30
      summary: $30/month; 4x more usage compared to Plus; includes Grok Bot, latest Grok models, AI images and videos, code and app hosting, AI code review, and cloud agents and automations.
    - name: Super
      price_usd_month: 100
      summary: $100/month; 15x more usage compared to Plus, higher usage limits, early access to new features, and faster responses at peak times.
    - name: Ultra
      price_usd_month: 200
      summary: $200/month; 50x more usage compared to Plus, highest usage limits, earliest access to new features, priority access at peak times, and a team of experts for the hardest questions.
    - name: Teams
      price_usd_month: null
      summary: Billing basis and limits not shown; recommended for professionals collaborating with others.
    - name: Enterprise
      price_usd_month: null
      summary: Custom plan; contact sales about custom rate limits, dedicated infrastructure, SSO, compliance requirements, and volume pricing.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted API for xAI Grok frontier models; model catalogue and endpoints evolve by release."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You want hosted Grok models through an official API without operating inference infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need xAI chat, reasoning, or tool-calling endpoints integrated from your own application.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need offline or self-hosted Grok weights; this record covers the hosted xAI API only.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a specific model or feature the xAI hosted catalogue does not offer in your region.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Official hosted Grok access trades against per-token cost, remote data flow, and vendor catalogue limits.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted frontier-model API alternative to the direct OpenAI API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:openrouter", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Grok models are also reachable through multi-provider routers such as OpenRouter.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:anthropic-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted frontier-model API alternative to Anthropic's API; both sell hosted LLM access by token.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep API keys server-side and scoped per environment; treat prompts sent to the hosted API as data leaving your boundary."
evidence:
  - {"id": "ev-001", "claim": "xAI documentation describes the hosted xAI API for Grok chat and related model endpoints.", "source_url": "https://docs.x.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "xAI presents its Grok models and API offerings for developers on its official site.", "source_url": "https://x.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official xAI pricing page lists Grok subscription and API pricing plans."
    source_url: "https://x.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:xai: pricing.tiers (source: https://grok.com/pricing).'
    source_url: https://grok.com/pricing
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

# xAI API

## Overview
xAI API is xAI's hosted inference API for its Grok model catalogue, exposing chat completions, reasoning modes, and tool calling over HTTPS with API-key authentication and usage-based billing. Teams call Grok models from their own applications without running GPUs, trading local infrastructure for per-token cost and remote data flow.

## When to use
- You want hosted Grok models through an official API without operating inference infrastructure.
- You need xAI chat, reasoning, or tool-calling endpoints integrated from your own application.

## When to avoid
- You need offline or self-hosted Grok weights; this record covers the hosted xAI API only.
- You need a specific model or feature the xAI hosted catalogue does not offer in your region.

## Installation and setup
No local service to install; install the official Python SDK and hold an API key from the environment.
```bash
pip install openai
```

## Configuration and usage
Call a hosted Grok model through the OpenAI-compatible client with the xAI base URL:
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["XAI_API_KEY"], base_url="https://api.x.ai/v1")
resp = client.chat.completions.create(
    model="grok-latest",
    messages=[{"role": "user", "content": "Summarize this release note in one line."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted catalogue, limits, and endpoints change independently of any local deployment; pin model names at adoption.
- Per-token billing and remote processing replace local GPU cost and data-boundary control.

## Security and trust
- Scope keys per environment and rotate them; never ship keys in client-side code.
- Review xAI's data-processing terms for any confidential prompts or documents you send.

## Version notes
- Hosted service is unversioned; pin the exact model identifier and SDK version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | xAI API docs (hosted endpoints) | https://docs.x.ai | 2026-12-11 |
| `ev-002` | xAI official site | https://x.ai | 2026-12-11 |

**Unknowns:** Available models, rate limits, and per-token rates vary by plan and change over time; verify at adoption. Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK and model name at adoption time.
