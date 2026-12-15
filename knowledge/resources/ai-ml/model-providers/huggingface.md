---
schema_version: "2.0.0"
id: "tech:huggingface"
record_revision: 2
kind: "cloud_service"
name: "Hugging Face Inference"
aliases: ["Hugging Face Inference API", "HF Inference Providers"]
summary: "Hugging Face hosted serverless inference for thousands of open-weight models across chat, vision, audio, and embeddings via REST and client SDKs."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
links:
  official_site: "https://huggingface.co/inference-providers"
  documentation: "https://huggingface.co/docs/inference-providers/index"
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
  summary: "Usage-based hosted inference pricing per provider/model; exact rates and free allowances were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: PRO Account
      price_usd_month: 9
      summary: $9/month; personal account. Includes 10× private storage capacity, 2× public storage capacity, $2 monthly inference credits, and 8× ZeroGPU quota with highest queue priority.
    - name: Team
      price_usd_month: 20
      summary: $20/month per user. Includes SSO, Storage Regions, Audit Logs, Resource Groups, usage analytics, and other team features.
    - name: Enterprise
      price_usd_month: 500
      summary: $500/month per user. Includes Team benefits, highest storage, bandwidth, and API rate limits, SCIM provisioning, advanced security, managed billing with annual commitments, compliance processes, and dedicated support.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Provider-routed serverless inference over Hub-hosted open-weight models; routing and model availability change over time."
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
    - {"statement": "You want one API key to call many Hub-hosted open-weight models without operating GPU infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are prototyping with a Hub model and want hosted inference before committing to self-hosting.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need private weights, guaranteed capacity, or a model not exposed through the hosted catalogue.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your data-residency rules forbid sending inputs to a third-party hosted endpoint.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Instant access to a vast open-weight catalogue trades against provider routing variance and limited deployment control.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "InferenceClient calls the same Hub-hosted checkpoints that Transformers loads locally.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:replicate", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hub-native hosted open-model inference instead of Replicate's model marketplace.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hugging Face model libraries and Hub checkpoints are commonly loaded and fine-tuned with PyTorch.", "status": "verified", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "huggingface_token"]
  trust_notes: "Treat HF tokens as secrets, scope them per project, and send only data approved for third-party hosted processing."
evidence:
  - {"id": "ev-001", "claim": "Hugging Face Inference Providers documentation describes serverless access to hosted models through a unified API.", "source_url": "https://huggingface.co/docs/inference-providers/index", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face's inference providers page presents hosted inference across many open-weight models and providers.", "source_url": "https://huggingface.co/inference-providers", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Hugging Face pricing page describes plans for Hub and Inference Providers."
    source_url: "https://huggingface.co/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:huggingface: pricing.tiers (source: https://huggingface.co/pricing).'
    source_url: https://huggingface.co/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Routed provider, model availability, rate limits, and pricing change over time; verify the current model and provider at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["access_token"]
---

# Hugging Face Inference

## Overview
Hugging Face Inference (now presented as Inference Providers) exposes Hub-hosted open-weight models through serverless REST endpoints and the huggingface_hub InferenceClient. Requests are routed to hosting providers, covering text generation, vision, audio, and embeddings behind one access token.

## When to use
- You want one API key to call many Hub-hosted open-weight models without operating GPU infrastructure.
- You are prototyping with a Hub model and want hosted inference before committing to self-hosting.

## When to avoid
- You need private weights, guaranteed capacity, or a model not exposed through the hosted catalogue.
- Your data-residency rules forbid sending inputs to a third-party hosted endpoint.

## Installation and setup
No local service; install huggingface_hub and authenticate with a Hub access token.
```bash
pip install huggingface_hub
```

## Configuration and usage
Call a hosted chat model through InferenceClient:
```python
import os
from huggingface_hub import InferenceClient

client = InferenceClient(api_key=os.environ["HF_TOKEN"])
resp = client.chat.completions.create(
    model=os.environ["HF_MODEL_ID"],
    messages=[{"role": "user", "content": "Summarise this changelog entry in one line."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Availability, latency, and limits depend on the routing provider for each model.
- Long-running or fine-tuned private deployments need dedicated endpoints or self-hosting instead.

## Security and trust
- Create scoped, read-only HF tokens per environment and keep them server-side.
- Inputs are processed by third-party providers; apply your data policy before sending sensitive text.

## Version notes
- Hosted service is unversioned; pin the model ID and provider behaviour with evals, and confirm limits at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugging Face Inference Providers documentation | https://huggingface.co/docs/inference-providers/index | 2026-12-11 |
| `ev-002` | Hugging Face's inference providers page | https://huggingface.co/inference-providers | 2026-12-11 |

**Unknowns:** Routed provider, model availability, rate limits, and pricing change over time; verify the current model and provider at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
