---
schema_version: "2.0.0"
id: "tech:cartesia"
record_revision: 2
kind: "cloud_service"
name: "Cartesia"
aliases: ["Cartesia AI"]
summary: "Hosted Cartesia API for low-latency streaming text-to-speech and speech-to-text with usage-based pricing."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Cartesia"
  type: "company"
  url: "https://cartesia.ai"
links:
  official_site: "https://cartesia.ai"
  documentation: "https://docs.cartesia.ai"
  repository: "https://github.com/cartesia-ai/cartesia-python"
  changelog: null
  pricing: "https://cartesia.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based pricing by characters/audio minutes across tiers; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 20K credits/month and $1 prepaid agents/month; includes Text to Speech and Speech to Text.
    - name: Pro
      price_usd_month: 5
      summary: 100K credits/month and $5 prepaid agents/month; adds commercial use license and instant voice cloning.
    - name: Startup
      price_usd_month: 49
      summary: 1.25M credits/month and $49 prepaid agents/month; adds Pro voice cloning and organizations.
    - name: Scale
      price_usd_month: 299
      summary: 8M credits/month and $299 prepaid agents/month; adds priority support and high concurrency limits.
    - name: Enterprise
      price_usd_month: null
      summary: Custom credits and agent usage with volume pricing; custom concurrency limits, DPAs and BAAs, shared Slack channel, SSO, and security questionnaires.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON", "WebSocket"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed realtime speech API (Sonic TTS models) optimised for low-latency streaming synthesis, plus speech-to-text."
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
    - {"statement": "You need low-latency streaming hosted TTS for voice agents or realtime applications without operating synthesis infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want REST and WebSocket speech generation with usage-based billing behind an API key.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your text/audio cannot leave your boundary or you need offline synthesis; use a local TTS model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need batch transcription of recordings; a transcription-first API fits better than a realtime TTS platform.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Realtime streaming quality and zero ops trade against per-character/minute cost and sending text/audio to a third party.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:elevenlabs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Low-latency streaming-first TTS versus ElevenLabs expressive voice/cloning platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:piper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted streaming TTS instead of Piper's offline local synthesis.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:coqui-tts", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cartesia provides hosted streaming text-to-speech while Coqui TTS is an open-source local synthesis toolkit.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep CARTESIA_API_KEY server-side per project and avoid sending regulated text/audio to Cartesia without approval."
evidence:
  - {"id": "ev-001", "claim": "Cartesia documentation describes streaming text-to-speech APIs for realtime voice applications.", "source_url": "https://docs.cartesia.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Cartesia's official site presents its hosted realtime speech AI platform and API offering.", "source_url": "https://cartesia.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Cartesia Python API library repository provides convenient access to the Cartesia REST API from Python applications."
    source_url: "https://github.com/cartesia-ai/cartesia-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cartesia: pricing.tiers (source: https://www.cartesia.ai/pricing).'
    source_url: https://www.cartesia.ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model/voice catalogue, version headers, and per-character pricing change across tiers; verify current rates and headers at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebSocket"]
  auth_methods: ["api_key"]
---

# Cartesia

## Overview
Cartesia is a hosted realtime speech API whose Sonic text-to-speech models stream audio with low latency over REST and WebSocket for voice agents and interactive apps, alongside speech-to-text features. Requests authenticate with an API key and a version header, and usage is billed by characters or audio minutes under subscription tiers.

## When to use
- You need low-latency streaming hosted TTS for voice agents or realtime applications without operating synthesis infrastructure.
- You want REST and WebSocket speech generation with usage-based billing behind an API key.

## When to avoid
- Your text/audio cannot leave your boundary or you need offline synthesis; use a local TTS model instead.
- You only need batch transcription of recordings; a transcription-first API fits better than a realtime TTS platform.

## Installation and setup
No local service; install the official SDK or call REST with an API key:
```bash
pip install cartesia
```

## Configuration and usage
Synthesize speech bytes over REST (pin the Cartesia-Version header and model/voice IDs from current docs):
```python
import os, requests

resp = requests.post(
    "https://api.cartesia.ai/tts/bytes",
    headers={"x-api-key": os.environ["CARTESIA_API_KEY"], "Cartesia-Version": "2025-04-16", "Content-Type": "application/json"},
    json={"model_id": "sonic-2", "voice": {"id": os.environ["CARTESIA_VOICE_ID"]}, "transcript": "Your deployment is complete."},
    timeout=60,
)
with open("ready.wav", "wb") as fh:
    fh.write(resp.content)
print(resp.status_code)
```

## Limitations and trade-offs
- Usage billing makes long or repeated streams additive; meter characters/minutes per session in voice apps.
- Realtime quality depends on network path and chosen model/voice; benchmark latency with your transport before shipping.

## Security and trust
- Scope API keys per environment and never expose them in browser clients.
- Text sent for synthesis or recognition is processed by Cartesia; apply data policy to sensitive scripts and audio.

## Version notes
- Hosted service is unversioned; pin SDK version, Cartesia-Version header, model ID, and voice ID, and confirm pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cartesia documentation | https://docs.cartesia.ai | 2026-12-11 |
| `ev-002` | Cartesia official site | https://cartesia.ai | 2026-12-11 |

**Unknowns:** Model/voice catalogue, version headers, and per-character pricing change across tiers; verify current rates and headers at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
