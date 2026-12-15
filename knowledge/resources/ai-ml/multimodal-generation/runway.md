---
schema_version: "2.0.0"
id: "tech:runway"
record_revision: 2
kind: "cloud_service"
name: "Runway"
aliases: ["RunwayML"]
summary: "Hosted Runway platform and API for text-to-video and image-to-video generation and editing with credit-based pricing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Runway"
  type: "company"
  url: "https://runwayml.com"
links:
  official_site: "https://runwayml.com"
  documentation: "https://docs.runwayml.com"
  repository: null
  changelog: null
  pricing: "https://runwayml.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage- or credit-based hosted pricing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; includes 125 one-time credits and 5GB asset storage.
    - name: Standard
      price_usd_month: 15
      summary: $15/month, or $12/month billed annually ($144/year); 625 credits/month, up to 3 projects, and 20GB storage.
    - name: Pro
      price_usd_month: 35
      summary: $35/month, or $28/month billed annually ($336/year); 2,250 credits/month, up to 5 projects, and 100GB storage.
    - name: Max
      price_usd_month: 95
      summary: $95/month, or $76/month billed annually ($912/year); 9,500 credits/month, with unused credits rolling over for 1 month, up to 10 projects, and 500GB storage.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed generative video platform (Gen models) for text/image-to-video and editing workflows via web app and API."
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
    - {"statement": "You need hosted text-to-video or image-to-video generation without operating GPU diffusion infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a creative video generation/editing API integrated into a product pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight image/video model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need still-image generation; a dedicated image model or diffusion pipeline fits better.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Frontier hosted video generation and editing trade against credit costs, model-version churn, and sending media to a third-party processor.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:stable-diffusion", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted video generation service versus self-hosted Stable Diffusion image pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:flux", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted video-first generation versus FLUX still-image model workflows.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pika", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Pika is another hosted AI video-generation service; Runway instead focuses on its Gen model family and creative production tools.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review Runway data-retention and output-use terms for your plan; keep API keys server-side and verify media rights for uploads."
evidence:
  - {"id": "ev-001", "claim": "Runway documentation describes its generative video APIs for creating and managing video generations.", "source_url": "https://docs.runwayml.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Runway pricing page describes credit-based plans for its generative media platform.", "source_url": "https://runwayml.com/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Runway pricing page lists plans and credits for its AI video generation platform."
    source_url: "https://runwayml.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:runway: pricing.tiers (source: https://runway.com/pricing).'
    source_url: https://runway.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model versions, credit rates, and API fields change frequently; pin the exact model and version header/path from current Runway docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Runway

## Overview
Runway is a hosted generative-media platform whose API creates and edits video from text and image inputs using its Gen model family. Jobs are submitted over REST with an API key, progress is polled or webhook-notified, and usage is billed in credits under subscription plans, with no GPU infrastructure to operate.

## When to use
- You need hosted text-to-video or image-to-video generation without operating GPU diffusion infrastructure.
- You want a creative video generation/editing API integrated into a product pipeline.

## When to avoid
- Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight image/video model instead.
- You only need still-image generation; a dedicated image model or diffusion pipeline fits better.

## Installation and setup
No local service; call the REST API with an API key from the server side:
```bash
export RUNWAY_API_KEY=...  # set server-side only; pin the API version header from current docs
```

## Configuration and usage
Submit an asynchronous text-to-video job and poll its status (pin model name and API version from current docs):
```python
import os, requests

headers = {"Authorization": f"Bearer {os.environ['RUNWAY_API_KEY']}", "Content-Type": "application/json", "X-Runway-Version": "2024-11-06"}
job = requests.post("https://api.dev.runwayml.com/v1/text_to_video", headers=headers, json={"model": "gen4_turbo", "promptText": "A lighthouse beam sweeping over dawn waves"}, timeout=60).json()
print(job.get("id"))
```

## Limitations and trade-offs
- Credit pricing varies by model, duration, and resolution; long or repeated generations need budget controls.
- Output style, motion, and character consistency vary by model version, so pin versions for reproducible product behaviour.

## Security and trust
- Treat prompts and input media as third-party-processed data; obtain rights for source images before uploading them.
- Keep RUNWAY_API_KEY server-side, scoped per environment, and never embed it in browser clients.

## Version notes
- Hosted models are unversioned as a product; pin model name, API version, and credit rates from official docs/pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Runway documentation | https://docs.runwayml.com | 2026-12-11 |
| `ev-002` | Runway pricing | https://runwayml.com/pricing | 2026-12-11 |

**Unknowns:** Model versions, credit rates, and API fields change frequently; pin the exact model and version header/path from current Runway docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
