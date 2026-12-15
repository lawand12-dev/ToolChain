---
schema_version: "2.0.0"
id: "tech:elevenlabs"
record_revision: 3
kind: "cloud_service"
name: "ElevenLabs"
aliases: ["Eleven Labs"]
summary: "Hosted ElevenLabs API for expressive text-to-speech, voice cloning, and speech-to-text with streaming synthesis and usage-based pricing."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "ElevenLabs"
  type: "company"
  url: "https://elevenlabs.io"
links:
  official_site: "https://elevenlabs.io"
  documentation: "https://elevenlabs.io/docs"
  repository: null
  changelog: null
  pricing: "https://elevenlabs.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Subscription tiers by credits with usage-based character/minute consumption; Free through Business monthly prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; 10k credits per month."
    - name: "Starter"
      price_usd_month: 6
      summary: "$6/month billed monthly ($60/year); 30k credits per month."
    - name: "Creator"
      price_usd_month: 22
      summary: "$22/month billed monthly ($220/year); 121k credits per month."
    - name: "Pro"
      price_usd_month: 99
      summary: "$99/month billed monthly ($990/year); 600k credits per month."
    - name: "Scale"
      price_usd_month: 299
      summary: "$299/month billed monthly ($2,990/year); 1.8M credits per month."
    - name: "Business"
      price_usd_month: 990
      summary: "$990/month billed monthly ($9,900/year); 6M credits per month."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact us."
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed speech API (TTS flagship) with voice library, cloning, and streaming; character quotas gate usage."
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
    - {"statement": "You need high-naturalness hosted TTS, voice cloning, or dubbing without operating synthesis infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want streaming speech generation behind a simple REST/WebSocket API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your text/audio cannot leave your boundary or you need offline synthesis; use Piper locally.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need per-minute STT analytics rather than TTS; Deepgram targets that direction.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Frontier voice quality and zero ops trade against per-character cost, quota management, and third-party data/audio handling.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:piper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted expressive TTS alternative to Piper's offline local synthesis.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepgram", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted speech API alternative focused on TTS/voice rather than Deepgram transcription.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "The OpenAI API offers hosted text-to-speech models, an alternative to ElevenLabs' expressive voice APIs.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep ELEVENLABS_API_KEY server-side per project, review voice-cloning consent terms, and avoid sending regulated text/audio without approval."
evidence:
  - {"id": "ev-001", "claim": "ElevenLabs documentation describes text-to-speech, voice cloning, and speech-to-text APIs for developers.", "source_url": "https://elevenlabs.io/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ElevenLabs' official site presents its AI voice platform and the hosted speech APIs.", "source_url": "https://elevenlabs.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official ElevenLabs pricing page lists Free, Starter, Creator, Pro, Scale, Business and Enterprise subscription plans with monthly prices and credit allowances (accessed 2026-12-12).", "source_url": "https://elevenlabs.io/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official ElevenLabs pricing page lists subscription plans for its proprietary hosted AI voice platform."
    source_url: "https://elevenlabs.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Voice catalogue, quota multipliers, and per-character pricing change across tiers; verify current rates at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebSocket"]
  auth_methods: ["api_key"]
---

# ElevenLabs

## Overview
ElevenLabs is a hosted AI voice platform whose developer API centres on expressive text-to-speech with a large stock/cloned voice library, plus speech-to-text and dubbing features. Synthesis streams over REST/WebSocket with an API key, billed by characters under subscription tiers.

## When to use
- You need high-naturalness hosted TTS, voice cloning, or dubbing without operating synthesis infrastructure.
- You want streaming speech generation behind a simple REST/WebSocket API.

## When to avoid
- Your text/audio cannot leave your boundary or you need offline synthesis; use Piper locally.
- You need per-minute STT analytics rather than TTS; Deepgram targets that direction.

## Installation and setup
No local service; install the official SDK or call REST with an API key:
```bash
pip install elevenlabs
```

## Configuration and usage
Generate speech bytes with the Python client (pin the SDK version):
```python
import os
from elevenlabs.client import ElevenLabs

client = ElevenLabs(api_key=os.environ["ELEVENLABS_API_KEY"])
audio = client.text_to_speech.convert(
    text="Your deployment is complete.",
    voice_id=os.environ["ELEVENLABS_VOICE_ID"],
    model_id="eleven_multilingual_v2",
)
with open("ready.wav", "wb") as fh:
    for chunk in audio:
        fh.write(chunk)
```

## Limitations and trade-offs
- Per-character billing and tier quotas make long-form narration costs additive and easy to underestimate.
- Voice terms matter: cloned voices need rights/consent handling per ElevenLabs policy.

## Security and trust
- Scope API keys per environment and never expose them in browser clients.
- Text sent for synthesis is processed by ElevenLabs; apply data policy to sensitive scripts.

## Version notes
- Hosted service is unversioned; pin SDK version, voice ID, and model ID, and confirm quota pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ElevenLabs documentation | https://elevenlabs.io/docs | 2026-12-11 |
| `ev-002` | ElevenLabs' official site | https://elevenlabs.io | 2026-12-11 |

**Unknowns:** Voice catalogue, quota multipliers, and per-character pricing change across tiers; verify current rates at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
