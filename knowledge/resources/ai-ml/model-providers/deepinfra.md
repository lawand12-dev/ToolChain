---
schema_version: "2.0.0"
id: "tech:deepinfra"
record_revision: 2
kind: "cloud_service"
name: "DeepInfra"
aliases: ["DeepInfra API"]
summary: "Hosted GPU inference API for open-weight LLMs, embeddings, and other ML models with pay-per-use pricing and OpenAI-compatible endpoints."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "gpu-inference", "open-weights", "llm-sdk"]
maintainer:
  name: "DeepInfra"
  type: "company"
  url: "https://deepinfra.com"
links:
  official_site: "https://deepinfra.com"
  documentation: "https://deepinfra.com/docs"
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
  summary: "Pay-per-use pricing for hosted inference; exact per-model rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Per-inference-request service tier; 1x base price. Default for production traffic.
    - name: Priority
      price_usd_month: null
      summary: Per-inference-request service tier; 1.5x base price. Scheduled ahead of Standard for faster time-to-first-token.
    - name: Flex
      price_usd_month: null
      summary: Per-inference-request service tier; 0.8x base price. For batch and async jobs that can wait; requests can queue or fail when a model is busy.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted inference across open-weight models; each base model's licence still applies to weights and outputs as specified by its publisher."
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
    - {"statement": "You want cheap, elastic hosted inference for open-weight models without running GPUs yourself.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need embeddings or chat models behind a simple HTTP API and can accept vendor-managed slugs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your data cannot leave your VPC or jurisdiction, or you need custom serving kernels and weight-level control.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need a proprietary frontier model that DeepInfra does not host.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Low-friction elastic capacity trades against vendor-controlled catalogue, limits, and variable per-token cost.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted open-weight inference alternative; choose by catalogue, price, and latency benchmarks.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed hosted inference instead of self-hosting vLLM on owned GPUs.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:fireworks", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Fireworks AI is another hosted inference provider for open-weight models, chosen by catalogue, latency, and price.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts sent to hosted models leave your environment; use scoped keys and avoid sending secrets or regulated personal data."
evidence:
  - {"id": "ev-001", "claim": "DeepInfra documentation describes its hosted inference API for open-weight models behind HTTP endpoints.", "source_url": "https://deepinfra.com/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "DeepInfra's official site presents hosted GPU inference for LLMs, embeddings, and ML models on a pay-per-use basis.", "source_url": "https://deepinfra.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "DeepInfra presents hosted GPU inference for open-weight models on pay-per-use terms under proprietary service terms."
    source_url: "https://deepinfra.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:deepinfra: pricing.tiers (source: https://deepinfra.com/pricing).'
    source_url: https://deepinfra.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Hosted model slugs, endpoint paths, and per-token prices change and were not pinned here."
  - "Each hosted model's licence applies separately from DeepInfra's service terms."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# DeepInfra

## Overview
DeepInfra provides hosted GPU inference for open-weight LLMs, embeddings, and other ML models over HTTP APIs. Teams call vendor-hosted model endpoints instead of provisioning GPUs, and the catalogue spans many open-weight families suitable for chat, coding, and embedding workloads.

## When to use
- Elastic hosted inference for open-weight models without GPU operations.
- Embedding or chat endpoints where per-use pricing beats maintaining idle capacity.

## When to avoid
- Data-residency or secrecy constraints that forbid third-party inference.
- Catalogue gaps or serving requirements that need custom kernels or private weights.

## Installation and setup
No local server required; call the HTTPS API directly or through an OpenAI-compatible client.
```bash
pip install openai
```

## Configuration and usage
Use the OpenAI client against DeepInfra's OpenAI-compatible base URL (confirm the current slug in the docs):
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.deepinfra.com/v1/openai", api_key=os.environ["DEEPINFRA_API_KEY"])
resp = client.chat.completions.create(
    model="meta-llama/Meta-Llama-3.1-70B-Instruct",  # placeholder: use a current slug
    messages=[{"role": "user", "content": "Summarise this incident timeline in three bullets."}],
    temperature=0.2,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Model slugs and endpoint paths are vendor-controlled and can change; pin slugs and monitor deprecations.
- Per-token pricing is convenient at variable load but can exceed self-hosted cost at sustained high volume.

## Security and trust
- Keep DEEPINFRA_API_KEY server-side; issue separate keys per environment and rotate on staff changes.
- Do not send secrets, credentials, or regulated personal data to hosted endpoints without an approved data agreement.

## Version notes
- Hosted service is unversioned; confirm current model slugs and prices in the official docs at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DeepInfra docs | https://deepinfra.com/docs | 2026-12-11 |
| `ev-002` | DeepInfra official site | https://deepinfra.com | 2026-12-11 |

**Unknowns:** Hosted model slugs, endpoint paths, and per-token prices change and were not pinned here. Each hosted model's licence applies separately from DeepInfra's service terms. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
