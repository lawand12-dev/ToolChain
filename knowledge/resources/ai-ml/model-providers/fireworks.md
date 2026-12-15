---
schema_version: "2.0.0"
id: "tech:fireworks"
record_revision: 2
kind: "cloud_service"
name: "Fireworks AI"
aliases: ["Fireworks"]
summary: "Hosted inference platform for open-weight LLMs and multimodal models with an OpenAI-compatible API, fine-tuning, and usage-based pricing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "open-weights", "fine-tuning", "gpu-inference"]
maintainer:
  name: "Fireworks AI"
  type: "company"
  url: "https://fireworks.ai"
links:
  official_site: "https://fireworks.ai"
  documentation: "https://docs.fireworks.ai"
  repository: null
  changelog: null
  pricing: "https://fireworks.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go per-token pricing for serverless inference; exact per-model rates are on the official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Pro
      price_usd_month: 8
      summary: For individual developers; $8 per month. Includes open models, usage against your plan cap, and works with your AI tools.
    - name: Team
      price_usd_month: 10
      summary: For teams, with usage per member; $10 per seat per month, up to 200 seats. Includes everything in Pro and higher usage per seat.
    - name: Enterprise
      price_usd_month: null
      summary: Custom terms and controls; contact sales for pricing. Includes SSO, SCIM and audit logs, groups and Model Policy, account, user and group limits, and custom terms and support.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Serverless inference plus fine-tuning for hosted open-weight models; each base model's licence still applies."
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
    - {"statement": "You want hosted open-weight inference without operating GPUs, with optional fine-tuning in the same account.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need an OpenAI-compatible endpoint and can accept managed model slugs and per-token pricing.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your compliance boundary forbids sending prompts or training data to a third-party inference cloud.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need weight-level control, custom kernels, or a model Fireworks does not host.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Managed elasticity and no GPU operations trade against vendor lock-in to Fireworks model slugs, limits, and pricing.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted open-weight inference and fine-tuning alternative; choose by model catalogue, latency, and price.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed serverless inference instead of self-hosting vLLM on your own GPUs.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:deepinfra", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "DeepInfra is another hosted inference provider for open-weight models, chosen by catalogue, latency, and price.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts and any fine-tuning data leave your environment; scrub secrets/PII before upload and scope API keys per project."
evidence:
  - {"id": "ev-001", "claim": "Fireworks AI documentation describes serverless inference, fine-tuning, and an OpenAI-compatible API for hosted models.", "source_url": "https://docs.fireworks.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Fireworks AI pricing page lists usage-based pricing for hosted inference and fine-tuning.", "source_url": "https://fireworks.ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Fireworks AI pricing page lists usage-based prices for hosted inference and fine-tuning under proprietary service terms."
    source_url: "https://fireworks.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted model slugs, rate limits, and per-token prices change and were not pinned here."
  - "Each hosted model's licence applies separately from Fireworks' service terms."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "SSE"]
  auth_methods: ["api_key"]
---

# Fireworks AI

## Overview
Fireworks AI is a hosted inference and fine-tuning platform focused on open-weight models. It serves models through an OpenAI-compatible API so existing clients work after changing the base URL, model slug, and API key, and it offers hosted fine-tuning for supported base models.

## When to use
- Running open-weight models in production without operating a GPU cluster.
- Fine-tuning a supported open-weight base model and serving it from the same vendor.

## When to avoid
- Air-gapped or data-residency-constrained workloads that cannot use a third-party inference cloud.
- Models or serving customisations not offered in Fireworks' catalogue.

## Installation and setup
No local server required; use the HTTPS API directly or via the OpenAI SDK.
```bash
pip install openai
```

## Configuration and usage
Call Fireworks through its OpenAI-compatible endpoint (replace the model slug with a current one from the docs):
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.fireworks.ai/inference/v1", api_key=os.environ["FIREWORKS_API_KEY"])
resp = client.chat.completions.create(
    model="accounts/fireworks/models/llama-v3p3-70b-instruct",  # placeholder: use a current slug
    messages=[{"role": "user", "content": "Give a three-step rollback plan for a bad deploy."}],
    temperature=0.2,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Catalogue and slugs are vendor-controlled and change; pin model slugs and add contract tests for responses.
- Per-token serverless pricing suits variable load; sustained high volume may favour dedicated capacity or self-hosting.

## Security and trust
- Keep FIREWORKS_API_KEY server-side and issue scoped keys per environment.
- Scrub credentials and PII from prompts and fine-tuning datasets before sending them to the hosted service.

## Version notes
- Hosted service is unversioned; confirm current model slugs, limits, and prices on the official pricing page at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Fireworks AI docs | https://docs.fireworks.ai | 2026-12-11 |
| `ev-002` | Fireworks AI pricing | https://fireworks.ai/pricing | 2026-12-11 |

**Unknowns:** Hosted model slugs, rate limits, and per-token prices change and were not pinned here. Each hosted model's licence applies separately from Fireworks' service terms. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
