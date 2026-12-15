---
schema_version: "2.0.0"
id: "tech:speechbrain"
record_revision: 2
kind: "library"
name: "SpeechBrain"
aliases: ["speechbrain"]
summary: "Apache-2.0 Python toolkit and pretrained models for speech recognition, speaker/emotion recognition, enhancement, and TTS research and deployment."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "self-hosted"]
maintainer:
  name: "SpeechBrain"
  type: "community"
  url: "https://github.com/speechbrain"
external_ids:
  context7_id: "/speechbrain/speechbrain"
  github_repo: "speechbrain/speechbrain"
  pypi_package: "speechbrain"
  purl: "pkg:pypi/speechbrain"
links:
  official_site: null
  documentation: "https://speechbrain.readthedocs.io/"
  repository: "https://github.com/speechbrain/speechbrain"
  changelog: "https://github.com/speechbrain/speechbrain/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit; pretrained model licences are per-checkpoint."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Research toolkit with a pretrained-model zoo (ASR, speaker ID, emotion, enhancement) built on PyTorch."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.1.2"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2024-02-26"}]
fit:
  use_when:
    - {"statement": "You need pretrained speech models (ASR, diarisation ingredients, emotion/speaker recognition) in pure Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are doing speech research or fine-tuning recipes on recognised corpora.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a polished diarised transcript product; WhisperX or a hosted STT API fits better.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your audio workload is generic STT only; faster-whisper is narrower and simpler.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Broad speech research coverage and pretrained recipes trade against research-code complexity and per-model licence checks.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SpeechBrain recipes and pretrained models are implemented in PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:faster-whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Broad speech toolkit alternative when you need more than Whisper transcription.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:torchaudio
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin pretrained checkpoint sources and licences per model; load weights only from the official SpeechBrain zoo paths."
evidence:
  - {"id": "ev-001", "claim": "The speechbrain/speechbrain repository is Apache-2.0 licensed and describes a PyTorch speech toolkit with pretrained models.", "source_url": "https://github.com/speechbrain/speechbrain", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "SpeechBrain documentation covers ASR, speaker recognition, and enhancement recipes and pretrained interfaces.", "source_url": "https://speechbrain.readthedocs.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official speechbrain/speechbrain release v1.1.2 confirms latest stable version 1.1.2.", source_url: "https://github.com/speechbrain/speechbrain/releases/tag/v1.1.2", source_tier: "tier1_official_primary", version_scope: "1.1.2", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official speechbrain/speechbrain releases page publishes the SpeechBrain release history used for tracked majors, including the 1.x line.", source_url: "https://github.com/speechbrain/speechbrain/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares joblib>=0.14.1 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares numpy>=1.17.0 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares packaging as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares requests>=2.20.0 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares scipy>=1.4.1 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares torch>=2.7.1 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares torchaudio>=2.7.1 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares tqdm>=4.42.0 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares huggingface_hub>=0.8.0 as a core dependency."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares ruff==0.12.4 under extra \"dev\"."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares pytest==7.4.0 under extra \"dev\"."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares pandas>=1.0.1 under extra \"dev\"."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official speechbrain/speechbrain pyproject.toml at tag v1.1.2 declares transformers>=4.30.0 under extra \"dev\"."
    source_url: "https://github.com/speechbrain/speechbrain/blob/v1.1.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.2"
    observed_at: "2026-12-15"
unknowns:
  - "Pretrained interface names and checkpoint licences differ per model in the zoo; verify the exact model card before use."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "speechbrain"
  install_command: "pip install speechbrain"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch (CPU or CUDA); pretrained models download on first load"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# SpeechBrain

## Overview
SpeechBrain is an open-source PyTorch speech toolkit pairing trainable recipes (ASR, speaker recognition, enhancement, TTS) with a zoo of pretrained models behind simple classifier/transcriber interfaces. It is aimed at speech researchers and engineers who need more modalities than a single STT engine.

## When to use
- You need pretrained speech models (ASR, diarisation ingredients, emotion/speaker recognition) in pure Python.
- You are doing speech research or fine-tuning recipes on recognised corpora.

## When to avoid
- You need a polished diarised transcript product; WhisperX or a hosted STT API fits better.
- Your audio workload is generic STT only; faster-whisper is narrower and simpler.

## Installation and setup
Install SpeechBrain with a matching PyTorch build; pretrained models download on first use:
```bash
pip install speechbrain
```

## Configuration and usage
Run a pretrained emotion-recognition classifier on a wav file:
```python
from speechbrain.pretrained import EncoderClassifier

classifier = EncoderClassifier.from_hparams(
    source="speechbrain/emotion-recognition-wav2vec2-IEMOCAP",
    savedir="pretrained_models/emotion-recognition",
)
probabilities, score, index, label = classifier.classify_file("utterance.wav")
print(label, float(score))
```

## Limitations and trade-offs
- Zoo breadth means interface and licence variance per pretrained model.
- Research recipes assume GPU training discipline; downloads and checkpoints must be vendored for offline use.

## Security and trust
- Pin checkpoint revisions and review each model's licence before commercial redistribution.
- Keep raw audio local; emotion/speaker outputs are sensitive inferences about people.

## Version notes
- Releases are versioned on GitHub/PyPI; pin speechbrain with torch and each pretrained checkpoint revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The speechbrain/speechbrain repository is Apache-2.0 licensed and | https://github.com/speechbrain/speechbrain | 2026-12-11 |
| `ev-002` | SpeechBrain documentation | https://speechbrain.readthedocs.io/ | 2026-12-11 |

**Unknowns:** Pretrained interface names and checkpoint licences differ per model in the zoo; verify the exact model card before use. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
