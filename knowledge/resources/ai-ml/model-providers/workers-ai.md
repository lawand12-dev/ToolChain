---
schema_version: "2.0.0"
id: "tech:workers-ai"
record_revision: 2
kind: "cloud_service"
name: "Cloudflare Workers AI"
aliases: ["Workers AI"]
summary: "Cloudflare edge-hosted inference API for open-weight LLMs, embeddings, vision, and speech models billed per inference step on the Cloudflare network."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "serverless", "edge-compatible", "python", "typescript"]
maintainer:
  name: "Cloudflare"
  type: "company"
  url: "https://www.cloudflare.com"
links:
  official_site: "https://developers.cloudflare.com/workers-ai/"
  documentation: "https://developers.cloudflare.com/workers-ai/models/"
  repository: null
  changelog: null
  pricing: "https://developers.cloudflare.com/workers-ai/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based pricing by model inference steps (per-token/per-unit rates vary by model); exact rates were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Network & CDN plan; $0/month. For personal or hobby projects that aren't business-critical.
    - name: Pro
      price_usd_month: 20
      summary: Network & CDN plan; $20/month billed annually or $25/month billed monthly.
    - name: Business
      price_usd_month: 200
      summary: Network & CDN plan; $200/month billed annually or $250/month billed monthly.
    - name: Contract
      price_usd_month: null
      summary: Network & CDN plan; custom pricing, billed annually. For mission-critical applications that are core to your business.
    - name: Pay-as-you-go
      price_usd_month: 7
      summary: SASE / Zero Trust plan; $7 per user/month, with no user limit.
platforms: ["cloud", "edge"]
languages: ["TypeScript", "Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on Cloudflare's edge network; model catalogue and per-model limits change as Cloudflare adds models."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You already deploy on Cloudflare Workers and want co-located inference without a separate model vendor.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need serverless GPU-backed inference for chat, embeddings, vision, or audio at the edge.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need frontier proprietary models or exact weight-level control over a specific checkpoint.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your workload needs long-running or batch inference shapes the Workers AI catalogue does not support.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Edge co-location and serverless scaling trade against a curated model catalogue and per-model request limits.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:cloudflare-workers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Workers AI models are bound into Worker scripts deployed on Cloudflare Workers.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:replicate", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cloudflare-native serverless inference instead of Replicate's hosted model marketplace.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:huggingface"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hugging Face Hub hosts models and inference endpoints while Workers AI runs models on Cloudflare's edge network."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_token"]
  trust_notes: "Send the Cloudflare API token only from server-side code or Worker secrets, and scope tokens to the Workers AI resources actually used."
evidence:
  - {"id": "ev-001", "claim": "Cloudflare Workers AI documentation describes running AI models on Cloudflare's network via Workers bindings and REST APIs.", "source_url": "https://developers.cloudflare.com/workers-ai/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Cloudflare's Workers AI pricing documentation describes usage-based billing by model inference units.", "source_url": "https://developers.cloudflare.com/workers-ai/pricing/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Cloudflare Workers AI documentation lists models available through Workers bindings and the REST API."
    source_url: "https://developers.cloudflare.com/workers-ai/models/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:workers-ai: pricing.tiers (source: https://www.cloudflare.com/plans/).'
    source_url: https://www.cloudflare.com/plans/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "The model catalogue, per-model limits, and neuron pricing change over time; verify current models and rates at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "edge"
  self_hostable: false
  api_styles: ["REST", "Workers binding API"]
  auth_methods: ["api_token"]
---

# Cloudflare Workers AI

## Overview
Cloudflare Workers AI runs open-weight models (LLM chat, embeddings, image, and audio) on Cloudflare's edge network. Workers applications call it through an AI binding, and external callers use the REST API with an account API token; billing is by model inference units.

## When to use
- You already deploy on Cloudflare Workers and want co-located inference without a separate model vendor.
- You need serverless GPU-backed inference for chat, embeddings, vision, or audio at the edge.

## When to avoid
- You need frontier proprietary models or exact weight-level control over a specific checkpoint.
- Your workload needs long-running or batch inference shapes the Workers AI catalogue does not support.

## Installation and setup
No local service; create an API token and call the REST API, or bind AI inside a Worker (see Cloudflare docs).
```bash
pip install requests
```

## Configuration and usage
Call a Workers AI text-generation model over REST:
```python
import os
import requests

resp = requests.post(
    f"https://api.cloudflare.com/client/v4/accounts/{os.environ['CLOUDFLARE_ACCOUNT_ID']}/ai/run/@cf/meta/llama-3.1-8b-instruct",
    headers={"Authorization": f"Bearer {os.environ['CLOUDFLARE_API_TOKEN']}"},
    json={"prompt": "Explain backoff retries in one sentence."},
    timeout=60,
)
resp.raise_for_status()
print(resp.json()["result"]["response"])
```

## Limitations and trade-offs
- Only Cloudflare's curated catalogue is available; arbitrary checkpoints cannot be uploaded.
- Per-model input/context limits and rate limits apply and vary by model.

## Security and trust
- Keep CLOUDFLARE_API_TOKEN in server-side secrets and scope it to the specific account.
- Prompts leave your Worker to Cloudflare inference; avoid sending secrets in prompts.

## Version notes
- Hosted service is unversioned; confirm the current model slug and limits in the Workers AI model catalogue at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cloudflare Workers AI documentation | https://developers.cloudflare.com/workers-ai/ | 2026-12-11 |
| `ev-002` | Cloudflare's Workers AI pricing documentation | https://developers.cloudflare.com/workers-ai/pricing/ | 2026-12-11 |

**Unknowns:** The model catalogue, per-model limits, and neuron pricing change over time; verify current models and rates at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
