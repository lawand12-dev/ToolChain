---
schema_version: "2.0.0"
id: "tech:cerebras"
record_revision: 2
kind: "cloud_service"
name: "Cerebras Inference"
aliases: ["Cerebras Inference API", "Cerebras Systems Inference"]
summary: "Hosted LLM inference API running open-weight models on Cerebras wafer-scale hardware with OpenAI-compatible endpoints and usage-based pricing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "gpu-inference", "open-weights", "llm-sdk"]
maintainer:
  name: "Cerebras Systems"
  type: "company"
  url: "https://www.cerebras.ai"
links:
  official_site: "https://www.cerebras.ai"
  documentation: "https://inference-docs.cerebras.ai"
  repository: "https://github.com/Cerebras/cerebras-cloud-sdk-python"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token pricing for hosted inference; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Developer*
      price_usd_month: null
      summary: Self-serve pay-as-you-go (usage-based), with a one-time $5 promotional credit to start; for development, evaluation, and experimentation, not production. Listed model rates are per million tokens.
    - name: Enterprise
      price_usd_month: null
      summary: Contact for a quote; production workloads, with production-ready capacity, higher rate limits, enhanced latency options, and a dedicated account team.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted inference on Cerebras wafer-scale systems; hosted model catalogue is narrower than general GPU clouds."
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
    - {"statement": "You want very low-latency hosted inference for supported open-weight LLMs via an OpenAI-compatible API.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need elastic capacity without operating GPU clusters and accept a managed catalogue.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your model of choice is not in Cerebras' hosted catalogue, or you need custom serving control.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your data cannot be sent to a third-party inference provider.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Latency-optimised wafer-scale serving trades against a narrower catalogue and vendor-specific limits.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:groq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Latency-focused hosted inference alternative; both target fast thin-API serving of open-weight models.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenAI-compatible hosted inference alternative specialised on Cerebras hardware and supported open models.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cerebras and Together AI both provide fast hosted inference APIs for open-weight models.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Prompts leave your environment; keep API keys scoped per environment and avoid sending secrets or regulated data without approval."
evidence:
  - {"id": "ev-001", "claim": "Cerebras inference documentation describes its OpenAI-compatible API for running supported models on Cerebras systems.", "source_url": "https://inference-docs.cerebras.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Cerebras official site presents its wafer-scale AI systems and cloud inference offerings.", "source_url": "https://www.cerebras.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Cerebras Python API library repository provides access to the Cerebras REST API from Python applications."
    source_url: "https://github.com/Cerebras/cerebras-cloud-sdk-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cerebras: pricing.tiers (source: https://www.cerebras.ai/pricing).'
    source_url: https://www.cerebras.ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Hosted model slugs, token limits, and per-token prices change and were not pinned here."
  - "Each hosted model's licence applies separately from Cerebras' service terms."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "SSE"]
  auth_methods: ["api_key"]
---

# Cerebras Inference

## Overview
Cerebras Inference is a hosted API for running supported open-weight LLMs on Cerebras wafer-scale hardware, exposed through OpenAI-compatible endpoints. Its selling point is very high inference throughput and low latency for the models it hosts, accessed like any other managed chat-completions API.

## When to use
- Latency-sensitive chat or agent features on supported open-weight models.
- Elastic hosted inference without operating your own GPU fleet.

## When to avoid
- Models outside Cerebras' hosted catalogue or workloads needing custom serving stacks.
- Data-residency constraints that forbid third-party inference.

## Installation and setup
No local installation required; call the HTTPS API with an API key, optionally via the OpenAI SDK.
```bash
pip install openai
```

## Configuration and usage
Point an OpenAI-compatible client at Cerebras (confirm the current model slug in the docs):
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.cerebras.ai/v1", api_key=os.environ["CEREBRAS_API_KEY"])
resp = client.chat.completions.create(
    model="llama-3.3-70b",  # placeholder: use a current hosted slug
    messages=[{"role": "user", "content": "Draft a concise outage update for customers."}],
    temperature=0.2,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Catalogue is narrower than general GPU-inference clouds; supported models and context limits differ per slug.
- Vendor-controlled limits and pricing require load testing against your real traffic before committing.

## Security and trust
- Keep CEREBRAS_API_KEY server-side and create per-environment keys.
- Avoid sending secrets or regulated personal data to hosted endpoints without an approved agreement.

## Version notes
- Hosted service is unversioned; confirm current model slugs and limits in the official inference docs at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cerebras inference docs | https://inference-docs.cerebras.ai | 2026-12-11 |
| `ev-002` | Cerebras official site | https://www.cerebras.ai | 2026-12-11 |

**Unknowns:** Hosted model slugs, token limits, and per-token prices change and were not pinned here. Each hosted model's licence applies separately from Cerebras' service terms. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
