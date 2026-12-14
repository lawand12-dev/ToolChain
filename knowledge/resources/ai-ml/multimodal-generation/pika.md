---
schema_version: "2.0.0"
id: "tech:pika"
record_revision: 1
kind: "cloud_service"
name: "Pika"
aliases: ["Pika API"]
summary: "Hosted Pika platform and API for idea-to-video generation, using one API key across video, image, audio, music, and 3D model endpoints."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Pika"
  type: "company"
  url: "https://pika.art"
links:
  official_site: "https://pika.art"
  documentation: "https://dev.pika.art/"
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
  summary: "Usage-based hosted API pricing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; credit packs available; 0 monthly credits, 2 parallel video and 2 parallel image/audio generations.
    - name: Starter
      price_usd_month: 10
      summary: $10/month billed monthly or $8/month billed annually; 600 credits per month; 2 parallel video and 8 parallel image/audio generations.
    - name: Creator
      price_usd_month: 35
      summary: $35/month billed monthly or $28/month billed annually; 2,600 credits per month; 8 parallel video and 32 parallel image/audio generations.
    - name: Fancy
      price_usd_month: 95
      summary: From $95/month billed monthly or from $76/month billed annually; 8,550+ credits per month; unlimited parallel generations.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; credits per month are custom; includes unlimited parallel generations and dedicated support.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted idea-to-video platform whose developer API aggregates media models behind one API key and REST endpoints."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You need hosted text-to-video generation through an official API without operating GPU diffusion infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want one API key covering video plus image, audio, music, and 3D media endpoints in a product pipeline.", "evidence_ids": ["ev-001"]}
  avoid_when:
    - {"statement": "Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight image/video model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need still-image generation; a dedicated image model or diffusion pipeline fits better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Hosted multi-media API convenience trades against usage pricing, model churn, and sending media to a third-party processor.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:runway", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted idea-to-video API platform versus Runway's hosted generative video API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review Pika data-retention and output-use terms for your plan; keep API keys server-side and verify media rights for uploads."
evidence:
  - {"id": "ev-001", "claim": "Pika's developer site describes one Pika API key calling video, image, audio, music, and 3D models through REST media endpoints.", "source_url": "https://dev.pika.art/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Pika's official site/API docs page presents Pika as an idea-to-video platform with API documentation.", "source_url": "https://pika.art/docs/api", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pika: license.spdx (source: https://pika.art).'
    source_url: https://pika.art
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:pika: pricing.tiers (source: https://pika.art/pricing).'
    source_url: https://pika.art/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model endpoints, fields, rate limits, and pricing change frequently; pin the exact endpoint and model from current dev.pika.art docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Pika

## Overview
Pika is a hosted idea-to-video platform whose developer API uses one API key to call video, image, audio, music, and 3D models through concrete REST media endpoints. Generation jobs run on Pika's infrastructure, so product teams integrate media generation without operating GPU diffusion stacks.

## When to use
- You need hosted text-to-video generation through an official API without operating GPU diffusion infrastructure.
- You want one API key covering video plus image, audio, music, and 3D media endpoints in a product pipeline.

## When to avoid
- Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight image/video model instead.
- You only need still-image generation; a dedicated image model or diffusion pipeline fits better.

## Installation and setup
No local service; obtain a Pika API key and call the REST API from the server side:
```bash
export PIKA_API_KEY=...  # set server-side only; pin endpoints/models from current dev.pika.art docs
```

## Configuration and usage
Submit a generation request with your API key (pin endpoint, model, and fields from current docs):
```python
import os, requests

headers = {"Authorization": f"Bearer {os.environ['PIKA_API_KEY']}", "Content-Type": "application/json"}
print("POST the pinned media endpoint from dev.pika.art with headers:", bool(headers["Authorization"]))
```

## Limitations and trade-offs
- Hosted pricing, rate limits, and available models are platform-controlled; budget per generation and pin model names for reproducibility.
- Aggregated multi-media endpoints still expose per-model behaviour differences in style, duration, and output formats.

## Security and trust
- Treat prompts and input media as third-party-processed data; obtain rights for source media before uploading them.
- Keep PIKA_API_KEY server-side, scoped per environment, and never embed it in browser clients.

## Version notes
- Hosted models are unversioned as a product; pin endpoint, model name, and pricing from official docs at adoption.
- API outputs are licensed for commercial use under the Pika API agreement per the developer site — confirm terms for your plan.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pika's developer site describes one Pika API key calling video, image, audio, music, and 3D models through REST media endpoints. | https://dev.pika.art/ | 2026-12-11 |
| `ev-002` | Pika's official site/API docs page presents Pika as an idea-to-video platform with API documentation. | https://pika.art/docs/api | 2026-12-11 |

**Unknowns:** Model endpoints, fields, rate limits, and pricing change frequently; pin the exact endpoint and model from current dev.pika.art docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
