---
schema_version: "2.0.0"
id: "tech:heygen"
record_revision: 2
kind: "cloud_service"
name: "HeyGen"
aliases: ["HeyGen"]
summary: "Hosted HeyGen API for avatar talking-head and text-to-video generation with credit-based per-minute pricing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "HeyGen"
  type: "company"
  url: "https://www.heygen.com"
links:
  official_site: "https://www.heygen.com"
  documentation: "https://docs.heygen.com"
  repository: null
  changelog: null
  pricing: "https://www.heygen.com/pricing"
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
      summary: $0/mo; includes 3 videos a month, watermarked, up to 1 minute each.
    - name: Creator
      price_usd_month: 29
      summary: $29/mo monthly (or $24/mo billed yearly); 600 credits, videos up to 30 minutes, and 1080p export.
    - name: Pro
      price_usd_month: 49
      summary: Starts at $49/mo; 1,000 credits and videos up to 30 minutes. Pro tiers vary by monthly credit allocation, up to 100,000 credits/mo at $4,300/mo.
    - name: Business
      price_usd_month: 149
      summary: $149/mo; includes 1,500 credits, videos up to 60 minutes, and team features; additional team members cost $20/seat/month.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. Credit volume is set to usage, with no maximum video length.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed avatar video platform turning scripts and avatar/voice choices into presenter videos via web app and API."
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
    - {"statement": "You need talking-avatar presenter videos from scripts without filming or 3D/animation pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want avatar video generation behind a REST API with stock or custom avatars and voices.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need general text-to-video scenes rather than presenter avatars; Runway/Luma target open-ended generation.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Scripts or likeness data cannot be sent to a third-party processor under your policy.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Polished avatar videos with zero production ops trade against per-minute credits, avatar likeness terms, and third-party media processing.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:elevenlabs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "HeyGen avatar videos commonly pair an avatar with generated voice narration; ElevenLabs is a hosted voice alternative/complement.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:stable-diffusion", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Scripted avatar presenter video versus self-hosted still-image diffusion outputs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:runway", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both generate media with AI; HeyGen focuses on avatar presenter videos while Runway focuses on text-to-video generation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Verify avatar/voice consent and HeyGen output-use terms per plan; keep API keys server-side and scope them per environment."
evidence:
  - {"id": "ev-001", "claim": "HeyGen documentation describes its avatar video generation API for creating videos from inputs and scripts.", "source_url": "https://docs.heygen.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "HeyGen official site presents its AI avatar video platform and API offering.", "source_url": "https://www.heygen.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official HeyGen pricing page presents paid avatar video plans; HeyGen is offered as a hosted service under commercial terms."
    source_url: "https://www.heygen.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Avatar/voice catalogue, credit-per-minute rates, and API fields change across plans; pin avatar, voice, and model IDs from current docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# HeyGen

## Overview
HeyGen is a hosted AI avatar video platform that turns text scripts into talking-head presenter videos using stock or custom avatars and voices. Developer access is via REST API: submit script, avatar, and voice identifiers, poll the asynchronous job, then download the finished video, billed in credits largely by output length.

## When to use
- You need talking-avatar presenter videos from scripts without filming or 3D/animation pipelines.
- You want avatar video generation behind a REST API with stock or custom avatars and voices.

## When to avoid
- You need general text-to-video scenes rather than presenter avatars; Runway/Luma target open-ended generation.
- Scripts or likeness data cannot be sent to a third-party processor under your policy.

## Installation and setup
No local service; call the REST API with an API key kept server-side:
```bash
export HEYGEN_API_KEY=...  # set server-side only; pin avatar/voice IDs from current docs
```

## Configuration and usage
Submit an avatar video job (replace IDs with pinned values from your HeyGen workspace):
```python
import os, requests

resp = requests.post(
    "https://api.heygen.com/v2/video/generate",
    headers={"X-Api-Key": os.environ["HEYGEN_API_KEY"], "Content-Type": "application/json"},
    json={"video_inputs": [{"character": {"type": "avatar", "avatar_id": "YOUR_AVATAR_ID"}, "voice": {"type": "text", "input_text": "Welcome to the product tour.", "voice_id": "YOUR_VOICE_ID"}}], "dimension": {"width": 1920, "height": 1080}},
    timeout=60,
)
print(resp.status_code, resp.json().get("data", {}).get("video_id"))
```

## Limitations and trade-offs
- Credits scale with finished minutes and avatar features, so long-form libraries need per-video budgets.
- Avatar realism and lip-sync vary by avatar/model version; prototype with your real scripts and voices first.

## Security and trust
- Only create avatars from people with documented consent; likeness and voice rights are your responsibility.
- Keep HEYGEN_API_KEY server-side and treat scripts uploaded for narration as third-party-processed data.

## Version notes
- Hosted service is unversioned; pin avatar ID, voice ID, model, and credit rates from official docs/pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | HeyGen documentation | https://docs.heygen.com | 2026-12-11 |
| `ev-002` | HeyGen official site | https://www.heygen.com | 2026-12-11 |

**Unknowns:** Avatar/voice catalogue, credit-per-minute rates, and API fields change across plans; pin avatar, voice, and model IDs from current docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
