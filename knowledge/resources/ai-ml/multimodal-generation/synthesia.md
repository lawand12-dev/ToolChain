---
schema_version: "2.0.0"
id: "tech:synthesia"
record_revision: 2
kind: "cloud_service"
name: "Synthesia"
aliases: ["Synthesia"]
summary: "Hosted Synthesia API for AI avatar presenter videos from scripts with workspace templates and usage-based pricing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Synthesia"
  type: "company"
  url: "https://www.synthesia.io"
links:
  official_site: "https://www.synthesia.io"
  documentation: "https://docs.synthesia.io"
  repository: null
  changelog: null
  pricing: "https://www.synthesia.io/pricing"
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
    - name: Basic
      price_usd_month: 0
      summary: Free; 500 credits per month and 10 minutes of Studio video creation or dubbing.
    - name: Starter
      price_usd_month: 19
      summary: $19 per month billed monthly, or $168 billed yearly ($14/month); 1,250 credits per month on monthly billing.
    - name: Pro
      price_usd_month: 89
      summary: $89 per month billed monthly, or $708 billed yearly ($59/month); starts at 6,000 credits per month or 72,000 per year, with higher credit tiers available.
    - name: Team
      price_usd_month: 99
      summary: '$99 per month billed monthly, or $948 billed yearly ($79/month); includes 6,000 credits per month or 72,000 per year and 1 paid member plus 2 additional members at no extra charge in the offer shown. Additional members are $20/month, up to '
    - name: Enterprise
      price_usd_month: null
      summary: Custom tailored pricing with custom credit volumes and member count; contact sales.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed avatar video platform generating presenter videos from scripts, templates, avatars, and voices via web app and API."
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
    - {"statement": "You need studio-style avatar presenter videos from scripts without cameras, presenters, or editing pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want templated avatar video generation and localisation behind a REST API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need open-ended text-to-video scenes; Runway/Luma target general generative video instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Scripts, brand assets, or likeness data cannot be processed by a third-party service under your policy.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Template-driven avatar production with localisation trades against per-minute pricing, avatar terms, and third-party media processing.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:elevenlabs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Synthesia avatar narration can complement hosted voice generation such as ElevenLabs for scripted audio.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:stable-diffusion", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Scripted avatar presenter video versus self-hosted still-image diffusion outputs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:heygen"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "HeyGen and Synthesia both create AI presenter videos from text with avatar and voice generation."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Verify avatar consent and Synthesia output-use/retention terms per plan; keep API keys server-side and scope them per environment."
evidence:
  - {"id": "ev-001", "claim": "Synthesia documentation describes its video generation API for creating avatar videos programmatically.", "source_url": "https://docs.synthesia.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Synthesia official site presents its AI avatar video platform for creating presenter videos from text.", "source_url": "https://www.synthesia.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Synthesia pricing page describes plans for the AI avatar video generation platform."
    source_url: "https://www.synthesia.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Avatar/voice catalogue, minute pricing, and API fields change across plans; pin avatar, voice, and template IDs from current docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Synthesia

## Overview
Synthesia is a hosted AI avatar video platform that generates presenter videos from text scripts, templates, stock or custom avatars, and voices. The REST API submits a video job with avatar and script settings, returns an asynchronous job handle to poll, and bills usage largely by finished minutes under workspace plans.

## When to use
- You need studio-style avatar presenter videos from scripts without cameras, presenters, or editing pipelines.
- You want templated avatar video generation and localisation behind a REST API.

## When to avoid
- You need open-ended text-to-video scenes; Runway/Luma target general generative video instead.
- Scripts, brand assets, or likeness data cannot be processed by a third-party service under your policy.

## Installation and setup
No local service; use an API key from your Synthesia workspace, kept server-side:
```bash
export SYNTHESIA_API_KEY=...  # set server-side only; pin avatar/voice IDs from current docs
```

## Configuration and usage
Submit an avatar video job (replace IDs with pinned values from your workspace):
```python
import os, requests

resp = requests.post(
    "https://api.synthesia.io/v2/videos",
    headers={"Authorization": f"Bearer {os.environ['SYNTHESIA_API_KEY']}", "Content-Type": "application/json"},
    json={"test": True, "title": "Product tour", "avatarSettings": {"horizontalAlignment": "center"}, "scenes": [{"identifier": "main", "scriptText": "Welcome to the product tour.", "avatar": "YOUR_AVATAR_ID", "voice": "YOUR_VOICE_ID"}]},
    timeout=60,
)
print(resp.status_code, resp.json().get("id"))
```

## Limitations and trade-offs
- Pricing scales with minutes and plan features, so libraries of videos need quota budgeting.
- Avatar appearance, voices, and templates are catalogue-bound; custom avatars require consent and onboarding steps.

## Security and trust
- Use only avatars and voices you have rights/consent to publish, and review Synthesia likeness terms.
- Keep SYNTHESIA_API_KEY server-side; scripts sent for narration are processed by Synthesia.

## Version notes
- Hosted service is unversioned; pin avatar ID, voice ID, template, and minute pricing from official docs/pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Synthesia documentation | https://docs.synthesia.io | 2026-12-11 |
| `ev-002` | Synthesia official site | https://www.synthesia.io | 2026-12-11 |

**Unknowns:** Avatar/voice catalogue, minute pricing, and API fields change across plans; pin avatar, voice, and template IDs from current docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
