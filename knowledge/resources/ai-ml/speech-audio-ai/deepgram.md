---
schema_version: "2.0.0"
id: "tech:deepgram"
record_revision: 2
kind: "cloud_service"
name: "Deepgram"
aliases: ["Deepgram API"]
summary: "Hosted Deepgram speech-to-text API for fast prerecorded and streaming transcription with diarisation, topics, and usage-based per-minute pricing."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Deepgram"
  type: "company"
  url: "https://deepgram.com"
links:
  official_site: "https://deepgram.com"
  documentation: "https://developers.deepgram.com/"
  repository: "https://github.com/deepgram/deepgram-python-sdk"
  changelog: null
  pricing: "https://deepgram.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-minute pricing by model/feature tier; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: Usage-based billing against credits, with no minimums or commitment; includes $200 free credit. Rates are charged per second of audio, per 1,000 characters, or per minute of connection time.
    - name: Growth
      price_usd_month: null
      summary: Starts at $4,000+ per year in prepaid credits, redeemed against actual usage; offers savings of up to 20%. Usage-based rates apply.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for businesses with large volumes, data or deployment requirements, or support needs.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON", "WebSocket"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed STT API (Nova models) for prerecorded files and live WebSocket streams with diarisation options."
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
    - {"statement": "You need fast hosted transcription (files or live streams) with diarisation/summarisation features and an SLA.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want per-minute billing instead of operating Whisper infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Audio cannot leave your boundary or you need fully offline STT; self-host faster-whisper/WhisperX.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need TTS/voice generation; ElevenLabs targets the opposite speech direction.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Managed low-latency STT and features trade against per-minute cost and sending audio to a third-party processor.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:whisperx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted diarised transcription instead of self-hosted WhisperX pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:faster-whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed STT API alternative to local faster-whisper transcription.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:elevenlabs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Transcription-first hosted speech API instead of ElevenLabs' TTS-first platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "audio_upload"]
  trust_notes: "Keep DEEPGRAM_API_KEY server-side, review audio retention settings, and avoid sending regulated recordings without approval."
evidence:
  - {"id": "ev-001", "claim": "Deepgram developer documentation describes prerecorded and streaming speech-to-text APIs with diarisation options.", "source_url": "https://developers.deepgram.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Deepgram's official site presents its hosted speech-to-text platform and pricing for developers.", "source_url": "https://deepgram.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Deepgram site presents its hosted speech-to-text platform and pricing for developers."
    source_url: "https://deepgram.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model tiers, feature pricing (diarisation/topics), and retention defaults change; verify current rates and settings at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebSocket"]
  auth_methods: ["api_key"]
---

# Deepgram

## Overview
Deepgram is a hosted speech-to-text API: send prerecorded audio by URL/file or stream live audio over WebSocket, and receive transcripts with optional speaker diarisation, smart formatting, topics, and summaries. Billing is per minute of audio, metered by model and feature tier.

## When to use
- You need fast hosted transcription (files or live streams) with diarisation/summarisation features and an SLA.
- You want per-minute billing instead of operating Whisper infrastructure.

## When to avoid
- Audio cannot leave your boundary or you need fully offline STT; self-host faster-whisper/WhisperX.
- You need TTS/voice generation; ElevenLabs targets the opposite speech direction.

## Installation and setup
No local service; install the SDK and authenticate with an API key:
```bash
pip install deepgram-sdk
```

## Configuration and usage
Transcribe a remote audio file with the Python SDK (check options in your pinned SDK):
```python
import os
from deepgram import DeepgramClient, PrerecordedOptions

client = DeepgramClient(os.environ["DEEPGRAM_API_KEY"])
response = client.listen.prerecorded.transcribe_url(
    {"url": "https://example.com/meeting.wav"},
    PrerecordedOptions(smart_format=True, diarized=True),
)
transcript = response.results.channels[0].alternatives[0].transcript
print(transcript[:200])
```

## Limitations and trade-offs
- Per-minute pricing scales linearly with audio volume and paid add-on features.
- Audio (or its URL fetch) leaves your boundary; retention terms must match your data policy.

## Security and trust
- Scope API keys per project and set retention/deletion preferences for recordings.
- Do not submit audio you are not authorised to send to a third-party processor.

## Version notes
- Hosted service is unversioned; pin the SDK version and model/features, and confirm pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Deepgram developer documentation | https://developers.deepgram.com/ | 2026-12-11 |
| `ev-002` | Deepgram's official site | https://deepgram.com | 2026-12-11 |

**Unknowns:** Model tiers, feature pricing (diarisation/topics), and retention defaults change; verify current rates and settings at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
