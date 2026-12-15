---
schema_version: "2.0.0"
id: "tech:stable-audio"
record_revision: 2
kind: "cloud_service"
name: "Stable Audio (Stability AI)"
aliases: ["Stable Audio"]
summary: "Hosted Stable Audio API from Stability AI for text-to-audio music, loops, and sample generation with credit-based pricing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Stability AI"
  type: "company"
  url: "https://stability.ai"
links:
  official_site: "https://stableaudio.com"
  documentation: "https://docs.stability.ai"
  repository: null
  changelog: null
  pricing: "https://stableaudio.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Credit-based hosted pricing by plan and generation; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 50 credits a month; about 12 full-mix or 8 multi-track generations a month; commercial license; unlimited downloads.
    - name: Solo
      price_usd_month: 12
      summary: $12/mo; 660 credits/mo; about 165 full-mix or 110 multi-track generations a month, any length up to 6 minutes; commercial license; unlimited downloads.
    - name: Session
      price_usd_month: 30
      summary: $30/mo; 1,800 credits/mo; about 450 full-mix or 300 multi-track generations a month, any length up to 6 minutes; commercial license; unlimited downloads.
    - name: Producer
      price_usd_month: 90
      summary: $90/mo; 6,000 credits/mo; about 1,500 full-mix or 1,000 multi-track generations a month, any length up to 6 minutes; commercial license; unlimited downloads.
    - name: Studio
      price_usd_month: 199
      summary: $199/mo; 14,000 credits/mo; about 3,500 full-mix or 2,333 multi-track generations a month, any length up to 6 minutes; commercial license; unlimited downloads.
    - name: Enterprise license
      price_usd_month: null
      summary: Custom licensing; deploy audio models on your own infrastructure for commercial use; contact the team about licensing.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed Stable Audio text-to-audio service for songs, loops, and samples via web workspace and Stability AI API."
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
    - {"statement": "You need hosted text-to-audio music, loop, or sample generation without operating audio diffusion infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want prompt-based audio generation behind the Stability AI REST API with credit billing.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your prompts or source audio cannot leave your boundary; use a self-hosted generative audio model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need spoken text-to-speech; a dedicated TTS service fits better than music generation.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Hosted music generation with licensed-training/outdoor terms trades against credit costs and sending prompts/audio to a third party.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:audiocraft", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted text-to-audio music service versus self-hosted AudioCraft generative audio pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:bark", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Music/loop/sample generation versus Bark's local generative spoken-audio model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:suno"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Suno and Stable Audio both generate music from text prompts; Suno focuses on full songs while Stable Audio covers mixes, loops, and samples."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review Stable Audio output-use and commercial licence terms per plan; keep API keys server-side and verify rights for uploaded reference audio."
evidence:
  - {"id": "ev-001", "claim": "Stability AI documentation describes a Stable Audio text-to-audio API endpoint for generating audio from prompts.", "source_url": "https://docs.stability.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Stable Audio site presents hosted music generation in full mixes, loops, and samples with credit plans.", "source_url": "https://stableaudio.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Stable Audio pricing page describes subscription plans for hosted text-to-audio music generation."
    source_url: "https://stableaudio.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model names, durations, credit costs, and sync versus async API paths change; pin the exact model and endpoint from current Stability AI docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Stable Audio (Stability AI)

## Overview
Stable Audio is Stability AI's hosted text-to-audio service for generating songs, loops, and samples from text prompts, available through a web workspace and the Stability AI REST API. Generation requests carry an API key, return audio bytes or an asynchronous job to poll, and are billed in credits under subscription plans, with no GPU audio infrastructure to operate.

## When to use
- You need hosted text-to-audio music, loop, or sample generation without operating audio diffusion infrastructure.
- You want prompt-based audio generation behind the Stability AI REST API with credit billing.

## When to avoid
- Your prompts or source audio cannot leave your boundary; use a self-hosted generative audio model instead.
- You only need spoken text-to-speech; a dedicated TTS service fits better than music generation.

## Installation and setup
No local service; call the Stability AI REST API with an API key kept server-side:
```bash
export STABILITY_API_KEY=...  # set server-side only; pin the model name from current docs
```

## Configuration and usage
Generate audio from a prompt (pin model and sync/async path from current Stability AI docs):
```python
import os, requests

response = requests.post(
    "https://api.stability.ai/v2beta/audio/stable-audio-2/text-to-audio",
    headers={"authorization": f"Bearer {os.environ['STABILITY_API_KEY']}", "accept": "audio/*"},
    files={"none": ""}, data={"prompt": "Cheerful acoustic guitar loop, steady drums, upbeat mood", "output_format": "mp3", "duration": 20}, timeout=120)
if response.status_code == 200:
    with open("./output.mp3", "wb") as fh: fh.write(response.content)  # async paths return an id to poll instead
```

## Limitations and trade-offs
- Credit costs vary by model, duration, and output format; loops and retries need per-job budget controls.
- Musical style, tempo, and structure vary by prompt and model version, so pin versions for reproducible product behaviour.

## Security and trust
- Treat prompts and any uploaded reference audio as third-party-processed data; obtain rights for source material first.
- Keep STABILITY_API_KEY server-side, scoped per environment, and review output-use/commercial licence terms per plan.

## Version notes
- Hosted service is unversioned as a product; pin model name, endpoint, duration limits, and credit rates from official docs/pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Stability AI API documentation | https://docs.stability.ai | 2026-12-11 |
| `ev-002` | Stable Audio official site | https://stableaudio.com | 2026-12-11 |

**Unknowns:** Model names, durations, credit costs, and sync versus async API paths change; pin the exact model and endpoint from current Stability AI docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
