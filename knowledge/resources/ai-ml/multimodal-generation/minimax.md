---
schema_version: "2.0.0"
id: "tech:minimax"
record_revision: 2
kind: "cloud_service"
name: "MiniMax (Hailuo)"
aliases: ["MiniMax", "Hailuo AI"]
summary: "Hosted MiniMax multimodal platform and API for video generation (Hailuo), music, speech, and image models with usage-based developer access."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "MiniMax"
  type: "company"
  url: "https://www.minimax.io"
links:
  official_site: "https://www.minimax.io"
  documentation: "https://platform.minimax.io/"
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
  summary: "Usage-based hosted API/platform pricing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: 5
      summary: Monthly subscription; 100,000 audio points/month, 10 voice slots, 10 RPM.
    - name: Standard
      price_usd_month: 30
      summary: Monthly subscription; 300,000 audio points/month, 100 voice slots, 50 RPM.
    - name: Pro
      price_usd_month: 99
      summary: Monthly subscription; 1,100,000 audio points/month, 250 voice slots, 200 RPM.
    - name: Scale
      price_usd_month: 249
      summary: Monthly subscription; 3,300,000 audio points/month, 500 voice slots, 500 RPM.
    - name: Business
      price_usd_month: 999
      summary: Monthly subscription; 20,000,000 audio points/month, 800 voice slots, 800 RPM.
    - name: Customer Pricing
      price_usd_month: null
      summary: Custom pricing; audio points as needed, unlimited RPM/TPM, priority access to model updates, and more voices and cloning options.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed multimodal model family (language, video, image, speech, music) exposed to developers through its API platform."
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
    - {"statement": "You need hosted video generation (Hailuo) or music/speech/image generation without operating GPU model infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a single vendor API platform covering several multimodal generation models for a product pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your prompts or media cannot leave your boundary; use a self-hosted open-weight image/video/audio model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need text-to-speech; a dedicated local TTS model fits that narrower job better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Broad hosted multimodal generation trades against usage pricing, model churn, and third-party processing of media.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:runway", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "MiniMax hosted video/multimodal generation APIs versus Runway's hosted generative video API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "MiniMax provides hosted multimodal model APIs as an alternative to OpenAI's hosted model APIs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:elevenlabs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both offer hosted speech and audio AI APIs; MiniMax also covers video, music, and image generation.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review MiniMax data-retention and output-use terms for your plan; keep API keys server-side and verify media rights for uploads."
evidence:
  - {"id": "ev-001", "claim": "MiniMax's official site presents its multimodal model family and API platform for enterprises and developers worldwide.", "source_url": "https://www.minimax.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MiniMax's developer platform provides API access/console for its hosted models to developers.", "source_url": "https://platform.minimax.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official MiniMax site presents MiniMax's hosted multimodal models and developer platform."
    source_url: "https://www.minimax.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:minimax: pricing.tiers (source: https://platform.minimax.io/docs/pricing/overview).'
    source_url: https://platform.minimax.io/docs/pricing/overview
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model names (including Hailuo video), endpoints, regions, and credit rates change frequently; pin them from current MiniMax platform docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# MiniMax (Hailuo)

## Overview
MiniMax is a hosted AI platform whose model family spans language, video (Hailuo), image, speech, and music generation, exposed to developers through its API platform. Teams call the hosted models over HTTP APIs with an API key instead of operating GPU inference for each modality.

## When to use
- You need hosted video generation (Hailuo) or music/speech/image generation without operating GPU model infrastructure.
- You want a single vendor API platform covering several multimodal generation models for a product pipeline.

## When to avoid
- Your prompts or media cannot leave your boundary; use a self-hosted open-weight image/video/audio model instead.
- You only need text-to-speech; a dedicated local TTS model fits that narrower job better.

## Installation and setup
No local service; obtain a MiniMax API key for the platform region you use and call the API server-side:
```bash
export MINIMAX_API_KEY=...  # set server-side only; pin endpoints/models from current platform docs
```

## Configuration and usage
Call a pinned generation endpoint with your API key (model/endpoint names per current docs):
```python
import os, requests

headers = {"Authorization": f"Bearer {os.environ['MINIMAX_API_KEY']}", "Content-Type": "application/json"}
print("POST the pinned MiniMax media endpoint with headers:", bool(headers["Authorization"]))
```

## Limitations and trade-offs
- Pricing is usage-based and varies by model/modality; long or repeated generations need budget controls and per-model pinning.
- Model names, regional availability, and output formats churn across generations, so reproducibility needs explicit version pinning.

## Security and trust
- Treat prompts and uploaded media as third-party-processed data; obtain rights for source media before uploading them.
- Keep MINIMAX_API_KEY server-side, scoped per environment, and never embed it in browser clients.

## Version notes
- Hosted models are unversioned as a product; pin model name, endpoint, and rates from official platform docs/pricing at adoption.
- New model generations may supersede named offerings such as Hailuo video — confirm the current generation for your use case.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MiniMax's official site presents its multimodal model family and API platform for enterprises and developers worldwide. | https://www.minimax.io | 2026-12-11 |
| `ev-002` | MiniMax's developer platform provides API access/console for its hosted models to developers. | https://platform.minimax.io/ | 2026-12-11 |

**Unknowns:** Model names (including Hailuo video), endpoints, regions, and credit rates change frequently; pin them from current MiniMax platform docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
