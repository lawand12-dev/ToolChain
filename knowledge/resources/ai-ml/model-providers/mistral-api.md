---
schema_version: "2.0.0"
id: "tech:mistral-api"
record_revision: 2
kind: "cloud_service"
name: "Mistral AI API"
aliases: ["Mistral La Plateforme"]
summary: "Mistral AI hosted API (La Plateforme) for Mistral frontier and open-weight models with chat, embeddings, and function-calling endpoints."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python"]
maintainer:
  name: "Mistral AI"
  type: "company"
  url: "https://mistral.ai"
links:
  official_site: "https://mistral.ai"
  documentation: "https://docs.mistral.ai"
  repository: null
  changelog: null
  pricing: "https://mistral.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token API billing on La Plateforme; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free plan for a personal AI agent; limited messages, web searches, and coding sessions.
    - name: Pro
      price_usd_month: 14.99
      summary: $14.99 per month excluding taxes; higher usage limits and all-day coding.
    - name: Team
      price_usd_month: 24.99
      summary: $24.99 per user per month excluding taxes; up to 30GB storage per user, domain verification, and data export.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; private deployments with custom models, agents, workflows, audit logs, SAML SSO, and white label; contact sales.
    - name: Vibe Education
      price_usd_month: 0
      summary: Free for verified students, valid up to 12 months.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted API for Mistral models including open-weight releases; catalogue and endpoints evolve by release."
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
    - {"statement": "You want hosted Mistral models through an official API without operating inference infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need Mistral chat, embeddings, or function-calling endpoints integrated from your own application.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need offline or self-hosted weights only; use the open-weight Mistral models you can run yourself.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a specific model or feature the Mistral hosted catalogue does not offer in your region.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Official hosted Mistral access trades against per-token cost, remote data flow, and vendor catalogue limits.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted frontier-model API alternative to the direct OpenAI API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mistral", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "La Plateforme serves Mistral models that are also released as open weights.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provide hosted APIs for open-weight models; Mistral serves its own models while Together AI hosts third-party models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep API keys server-side and scoped per environment; treat prompts sent to the hosted API as data leaving your boundary."
evidence:
  - {"id": "ev-001", "claim": "Mistral AI documentation describes the hosted Mistral API for chat and related model endpoints.", "source_url": "https://docs.mistral.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Mistral AI presents its models and hosted offerings for developers and enterprises on its official site.", "source_url": "https://mistral.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "The official Mistral AI pricing page describes usage-based pricing for La Plateforme API access."
    source_url: "https://mistral.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:mistral-api: pricing.tiers (source: https://mistral.ai/pricing/).'
    source_url: https://mistral.ai/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Available models, rate limits, and per-token rates vary by plan and change over time; verify at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenAI-compatible"]
  auth_methods: ["api_key"]
---

# Mistral AI API

## Overview
Mistral AI API (La Plateforme) is Mistral's hosted inference API for its model catalogue, spanning frontier Mistral models and releases of its open-weight families. It exposes chat completions, embeddings, and function-calling style endpoints over HTTPS with API-key authentication and usage-based billing, so teams can call Mistral models without running GPUs.

## When to use
- You want hosted Mistral models through an official API without operating inference infrastructure.
- You need Mistral chat, embeddings, or function-calling endpoints integrated from your own application.

## When to avoid
- You need offline or self-hosted weights only; use the open-weight Mistral models you can run yourself.
- You need a specific model or feature the Mistral hosted catalogue does not offer in your region.

## Installation and setup
No local service to install; install the official Python SDK and hold an API key from the environment.
```bash
pip install mistralai
```

## Configuration and usage
Call a hosted Mistral model through the official SDK:
```python
import os
from mistralai import Mistral

client = Mistral(api_key=os.environ["MISTRAL_API_KEY"])
resp = client.chat.complete(
    model="mistral-large-latest",
    messages=[{"role": "user", "content": "Summarize this release note in one line."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted catalogue, limits, and endpoints change independently of the open weights; pin model names at adoption.
- Per-token billing and remote processing replace local GPU cost and data-boundary control.

## Security and trust
- Scope keys per environment and rotate them; never ship keys in client-side code.
- Review Mistral's data-processing terms for any confidential prompts or documents you send.

## Version notes
- Hosted service is unversioned; pin the exact model identifier and SDK version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mistral API docs (hosted endpoints) | https://docs.mistral.ai | 2026-12-11 |
| `ev-002` | Mistral AI official site | https://mistral.ai | 2026-12-11 |

**Unknowns:** Available models, rate limits, and per-token rates vary by plan and change over time; verify at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
