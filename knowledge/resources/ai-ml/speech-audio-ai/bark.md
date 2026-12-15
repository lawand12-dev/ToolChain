---
schema_version: "2.0.0"
id: "tech:bark"
record_revision: 2
kind: "library"
name: "Bark (Suno)"
aliases: ["Bark TTS"]
summary: "MIT generative audio model from Suno for text-to-speech with nonverbal sounds, music cues, and speaker-history prompting."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted", "gpu-inference"]
maintainer:
  name: "Suno"
  type: "company"
  url: "https://suno.com"
external_ids:
  context7_id: "/suno-ai/bark"
  github_repo: "suno-ai/bark"
links:
  official_site: null
  documentation: "https://github.com/suno-ai/bark/blob/main/README.md"
  repository: "https://github.com/suno-ai/bark"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source code free to self-host; model assets download separately and your compute is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Suno Bark reference implementation (pretrained transformers); treat as maintenance/reference code, pin git revision and assets."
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
    - {"statement": "You need local generative TTS that can emit laughter, sighs, music cues, and speaker-prompted voices.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a research-friendly Bark implementation to run/customize locally.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need streaming low-latency TTS or many-stock-voice production narration; lighter TTS engines fit better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot pin the git revision/model assets or validate output quality per prompt.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Expressive generative audio trades against slow autoregressive inference and reference-code packaging.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:piper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Fast deterministic local TTS alternative to Bark's generative audio model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:parler-tts", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Prompt-described TTS alternative with a different controllability model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Bark generation runs on PyTorch and torchaudio per the official README requirements.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "gpu_compute"]
  trust_notes: "Pin the bark git revision and model assets, load only official checkpoints, and review generated-audio policy/law before use."
evidence:
  - {"id": "ev-001", "claim": "The suno-ai/bark repository is MIT licensed and presents Bark as a generative audio model for TTS.", "source_url": "https://github.com/suno-ai/bark", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Bark README documents prompts, speaker history, and generating WAV output.", "source_url": "https://github.com/suno-ai/bark#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official suno-ai/bark LICENSE file is the MIT License, copyright Suno, Inc.", "source_url": "https://github.com/suno-ai/bark/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
unknowns:
  - "There is no versioned PyPI release relied on here; pin the git revision and downloaded model assets together."
  - "Latest stable version is not asserted here; reference implementation is unversioned, pin revision at adoption time."
spec:
  package_ecosystem: "GitHub"
  package_name: "suno-bark"
  install_command: "pip install git+https://github.com/suno-ai/bark.git"
  module_formats: ["python"]
  runtime_requirements: "Python with torch/torchaudio and scipy; pretrained assets download separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Bark (Suno)

## Overview
Bark is Suno's MIT-licensed generative audio model for text-to-speech: prompts can include nonverbal cues (laughter, sighs), sound effects, and a speaker-history prompt for voice character. This record covers the reference implementation installed from git, aimed at expressive local generation rather than streaming production narration.

## When to use
- You need local generative TTS that can emit laughter, sighs, music cues, and speaker-prompted voices.
- You want a research-friendly Bark implementation to run/customize locally.

## When to avoid
- You need streaming low-latency TTS or many-stock-voice production narration; lighter TTS engines fit better.
- You cannot pin the git revision/model assets or validate output quality per prompt.

## Installation and setup
There is no relied-upon PyPI release; install the pinned git revision:
```bash
pip install git+https://github.com/suno-ai/bark.git
```

## Configuration and usage
Generate speech audio with a speaker history prompt:
```python
from bark import SAMPLE_RATE, generate_audio, preload_models
from scipy.io.wavfile import write

preload_models()
audio = generate_audio("Hello from Bark.", history_prompt="speaker_9")
write("hello.wav", SAMPLE_RATE, audio)
print("wrote hello.wav")
```

## Limitations and trade-offs
- Autoregressive generation is slow and can mispronounce or drift; benchmark per prompt/voice before shipping.
- Reference packaging needs git pinning and separate model assets; no streaming server is included.

## Security and trust
- Pin the git revision and download assets only from official Suno links at known revisions.
- Review voice-cloning, impersonation, and generated-audio laws/policies for your use case before publishing audio.

## Version notes
- Unversioned reference code; pin git revision, asset revision, speaker prompt, and torch stack together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Bark repository | https://github.com/suno-ai/bark | 2026-12-11 |
| `ev-002` | Bark README | https://github.com/suno-ai/bark#readme | 2026-12-11 |

**Unknowns:** There is no versioned PyPI release relied on here; pin the git revision and downloaded model assets together. Latest stable version is not asserted here; reference implementation is unversioned, pin revision at adoption time.
