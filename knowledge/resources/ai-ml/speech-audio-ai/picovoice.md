---
schema_version: "2.0.0"
id: "tech:picovoice"
record_revision: 1
kind: "cloud_service"
name: "Picovoice"
aliases: ["Picovoice SDKs"]
summary: "Picovoice on-device speech SDKs for wake-word, speech-to-text, and voice processing, with a companion cloud console."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["local-first", "embedded", "mobile", "cross-platform", "api-first"]
maintainer:
  name: "Picovoice"
  type: "company"
  url: "https://picovoice.ai"
links:
  official_site: "https://picovoice.ai"
  documentation: "https://picovoice.ai/docs"
  repository: null
  changelog: null
  pricing: "https://picovoice.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Tiered console/pricing plans by devices, usage, and support; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "cloud"]
languages: ["Python", "JavaScript", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on-device via embedded SDKs (wake word, STT, speech-to-intent, VAD); console AccessKey activates SDKs, so self_hostable is true with that note."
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
    - {"statement": "You need always-on on-device wake-word or speech recognition that keeps audio on the device.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want embedded cross-platform speech SDKs for mobile, desktop, or edge hardware instead of a cloud speech API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need frontier cloud TTS voice quality or cloning; a hosted synthesis platform fits better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot use a console-issued AccessKey or pin SDK/model files per platform and language.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Private low-latency on-device inference trades against per-platform SDK/model management and console-gated activation.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "On-device Picovoice speech engines versus Whisper general-purpose ASR models you run yourself.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepgram", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "On-device speech SDKs versus Deepgram's hosted transcription API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "api_key", "microphone_access"]
  trust_notes: "SDKs run on-device after console activation; protect the AccessKey, pin SDK/model files per platform, and keep microphone/audio handling inside your app boundary."
evidence:
  - {"id": "ev-001", "claim": "Picovoice documentation describes on-device SDKs for wake word, speech-to-text, and related voice processing.", "source_url": "https://picovoice.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Picovoice's official site presents its on-device voice AI platform and SDK offering.", "source_url": "https://picovoice.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:picovoice: license.spdx (source: https://picovoice.ai/pricing).'
    source_url: https://picovoice.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "SDK engines, languages, platforms, AccessKey limits, and pricing tiers change; pin SDK, model files, and plan limits from current Picovoice docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["SDK", "REST"]
  auth_methods: ["api_key"]
---

# Picovoice

## Overview
Picovoice is an on-device voice AI platform: embedded SDKs run wake-word detection, speech-to-text, speech-to-intent, and voice-activity processing locally on mobile, desktop, and edge devices, so raw audio need not leave the device. A cloud console issues the AccessKey that activates the SDKs and manages plans, making the offering self-hostable on-device with console-gated activation.

## When to use
- You need always-on on-device wake-word or speech recognition that keeps audio on the device.
- You want embedded cross-platform speech SDKs for mobile, desktop, or edge hardware instead of a cloud speech API.

## When to avoid
- You need frontier cloud TTS voice quality or cloning; a hosted synthesis platform fits better.
- You cannot use a console-issued AccessKey or pin SDK/model files per platform and language.

## Installation and setup
Install the SDK for your platform and obtain an AccessKey from the Picovoice console:
```bash
pip install pvporcupine
export PICOVOICE_ACCESS_KEY=...  # console-issued; pin SDK and keyword model files from current docs
```

## Configuration and usage
Detect a wake word frame-by-frame with Porcupine (pin keyword/model files for your release):
```python
import os, pvporcupine

porcupine = pvporcupine.create(access_key=os.environ["PICOVOICE_ACCESS_KEY"], keywords=["picovoice"])
try:
    print("frame length:", porcupine.frame_length)  # feed microphone PCM frames of this length
finally:
    porcupine.delete()
```

## Limitations and trade-offs
- Each platform/language needs its own pinned SDK and model files; upgrades must be revalidated per target.
- On-device engines trade general cloud-model accuracy for privacy, latency, and offline operation.

## Security and trust
- Protect the AccessKey in native app configuration and rotate it per app/environment; SDKs activate against the console.
- Keep microphone capture and audio buffers inside your app boundary, and pin SDK/model files from official Picovoice sources.

## Version notes
- Hosted console/models are unversioned here; pin SDK version, engine/model files, platform targets, and plan limits from official docs at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Picovoice documentation | https://picovoice.ai/docs | 2026-12-11 |
| `ev-002` | Picovoice official site | https://picovoice.ai | 2026-12-11 |

**Unknowns:** SDK engines, languages, platforms, AccessKey limits, and pricing tiers change; pin SDK, model files, and plan limits from current Picovoice docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
