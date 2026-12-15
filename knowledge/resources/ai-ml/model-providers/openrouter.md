---
schema_version: "2.0.0"
id: "tech:openrouter"
record_revision: 2
kind: "cloud_service"
name: "OpenRouter"
aliases: ["OpenRouter.ai"]
summary: "Hosted multi-provider LLM gateway exposing models from many vendors through one OpenAI-compatible API with usage-based per-token billing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm-sdk", "routing", "python", "typescript"]
maintainer:
  name: "OpenRouter"
  type: "company"
  url: "https://openrouter.ai"
links:
  official_site: "https://openrouter.ai"
  documentation: "https://openrouter.ai/docs"
  repository: null
  changelog: null
  pricing: "https://openrouter.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-per-token pricing set per model and provider endpoint, billed through OpenRouter credits."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 25+ free models, 4 free providers, 5-workspace limit, 50 requests/day, community support; no platform fee
    - name: Standard
      price_usd_month: null
      summary: 700+ models, 100+ providers, 5.5% platform fee on credits, email support; inference billed per-token at model rates
    - name: Business
      price_usd_month: null
      summary: 700+ models, 100+ providers, 8% platform fee, 1,000-workspace limit, EU/US in-region routing, email support
    - name: Enterprise
      price_usd_month: null
      summary: Custom workspace limits, SSO/SAML, contractual SLAs, dedicated support team, invoicing; fee discounts available, custom pricing
platforms: ["cloud", "browser"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Unified gateway over hosted third-party models; model availability, context limits, and pricing vary per upstream provider."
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
    - {"statement": "You want one API key and one OpenAI-compatible endpoint to reach models from many upstream providers without separate vendor accounts.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You require a contractual single-vendor SLA, dedicated data-residency region, or direct vendor support for one frontier model.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Routing across providers adds a middleman: per-model pricing, context limits, and data-handling terms are set by each upstream provider.", "evidence_ids": ["ev-001", "ev-003"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenAI-compatible gateway alternative to direct OpenAI API access.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:anthropic-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Access Anthropic models through OpenRouter instead of the direct Anthropic API.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vercel-ai-sdk", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Callable from Vercel AI SDK via an OpenAI-compatible provider configuration.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts transit both OpenRouter and the upstream model provider; review each provider's data-retention terms before sending sensitive content."
evidence:
  - {"id": "ev-001", "claim": "OpenRouter offers a unified API to access models from multiple providers through one OpenAI-compatible interface.", "source_url": "https://openrouter.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The OpenRouter Models API exposes model metadata including capabilities, context limits, pricing, and provider endpoints.", "source_url": "https://openrouter.ai/docs/api_reference/models", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "OpenRouter pricing is usage-based per model and provider endpoint and is listed on the official pricing page.", "source_url": "https://openrouter.ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-004"
    claim: "OpenRouter pricing is usage-based per model and provider endpoint and is listed on the official pricing page."
    source_url: "https://openrouter.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact per-model prices, context limits, and fallback behaviour change as providers deploy; check the Models API at adoption time.", "Data-retention options depend on the upstream provider selected for each request."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "SSE"]
  auth_methods: ["api_key"]
---

# OpenRouter

## Overview
OpenRouter is a hosted LLM gateway aggregating models from many providers behind a single OpenAI-compatible chat-completions API. Clients authenticate with one OpenRouter API key, address models by provider-qualified slugs, and can configure provider routing and fallbacks; its Models API exposes a continuously updated catalog with capabilities, context limits, pricing, and provider endpoints.

## When to use
- Applications that want to compare or swap models across vendors behind one client and one bill.
- Prototypes and eval harnesses that need to benchmark many models through identical request code.

## When to avoid
- Regulated workloads needing a direct vendor contract, guaranteed data residency, or provider-side zero-retention guarantees for a specific model.
- Teams that must pin a single upstream provider's exact serving stack; routing can change endpoints.

## Installation and setup
```bash
# No SDK required; any HTTP client works. Optional client:
pip install openai   # point it at https://openrouter.ai/api/v1
```

## Configuration and usage
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://openrouter.ai/api/v1", api_key=os.environ["OPENROUTER_API_KEY"])
resp = client.chat.completions.create(
    model=os.environ["OPENROUTER_MODEL"],  # provider-qualified model slug
    messages=[{"role": "user", "content": "Summarize connection-pool sizing in three bullets."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Per-model context limits, rate limits, and prices belong to the upstream provider endpoint, not OpenRouter — pin model slug and provider in production.
- Adding a routing middleman adds latency and another party that sees prompts; check the selected provider's retention policy per route.

## Security and trust
- Keep OPENROUTER_API_KEY server-side only; never ship it in browser bundles.
- Treat streamed model output as untrusted input before passing it to tools, databases, or shells.

## Version notes
- The service is unversioned and continuously updated; no exact latest-stable release is asserted. Pin model slugs and re-check the Models API catalog at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenRouter docs | https://openrouter.ai/docs | 2026-12-11 |
| `ev-002` | Models API reference | https://openrouter.ai/docs/api_reference/models | 2026-12-11 |
| `ev-003` | OpenRouter pricing | https://openrouter.ai/pricing | 2026-12-11 |

**Unknowns:** Exact per-model prices, context limits, and fallback behaviour change as providers deploy; check the Models API at adoption time. Data-retention options depend on the upstream provider selected for each request.
