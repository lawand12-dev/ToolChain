---
schema_version: "2.0.0"
id: "tech:novita"
record_revision: 2
kind: "cloud_service"
name: "Novita AI"
aliases: ["Novita"]
summary: "Novita AI hosted inference platform serving open-weight LLMs and image models through OpenAI-compatible APIs."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "gpu-inference"]
maintainer:
  name: "Novita"
  type: "company"
  url: "https://novita.ai"
links:
  official_site: "https://novita.ai"
  documentation: "https://novita.ai/docs"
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
      summary: Per-1M-token model pricing, e.g. Kimi K3.1 Pro input $2/output $10, Kimi K2.6 $0.8/$3.4, Hy4 Flash $0.07/$0.281 per 1M tokens; rates vary by model.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted inference for open-weight models (LLM and image APIs); catalogue and endpoints evolve by release."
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
    - {"statement": "You want hosted open-weight models through an API without operating GPU inference yourself.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need an OpenAI-compatible endpoint for popular open LLMs integrated from your own application.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need offline or self-hosted weights only; run the open checkpoints on your own inference stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a frontier proprietary model the Novita catalogue does not carry in your region.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Hosted open-model access removes GPU operations but adds per-token cost and a remote data boundary.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted open-weight inference API alternative with a similar OpenAI-compatible surface.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:openrouter", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Single-vendor hosted model API alternative to multi-provider routing.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:fireworks", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provide hosted inference APIs for open-weight models with OpenAI-compatible endpoints.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep API keys server-side and scoped per environment; treat prompts sent to the hosted API as data leaving your boundary."
evidence:
  - {"id": "ev-001", "claim": "Novita AI documentation describes hosted model APIs for LLM and image inference endpoints.", "source_url": "https://novita.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Novita presents its hosted AI inference platform and model catalogue on its official site.", "source_url": "https://novita.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "The official Novita AI site presents hosted AI inference services offered under commercial terms."
    source_url: "https://novita.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:novita: pricing.tiers (source: https://novita.ai/pricing).'
    source_url: https://novita.ai/pricing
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

# Novita AI

## Overview
Novita AI is a hosted inference platform serving popular open-weight LLMs and image models through OpenAI-compatible APIs. Teams call hosted checkpoints with API keys and usage-based billing instead of running GPU serving stacks, which fits prototyping and steady production traffic on models they do not want to operate themselves.

## When to use
- You want hosted open-weight models through an API without operating GPU inference yourself.
- You need an OpenAI-compatible endpoint for popular open LLMs integrated from your own application.

## When to avoid
- You need offline or self-hosted weights only; run the open checkpoints on your own inference stack.
- You need a frontier proprietary model the Novita catalogue does not carry in your region.

## Installation and setup
No local service to install; hold an API key from the environment and call the OpenAI-compatible endpoint.
```bash
export NOVITA_API_KEY="..."
```

## Configuration and usage
Call a hosted open model through the OpenAI-compatible client:
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["NOVITA_API_KEY"], base_url="https://api.novita.ai/openai")
resp = client.chat.completions.create(
    model="meta-llama/llama-3.3-70b-instruct",
    messages=[{"role": "user", "content": "Summarize this release note in one line."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted catalogue, limits, and routing change independently of the open weights; pin model names at adoption.
- Per-token billing and remote processing replace local GPU cost and data-boundary control.

## Security and trust
- Scope keys per environment and rotate them; never ship keys in client-side code.
- Review Novita's data-processing terms for any confidential prompts or documents you send.

## Version notes
- Hosted service is unversioned; pin the exact model identifier and SDK version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Novita AI docs (hosted model APIs) | https://novita.ai/docs | 2026-12-11 |
| `ev-002` | Novita official site | https://novita.ai | 2026-12-11 |

**Unknowns:** Available models, rate limits, and per-token rates vary by plan and change over time; verify at adoption. Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK and model name at adoption time.
