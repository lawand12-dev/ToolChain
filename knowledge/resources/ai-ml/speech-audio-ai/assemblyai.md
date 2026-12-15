---
schema_version: "2.0.0"
id: "tech:assemblyai"
record_revision: 2
kind: "cloud_service"
name: "AssemblyAI"
aliases: ["AssemblyAI API"]
summary: "Hosted AssemblyAI speech-to-text API for prerecorded and realtime transcription with diarisation and usage-based pricing."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "AssemblyAI"
  type: "company"
  url: "https://www.assemblyai.com"
links:
  official_site: "https://www.assemblyai.com"
  documentation: "https://www.assemblyai.com/docs"
  repository: "https://github.com/AssemblyAI/assemblyai-python-sdk"
  changelog: null
  pricing: "https://www.assemblyai.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-minute pricing by model/feature tier; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: Usage-based billing monthly on actual usage, with no minimum commitments, upfront fees, or contracts; transcription rates shown include $0.21/hr for AssemblyAI-STT-3.7 and $0.15/hr for Universal-2. Streaming starting limit is 100 sessions p
    - name: Custom
      price_usd_month: null
      summary: Custom pricing for tailored rate limits, enhanced concurrency, and enterprise flexibility; contact sales.
    - name: Free tier
      price_usd_month: 0
      summary: Free usage includes up to 185 hours of pre-recorded transcription and up to 333 hours of streaming transcription; free plan allows up to 5 new streaming connections per minute.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON", "WebSocket"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed STT API for prerecorded files and realtime streams, with diarisation, PII, and summarisation features."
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
    - {"statement": "You need hosted transcription of prerecorded audio with diarisation and related speech features without operating ASR infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want per-minute billing and a realtime streaming option instead of running Whisper yourself.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Audio cannot leave your boundary or you need fully offline STT; self-host Whisper-class models instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need text-to-speech generation; a TTS-first speech API targets the opposite direction.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Managed transcription plus speech-understanding features trade against per-minute cost and sending audio to a third party.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:deepgram", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted STT with diarisation/summarisation features versus Deepgram's transcription-first API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed hosted transcription instead of self-running Whisper models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:elevenlabs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "AssemblyAI and ElevenLabs both offer hosted speech APIs; AssemblyAI focuses on transcription and speech understanding while ElevenLabs also offers synthesis.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "audio_upload"]
  trust_notes: "Keep ASSEMBLYAI_API_KEY server-side, review audio retention settings, and avoid sending regulated recordings without approval."
evidence:
  - {"id": "ev-001", "claim": "AssemblyAI documentation describes speech-to-text APIs for prerecorded and realtime transcription.", "source_url": "https://www.assemblyai.com/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "AssemblyAI's official site presents its hosted speech-to-text platform and pricing for developers.", "source_url": "https://www.assemblyai.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official AssemblyAI Python SDK repository presents AssemblyAI's Python SDK for building with transcription and speech-understanding models."
    source_url: "https://github.com/AssemblyAI/assemblyai-python-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model tiers, feature pricing (diarisation, PII, summarisation), and retention defaults change; verify current rates and settings at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebSocket"]
  auth_methods: ["api_key"]
---

# AssemblyAI

## Overview
AssemblyAI is a hosted speech-to-text API: submit a prerecorded audio URL or upload, poll the asynchronous transcript job, and receive text with optional speaker diarisation and speech-understanding features, or stream audio in realtime. Billing is per minute of audio, metered by model and feature tier, with no ASR infrastructure to operate.

## When to use
- You need hosted transcription of prerecorded audio with diarisation and related speech features without operating ASR infrastructure.
- You want per-minute billing and a realtime streaming option instead of running Whisper yourself.

## When to avoid
- Audio cannot leave your boundary or you need fully offline STT; self-host Whisper-class models instead.
- You need text-to-speech generation; a TTS-first speech API targets the opposite direction.

## Installation and setup
No local service; call the REST API with an API key kept server-side:
```bash
export ASSEMBLYAI_API_KEY=...  # set server-side only; pin model/feature options from current docs
```

## Configuration and usage
Create a prerecorded transcript job and poll for completion:
```python
import os, time, requests

headers = {"authorization": os.environ["ASSEMBLYAI_API_KEY"]}
job = requests.post(
    "https://api.assemblyai.com/v2/transcript", headers=headers,
    json={"audio_url": "https://example.com/meeting.wav", "speaker_labels": True}, timeout=60).json()
while True:
    result = requests.get(f"https://api.assemblyai.com/v2/transcript/{job['id']}", headers=headers, timeout=60).json()
    if result["status"] == "completed": print(result["text"][:200]); break
    if result["status"] == "error": raise RuntimeError(result.get("error", "transcription failed"))
    time.sleep(3)
```

## Limitations and trade-offs
- Per-minute pricing scales with audio volume and paid add-on features, so archives need transcription budgets.
- Audio (or its URL fetch) leaves your boundary; retention and redaction settings must match your data policy.

## Security and trust
- Scope API keys per project and set retention/deletion preferences for recordings.
- Do not submit audio you are not authorised to send to a third-party processor.

## Version notes
- Hosted service is unversioned; pin API version, model, and feature options, and confirm pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AssemblyAI documentation | https://www.assemblyai.com/docs | 2026-12-11 |
| `ev-002` | AssemblyAI official site | https://www.assemblyai.com | 2026-12-11 |

**Unknowns:** Model tiers, feature pricing (diarisation, PII, summarisation), and retention defaults change; verify current rates and settings at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
