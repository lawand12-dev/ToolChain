---
schema_version: "2.0.0"
id: "tech:sambanova"
record_revision: 2
kind: "cloud_service"
name: "SambaNova Systems"
aliases: ["SambaNova Cloud"]
summary: "SambaNova Systems AI cloud providing managed inference and AI accelerator services, including an OpenAI-compatible model API."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "gpu-inference", "api-first", "llm", "llm-api"]
maintainer:
  name: "SambaNova Systems"
  type: "company"
  url: "https://sambanova.ai"
links:
  official_site: "https://sambanova.ai"
  documentation: "https://docs.sambanova.ai"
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
  summary: "Usage-based billing for SambaNova Cloud inference/services; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Per 1M tokens by model: gpt-oss-120b input 0.22 USD/output 0.59 USD; gemma-4-31B-it 0.38/1.15 USD; GLM-5.3 2.80/8.80 USD.'
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed AI cloud on SambaNova accelerators (hosted model inference API and systems); model catalogue evolves."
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
    - {"statement": "You need a managed OpenAI-compatible inference API without running your own GPU serving stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want to evaluate SambaNova-accelerator serving for pinned open/frontier models.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need weights to self-host on your own hardware; SambaNova Cloud is a hosted service, not a downloadable model.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot accept provider model catalogue, rate limits, or data terms for your workload.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Hosted accelerator inference trades against provider catalogue/endpoint coupling and usage-based cost.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:groq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted fast-inference API alternative with a different accelerator stack and model catalogue.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed open-model inference alternative to SambaNova Cloud endpoints.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:cerebras", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cerebras serves hosted fast LLM inference; SambaNova instead targets enterprise AI inference on its systems and cloud.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Scope SambaNova API keys per project, enforce client-side budgets/retries, and review data-retention terms for prompts sent to hosted models."
evidence:
  - {"id": "ev-001", "claim": "SambaNova Systems presents its AI accelerators and SambaNova Cloud services on its official site.", "source_url": "https://sambanova.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "SambaNova documentation covers its cloud inference API and platform usage.", "source_url": "https://docs.sambanova.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official SambaNova site presents its AI inference platform and systems for model deployment."
    source_url: "https://sambanova.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:sambanova: pricing.tiers (source: https://cloud.sambanova.ai/plans/pricing).'
    source_url: https://cloud.sambanova.ai/plans/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Hosted models, accelerator capacity, rate limits, and prices change over time; verify the pinned catalogue at adoption."
  - "Latest stable version is not asserted here; hosted cloud is unversioned, pin the exact model endpoint at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenAI-compatible HTTP"]
  auth_methods: ["api_key"]
---

# SambaNova Systems

## Overview
SambaNova Systems builds AI accelerators and runs SambaNova Cloud, a managed service exposing hosted model inference through an OpenAI-compatible API. Teams call pinned hosted models instead of operating GPU serving infrastructure, trading self-hosting control for provider capacity, catalogue, and rate limits.

## When to use
- You need a managed OpenAI-compatible inference API without running your own GPU serving stack.
- You want to evaluate SambaNova-accelerator serving for pinned open/frontier models.

## When to avoid
- You need weights to self-host on your own hardware; SambaNova Cloud is a hosted service, not a downloadable model.
- You cannot accept provider model catalogue, rate limits, or data terms for your workload.

## Installation and setup
No local service to install; authenticate to SambaNova Cloud with an API key:
```bash
export SAMBANOVA_API_KEY="<api-key>"  # store in your secret manager, never in code
```

## Configuration and usage
Call a pinned hosted model through the OpenAI-compatible endpoint (pin model name from SambaNova docs):
```python
from openai import OpenAI
import os

client = OpenAI(api_key=os.environ["SAMBANOVA_API_KEY"], base_url="https://api.sambanova.ai/v1")
resp = client.chat.completions.create(model="<pinned-hosted-model>", messages=[{"role": "user", "content": "Hello"}])
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted catalogue and per-model limits are provider-controlled; a model you benchmark today may be renamed or repriced.
- You still own prompt design, evaluation, retries, and cost controls in your client application.

## Security and trust
- Scope API keys per project/environment and set spend/rate budgets client-side; rotate keys on staff changes.
- Review data-retention and acceptable-use terms before sending private or regulated inputs to hosted endpoints.

## Version notes
- Hosted cloud is unversioned; pin the exact hosted model ID, endpoint, and client version you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SambaNova official site | https://sambanova.ai | 2026-12-11 |
| `ev-002` | SambaNova documentation | https://docs.sambanova.ai | 2026-12-11 |

**Unknowns:** Hosted models, accelerator capacity, rate limits, and prices change over time; verify the pinned catalogue at adoption. Latest stable version is not asserted here; hosted cloud is unversioned, pin the exact model endpoint at adoption time.
