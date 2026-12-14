---
schema_version: "2.0.0"
id: "tech:sora"
record_revision: 1
kind: "cloud_service"
name: "OpenAI Sora"
aliases: ["Sora"]
summary: "Hosted OpenAI Sora platform and API for text-to-video generation with explicit model, size, and duration parameters and usage-based billing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "OpenAI"
  type: "company"
  url: "https://openai.com"
links:
  official_site: "https://openai.com/sora"
  documentation: "https://developers.openai.com/learn/videogen"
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
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed text-to-video generation service (Sora 2 models) exposed through the OpenAI API for product pipelines."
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
    - {"statement": "You need hosted text-to-video generation through an official API without operating GPU video infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want explicit API control of model, resolution, and clip length for generated videos in a product pipeline.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight video model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need still-image generation; a dedicated image model fits better than a video model.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Hosted frontier video generation trades against usage pricing, model churn, and sending prompts/media to a third-party processor.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:runway", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted text-to-video API versus Runway's hosted generative video API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pika", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted text-to-video API versus Pika's aggregated multi-media API platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review OpenAI data-retention and output-use terms for your plan; keep API keys server-side and verify media rights for uploads."
evidence:
  - {"id": "ev-001", "claim": "OpenAI's developer site presents video generation with Sora, including a Sora starter app showcasing API integrations.", "source_url": "https://developers.openai.com/learn/videogen", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "OpenAI's Sora 2 prompting guide documents API parameters model, size, and seconds for sora-2 and sora-2-pro generations.", "source_url": "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:sora: license.spdx (source: https://openai.com/sora).'
    source_url: https://openai.com/sora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model names, resolutions, durations, rate limits, and pricing change across releases; pin model and parameters from current OpenAI docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# OpenAI Sora

## Overview
OpenAI Sora is a hosted text-to-video generation service exposed through the OpenAI API. Generation requests set model (`sora-2` or `sora-2-pro`), video size, and duration (`seconds`) explicitly as API parameters, while the prompt controls subject, motion, lighting, and style. Jobs run on OpenAI infrastructure, so product teams integrate video generation without operating GPU stacks.

## When to use
- You need hosted text-to-video generation through an official API without operating GPU video infrastructure.
- You want explicit API control of model, resolution, and clip length for generated videos in a product pipeline.

## When to avoid
- Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight video model instead.
- You only need still-image generation; a dedicated image model fits better than a video model.

## Installation and setup
No local service; obtain an OpenAI API key and call the API from the server side:
```bash
export OPENAI_API_KEY=...  # set server-side only; pin model/parameters from current OpenAI docs
```

## Configuration and usage
Submit a video generation job with explicit parameters (pin endpoint and fields from current docs before calling):
```python
import os, requests

headers = {"Authorization": f"Bearer {os.environ['OPENAI_API_KEY']}", "Content-Type": "application/json"}
payload = {
    "model": "sora-2",
    "prompt": "A lighthouse beam sweeping over dawn waves, slow cinematic pan",
    "size": "1280x720",
    "seconds": "4",
}
print("POST the pinned videos endpoint from current OpenAI docs with payload:", payload["model"])
```

## Limitations and trade-offs
- Usage pricing and available resolutions/durations vary by model; budget per generation and pin parameters for reproducibility.
- Prompt prose cannot override container parameters such as duration or resolution; set them explicitly per request.

## Security and trust
- Treat prompts and any input media as third-party-processed data; obtain rights for source media before uploading them.
- Keep OPENAI_API_KEY server-side, scoped per environment, and never embed it in browser clients.

## Version notes
- Hosted models are unversioned as a product; pin model name, size, duration, and pricing from official docs at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenAI developer site presents video generation with Sora and a Sora starter app. | https://developers.openai.com/learn/videogen | 2026-12-11 |
| `ev-002` | Sora 2 prompting guide documents API model, size, and seconds parameters. | https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide | 2026-12-11 |

**Unknowns:** Model names, resolutions, durations, rate limits, and pricing change across releases; pin model and parameters from current OpenAI docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
