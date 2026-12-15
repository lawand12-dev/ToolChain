---
schema_version: "2.0.0"
id: "tech:helicone"
record_revision: 2
kind: "cloud_service"
name: "Helicone"
aliases: ["Helicone AI Gateway", "helicone.ai"]
summary: "Hosted LLM observability and AI gateway that logs requests, cost, and latency through a proxy header or base-URL change, with caching and rate-limit features."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "llm-api", "observability", "evaluation", "analytics", "api-first", "typescript", "python"]
maintainer:
  name: "Helicone"
  type: "company"
  url: "https://www.helicone.ai"
links:
  official_site: "https://www.helicone.ai"
  documentation: "https://docs.helicone.ai"
  repository: "https://github.com/Helicone/helicone"
  changelog: null
  pricing: "https://www.helicone.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free tier plus usage-based paid plans scaling by logged requests/storage, per official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: 'Free tier: 10,000 requests/mo, 1 GB storage, 1 seat, 1 organization, 7-day retention, 10 logs/min ingestion'
    - name: Pro
      price_usd_month: 79
      summary: '$79/mo: unlimited seats, 1 organization, 10K free requests + usage-based thereafter, 1 GB free storage + usage-based, 1-month retention, 1,000 logs/min ingestion; 7-day free trial'
    - name: Team
      price_usd_month: 799
      summary: '$799/mo: unlimited seats, 5 organizations, 10K free requests + usage-based thereafter, 1 GB free storage + usage-based, 3-month retention, 15,000 logs/min ingestion; 7-day free trial'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing (contact sales): unlimited organizations, forever retention, 30,000 logs/min ingestion, 1,000 API calls/min'
platforms: ["cloud", "browser"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proxy/gateway model: requests flow through Helicone to reach providers; hosted-service terms apply to logged payloads."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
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
    - {"statement": "You want low-instrumentation LLM request logging — cost, latency, tokens, prompts — by routing provider calls through Helicone.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You cannot route prompts through a third-party proxy (data-residency/air-gap), or you need deep agent-span tracing (Langfuse).", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Proxy placement puts a third party in the request path and adds latency/failure surface to every model call.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Langfuse offers tracing/evals with self-hosting instead of proxy-only logging.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:openai-api", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Helicone proxies OpenAI-compatible provider requests by changing the base URL or adding its header.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langsmith", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provide LLM tracing and observability; Helicone centers on a proxy gateway while LangSmith centers on tracing and evaluation workflows.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts/completions transit and are stored by Helicone; redact sensitive fields, scope keys, and review retention before enabling on production traffic."
evidence:
  - {"id": "ev-001", "claim": "Helicone is an LLM observability/gateway platform whose official pricing page describes usage-based plans.", "source_url": "https://www.helicone.ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Helicone documentation covers request logging, gateway routing, caching, and cost/latency analytics for LLM calls.", "source_url": "https://docs.helicone.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Helicone pricing page describes usage-based plans for the LLM observability and gateway platform."
    source_url: "https://www.helicone.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact free-tier quotas, overage prices, and retention windows were not pinned here; check the pricing page at adoption.", "Whether the open-source gateway components change the hosted service terms was not asserted in this entry."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Helicone

## Overview
Helicone is a hosted LLM observability platform and AI gateway. Its classic integration is non-invasive: point an OpenAI-compatible client at Helicone's gateway (or add its auth header) and requests, responses, token counts, latency, and cost are logged for analytics, with optional caching, rate limiting, and fallbacks across providers.

## When to use
- Getting cost/latency/prompt dashboards for existing LLM calls without rewriting application code paths.
- Adding response caching and provider fallbacks at the gateway layer.

## When to avoid
- Workloads that cannot send prompts through a third-party proxy, or that need hierarchical agent tracing/eval datasets as the core feature.
- Offline/self-hosted observability mandates (Langfuse/Phoenix self-hosted).

## Installation and setup
```bash
# No SDK required: route provider calls through https://gateway.helicone.ai/v1
# Optional SDKs: pip install helicone  /  npm install helicone
```

## Configuration and usage
```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://gateway.helicone.ai/v1",
    api_key=os.environ["HELICONE_API_KEY"],
)
resp = client.chat.completions.create(
    model=os.environ["PROVIDER_MODEL"],  # provider model slug routed via Helicone
    messages=[{"role": "user", "content": "Summarize this support ticket in one line."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Proxy in the request path: added latency, another availability dependency, and third-party prompt storage.
- Request-level logging is shallower than full agent-span tracing/evaluation platforms for multi-step systems.

## Security and trust
- Redact secrets/PII at the client or gateway settings; logged prompts are retained per plan terms.
- Scope and rotate HELICONE_API_KEY; disable logging for highly sensitive routes.

## Version notes
- The service is unversioned; no exact latest-stable release is asserted. Confirm quotas on the official pricing page at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official pricing | https://www.helicone.ai/pricing | 2026-12-11 |
| `ev-002` | Official documentation | https://docs.helicone.ai | 2026-12-11 |

**Unknowns:** Exact free-tier quotas, overage prices, and retention windows were not pinned here; check the pricing page at adoption. Whether the open-source gateway components change the hosted service terms was not asserted in this entry.
