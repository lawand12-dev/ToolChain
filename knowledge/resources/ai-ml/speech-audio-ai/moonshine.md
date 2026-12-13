---
schema_version: "2.0.0"
id: "tech:moonshine"
record_revision: 1
kind: "library"
name: "Moonshine (Useful Sensors)"
aliases: ["Moonshine Voice"]
summary: "MIT low-latency on-device speech-to-text toolkit from Useful Sensors/Moonshine AI for real-time voice interfaces."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted", "cross-platform"]
maintainer:
  name: "Moonshine AI"
  type: "company"
  url: "https://github.com/moonshine-ai"
external_ids:
  github_repo: "moonshine-ai/moonshine"
  pypi_package: "moonshine-voice"
  purl: "pkg:pypi/moonshine-voice"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/moonshine-ai/moonshine"
  changelog: "https://github.com/moonshine-ai/moonshine/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT code and default models free to self-host; legacy non-English models carried a non-commercial community licence."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "edge"]
languages: ["Python", "C++", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Moonshine Voice successor to Useful Sensors Moonshine ASR; variable-length models for low-latency on-device STT/TTS."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.1.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2025-12-31"
fit:
  use_when:
    - {"statement": "You need low-latency on-device speech-to-text for voice agents on constrained hardware.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want MIT models/code you can embed locally instead of a hosted transcription API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need long-form file transcription accuracy; Whisper-class models are the broader default.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a non-English legacy model commercially; check its community-licence limits first.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Tiny variable-length on-device models trade against language/accuracy coverage of Whisper-class ASR.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Low-latency on-device ASR alternative to Whisper's chunk-based transcription.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:speechbrain", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Embedded real-time voice toolkit alternative to trainable speech toolkits.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["microphone_access", "filesystem_read", "network_outbound"]
  trust_notes: "Pin moonshine-voice and model revisions, confirm per-language licences, and request microphone permission only where needed."
evidence:
  - {"id": "ev-001", "claim": "The moonshine-ai/moonshine repository presents Moonshine Voice and states MIT licensing for code/default models.", "source_url": "https://github.com/moonshine-ai/moonshine", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "UsefulSensors publishes the original Moonshine speech models on Hugging Face.", "source_url": "https://huggingface.co/UsefulSensors/moonshine", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms moonshine-voice latest stable version 0.1.6 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/moonshine-voice/json","source_tier":"tier2_registry_advisory","version_scope":"0.1.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:moonshine: versions.tracked_majors (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: numpy (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: requests (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: tqdm (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: filelock (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:platformdirs for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: platformdirs (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: torch; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: transformers>=5.15; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: safetensors; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: pyarrow; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: scipy; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: huggingface_hub; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:onnx for tech:moonshine: PyPI requires_dist of moonshine-voice@0.1.6: onnx; extra == "lora" (source: https://pypi.org/pypi/moonshine-voice/json).'
    source_url: https://pypi.org/pypi/moonshine-voice/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Per-language model licences differ (legacy non-English models used a non-commercial community licence); confirm yours before shipping."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "moonshine-voice"
  install_command: "pip install moonshine-voice"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python (or C++/JS/WASM bindings) on CPU/edge hardware; microphone permission for live capture"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Moonshine (Useful Sensors)

## Overview
Moonshine is a family of very-low-latency, on-device speech-to-text models from Useful Sensors, now developed as the open-source Moonshine Voice toolkit by Moonshine AI. Its variable-length encoder-decoder models scale compute with audio duration instead of fixed Whisper-style chunks, targeting real-time voice agents on phones, embedded boards, and laptops. Code and default (English) models are MIT-licensed; some legacy non-English models carried non-commercial terms.

## When to use
- You need low-latency on-device speech-to-text for voice agents on constrained hardware.
- You want MIT models/code you can embed locally instead of a hosted transcription API.

## When to avoid
- You need long-form file transcription accuracy; Whisper-class models are the broader default.
- You need a non-English legacy model commercially; check its community-licence limits first.

## Installation and setup
Install the Moonshine Voice Python package on your target platform:
```bash
pip install moonshine-voice
```

## Configuration and usage
Transcribe microphone/audio frames with a pinned Moonshine model (API per release):
```python
# Pin the exact moonshine-voice release/model for your platform, then transcribe:
import moonshine_voice  # package import name varies by release; pin and verify

print("Feed audio frames per the pinned Moonshine Voice API")
```

## Limitations and trade-offs
- Accuracy/language coverage trails Whisper Large on hard long-form audio; benchmark WER on your mic/noise conditions.
- Legacy Useful Sensors models and the new Voice SDK differ in packaging/APIs and per-language licences.

## Security and trust
- Pin package and model revisions; confirm the licence for your language/size before commercial shipment.
- Request microphone access narrowly and process audio on-device where privacy matters.

## Version notes
- Releases are versioned on GitHub/PyPI; legacy Moonshine (UsefulSensors HF) and Moonshine Voice (moonshine-ai) track separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Moonshine repository (Moonshine AI) | https://github.com/moonshine-ai/moonshine | 2026-12-11 |
| `ev-002` | UsefulSensors Moonshine models (Hugging Face) | https://huggingface.co/UsefulSensors/moonshine | 2026-12-11 |

**Unknowns:** Per-language model licences differ (legacy non-English models used a non-commercial community licence); confirm yours before shipping. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
