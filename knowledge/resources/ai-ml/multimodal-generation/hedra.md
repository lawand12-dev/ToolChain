---
schema_version: "2.0.0"
id: "tech:hedra"
record_revision: 2
kind: "cloud_service"
name: "Hedra"
aliases: ["Hedra AI"]
summary: "Hosted Hedra API for avatar character video generation from images and audio or text with credit-based pricing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Hedra"
  type: "company"
  url: "https://www.hedra.com"
links:
  official_site: "https://www.hedra.com"
  documentation: "https://docs.hedra.com"
  repository: null
  changelog: null
  pricing: "https://www.hedra.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Credit-based hosted pricing by generation and output length; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Model Factory
      price_usd_month: null
      summary: Custom pricing per engagement; build or improve a model with forward deployed researchers.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed character/avatar video platform animating still images with speech or generated voice via web app and API."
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
    - {"statement": "You need a still character image animated into a talking video from audio or text-driven speech.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want avatar/character video generation behind a REST API with credit billing.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need general open-ended text-to-video scenes rather than a single performing character; general video models fit better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Scripts, likeness, or audio cannot be sent to a third-party processor under your policy.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Expressive character animation with zero production ops trades against credit costs, likeness terms, and third-party media processing.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:heygen", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Image-animated character video versus HeyGen scripted stock/custom presenter avatars.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:runway", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Single-character talking performance versus Runway general text/image-to-video generation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:sora", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenAI Sora generates video from text prompts, unlike Hedra's image-and-audio character performance API.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Verify character/voice consent and Hedra output-use terms per plan; keep API keys server-side and scope them per environment."
evidence:
  - {"id": "ev-001", "claim": "Hedra documentation describes its character video generation API for creating videos from image and audio inputs.", "source_url": "https://docs.hedra.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hedra's official site presents its hosted AI character video platform and API offering.", "source_url": "https://www.hedra.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Hedra pricing page lists plans for its proprietary hosted AI character video generation platform."
    source_url: "https://www.hedra.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model names, character/audio input fields, and credit rates change across plans; pin model and request schema from current Hedra docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Hedra

## Overview
Hedra is a hosted AI character video platform that animates a still image into a performing, talking character driven by supplied audio or text-to-speech. Developer access is via REST API: submit character image and audio/text inputs, poll the asynchronous job, then download the finished video, billed in credits largely by output length.

## When to use
- You need a still character image animated into a talking video from audio or text-driven speech.
- You want avatar/character video generation behind a REST API with credit billing.

## When to avoid
- You need general open-ended text-to-video scenes rather than a single performing character; general video models fit better.
- Scripts, likeness, or audio cannot be sent to a third-party processor under your policy.

## Installation and setup
No local service; call the REST API with an API key kept server-side:
```bash
export HEDRA_API_KEY=...  # set server-side only; pin model/character IDs from current docs
```

## Configuration and usage
Submit a character video job (pin the exact endpoint and fields from current Hedra docs before calling):
```python
import os, requests

base = os.environ["HEDRA_API_URL"]  # exact generation endpoint from current Hedra docs
resp = requests.post(
    base,
    headers={"X-API-Key": os.environ["HEDRA_API_KEY"], "Content-Type": "application/json"},
    json={"image_url": "https://example.com/character.png", "audio_url": "https://example.com/voice.wav"},
    timeout=120,
)
print(resp.status_code, resp.text[:500])
```

## Limitations and trade-offs
- Credits scale with finished length and model features, so long-form libraries need per-video budgets.
- Expression, lip-sync, and motion vary by model version and source image; prototype with real assets first.

## Security and trust
- Only animate characters from people with documented consent; likeness, voice, and output rights are your responsibility.
- Keep HEDRA_API_KEY server-side and treat uploaded images/audio as third-party-processed data.

## Version notes
- Hosted service is unversioned; pin model name, request schema, and credit rates from official docs/pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hedra documentation | https://docs.hedra.com | 2026-12-11 |
| `ev-002` | Hedra official site | https://www.hedra.com | 2026-12-11 |

**Unknowns:** Model names, character/audio input fields, and credit rates change across plans; pin model and request schema from current Hedra docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
