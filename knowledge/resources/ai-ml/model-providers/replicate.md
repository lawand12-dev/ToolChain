---
schema_version: "2.0.0"
id: "tech:replicate"
record_revision: 2
kind: "cloud_service"
name: "Replicate"
aliases: ["Replicate API"]
summary: "Cloud platform to run, fine-tune, and deploy ML models (including LLMs and image models) via API with pay-per-use hardware pricing."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "gpu-inference", "serverless", "llm-sdk"]
maintainer:
  name: "Replicate"
  type: "company"
  url: "https://replicate.com"
links:
  official_site: "https://replicate.com"
  documentation: "https://replicate.com/docs"
  repository: null
  changelog: null
  pricing: "https://replicate.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-per-run or per-second GPU pricing depending on model and hardware; exact rates are on the official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Public models billed per second by hardware: CPU $0.000100/sec ($0.36/hr), 1x A100 80GB $0.001400/sec ($5.04/hr), 1x H100 $0.001525/sec ($5.49/hr); pay only for processing time.'
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted model-running platform; community and official models carry their own licences and version pins."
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
    - {"statement": "You want to run many published ML models (LLM, image, audio) via one API without operating GPU infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need to deploy or fine-tune a model behind a predictable hosted endpoint quickly.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need raw weight-level serving control or strict data-residency inside your own VPC.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your workload is a single stable LLM endpoint where a dedicated inference provider may be cheaper.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Breadth of hosted models and zero GPU operations trade against per-second pricing and vendor-controlled runtimes.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:openrouter", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Replicate runs arbitrary ML models and deployments; OpenRouter mainly routes hosted LLM APIs.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "General model-running platform alternative to Together's LLM-focused hosted inference.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:baseten", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Baseten deploys dedicated model inference endpoints; Replicate instead runs arbitrary published models through a shared hosted catalogue.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Model inputs and any fine-tuning data are processed by Replicate; keep tokens scoped and check each model's licence before commercial use."
evidence:
  - {"id": "ev-001", "claim": "Replicate documentation describes running and deploying models via its API, including version pinning and predictions.", "source_url": "https://replicate.com/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Replicate pricing page describes pay-per-use pricing based on model runs and hardware.", "source_url": "https://replicate.com/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Replicate pricing page describes pay-per-use pricing based on model runs and hardware."
    source_url: "https://replicate.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model versions, hardware types, and prices change frequently and were not pinned here."
  - "Each hosted model's licence applies separately from Replicate's platform terms."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Replicate

## Overview
Replicate is a cloud platform for running machine-learning models through a unified API. You call published models (LLMs, image, audio, and more) by name and version, or deploy and fine-tune your own, paying for compute per run or per second rather than operating GPUs.

## When to use
- Trying or productionising many different ML models behind one hosted API.
- Deploying a custom model endpoint without building serving infrastructure.

## When to avoid
- Workloads needing private VPC inference, custom kernels, or full weight-level control.
- Single-model high-volume LLM serving where a specialist provider may cost less.

## Installation and setup
Use the official Python client or plain HTTPS calls with a REPLICATE_API_TOKEN.
```bash
pip install replicate
```

## Configuration and usage
Run a pinned public model version with the Python client (replace the model with one you have rights to use):
```python
import replicate  # reads REPLICATE_API_TOKEN from the environment

output = replicate.run(
    "meta/meta-llama-3.1-70b-instruct",  # placeholder: pin a current model slug/version
    input={"prompt": "Explain database indexes in two sentences.", "temperature": 0.2},
)
print("".join(output))
```

## Limitations and trade-offs
- Per-second GPU pricing can surprise for long-running or polling-heavy jobs; set sensible timeouts and budgets.
- Community models vary in quality, maintenance, and licence; pin versions and review each model's terms.

## Security and trust
- Set REPLICATE_API_TOKEN only server-side and scope it to the deployments and models a service needs.
- Check every model's licence and data-handling terms before sending customer data or shipping outputs commercially.

## Version notes
- Platform is unversioned; individual models are version-pinned by slug. Confirm current model versions and prices on the official pricing page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Replicate docs | https://replicate.com/docs | 2026-12-11 |
| `ev-002` | Replicate pricing | https://replicate.com/pricing | 2026-12-11 |

**Unknowns:** Model versions, hardware types, and prices change frequently and were not pinned here. Each hosted model's licence applies separately from Replicate's platform terms. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
