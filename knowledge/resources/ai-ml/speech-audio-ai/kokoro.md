---
schema_version: "2.0.0"
id: "tech:kokoro"
record_revision: 1
kind: "library"
name: "Kokoro TTS"
aliases: ["Kokoro"]
summary: "Apache-2.0 small text-to-speech model and Python package generating natural speech locally in many voices/languages."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted"]
maintainer:
  name: "hexgrad"
  type: "community"
  url: "https://github.com/hexgrad"
external_ids:
  github_repo: "hexgrad/kokoro"
  pypi_package: "kokoro"
  purl: "pkg:pypi/kokoro"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/hexgrad/kokoro"
  changelog: "https://github.com/hexgrad/kokoro/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source model/package free to self-host; your CPU/GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Compact 82M-class TTS model (kokoro package + phonemizer) with many preset voices; pin voice/model revision."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.4"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2025-01-28"}]
fit:
  use_when:
    - {"statement": "You need local text-to-speech with natural voices without a hosted TTS API or large GPU.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want an Apache-2.0 TTS model you can embed in a Python app and run on CPU/GPU.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need voice cloning from samples; Kokoro uses preset voices, pick a cloning-capable model.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need speech recognition instead; pair with Whisper-class ASR for the reverse direction.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Tiny local Apache-2.0 TTS trades against preset-voice limits and language/phonemizer quirks.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:piper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Local TTS alternative with a different voice/quality and runtime profile.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Speech-stack counterpart: Kokoro synthesizes speech while Whisper transcribes it.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:loguru
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin kokoro and voice/model revisions, keep synthesized-audio use within voice licence/consent rules, and treat text input as local data."
evidence:
  - {"id": "ev-001", "claim": "The hexgrad/kokoro repository is Apache-2.0 licensed and presents Kokoro as a small open text-to-speech model.", "source_url": "https://github.com/hexgrad/kokoro", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Kokoro README documents installing kokoro and generating speech with preset voices.", "source_url": "https://github.com/hexgrad/kokoro#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms kokoro latest stable version 0.9.4 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/kokoro/json","source_tier":"tier2_registry_advisory","version_scope":"0.9.4","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/kokoro/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:kokoro: PyPI requires_dist of kokoro@0.9.4: huggingface-hub (source: https://pypi.org/pypi/kokoro/json).'
    source_url: https://pypi.org/pypi/kokoro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:loguru for tech:kokoro: PyPI requires_dist of kokoro@0.9.4: loguru (source: https://pypi.org/pypi/kokoro/json).'
    source_url: https://pypi.org/pypi/kokoro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:kokoro: PyPI requires_dist of kokoro@0.9.4: numpy (source: https://pypi.org/pypi/kokoro/json).'
    source_url: https://pypi.org/pypi/kokoro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:kokoro: PyPI requires_dist of kokoro@0.9.4: torch (source: https://pypi.org/pypi/kokoro/json).'
    source_url: https://pypi.org/pypi/kokoro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:kokoro: PyPI requires_dist of kokoro@0.9.4: transformers (source: https://pypi.org/pypi/kokoro/json).'
    source_url: https://pypi.org/pypi/kokoro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Voice catalogue, languages, and phonemizer dependencies vary by release; pin kokoro with voice packs and test pronunciation."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "kokoro"
  install_command: "pip install kokoro"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with torch-class dependencies and a phonemizer (misaki); CPU or GPU inference"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Kokoro TTS

## Overview
Kokoro is a compact open text-to-speech model (Apache-2.0) distributed as the `kokoro` Python package with a phonemizer front-end. Named voices across several languages synthesize speech locally on CPU or GPU, making it a practical embedded TTS for apps that cannot send text to a hosted speech API.

## When to use
- You need local text-to-speech with natural voices without a hosted TTS API or large GPU.
- You want an Apache-2.0 TTS model you can embed in a Python app and run on CPU/GPU.

## When to avoid
- You need voice cloning from samples; Kokoro uses preset voices, pick a cloning-capable model.
- You need speech recognition instead; pair with Whisper-class ASR for the reverse direction.

## Installation and setup
Install the kokoro wheel (includes the path to its phonemizer dependency):
```bash
pip install kokoro
```

## Configuration and usage
Synthesize one utterance with a preset voice (pin voice id for your release):
```python
from kokoro import KPipeline

pipe = KPipeline(lang_code="a")
generator = pipe("Hello from Kokoro.", voice="af_heart")
for _, _, audio in generator:
    print(audio.shape)
```

## Limitations and trade-offs
- Preset voices only: no zero-shot cloning, and pronunciation depends on the phonemizer language rules.
- Quality/latency vary by hardware; long-form text needs your own chunking/prosody handling.

## Security and trust
- Pin kokoro, model, and voice revisions; downloaded voices are local code/data on your host.
- Respect voice-consent/licence rules for any synthesized speech you publish.

## Version notes
- Releases are versioned on GitHub/PyPI; pin kokoro with phonemizer and voice set as one tested bundle.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Kokoro repository | https://github.com/hexgrad/kokoro | 2026-12-11 |
| `ev-002` | Kokoro README | https://github.com/hexgrad/kokoro#readme | 2026-12-11 |

**Unknowns:** Voice catalogue, languages, and phonemizer dependencies vary by release; pin kokoro with voice packs and test pronunciation. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
