---
schema_version: "2.0.0"
id: "tech:whisperx"
record_revision: 2
kind: "library"
name: "WhisperX"
aliases: ["whisperx"]
summary: "MIT Python library adding word-level timestamps, forced alignment, and speaker diarisation on top of faster-whisper transcription."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted"]
maintainer:
  name: "WhisperX Contributors"
  type: "community"
  url: "https://github.com/m-bain/whisperx"
external_ids:
  context7_id: "/m-bain/whisperx"
  github_repo: "m-bain/whisperx"
  pypi_package: "whisperx"
  purl: "pkg:pypi/whisperx"
links:
  official_site: null
  documentation: "https://github.com/m-bain/whisperx/blob/HEAD/README.md"
  repository: "https://github.com/m-bain/whisperx"
  changelog: "https://github.com/m-bain/whisperx/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library; underlying Whisper/alignment model weights carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Batched faster-whisper transcription plus wav2vec2 forced alignment and pyannote diarisation (separate HF token/models)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.8.6"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2024-02-06"}]
fit:
  use_when:
    - {"statement": "You need word-level timestamps and speaker labels for subtitles, meeting notes, or diarised transcripts.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You already self-host faster-whisper and want alignment/diarisation without a hosted STT API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need plain local transcription; faster-whisper alone is simpler.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your policy forbids external model downloads or HF-token-gated diarisation models.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Rich timestamp/speaker output trades against a heavier multi-model pipeline with extra tokens and GPU memory.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:faster-whisper", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "WhisperX runs its batched transcription on faster-whisper models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepgram", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-hosted diarised transcription instead of Deepgram's hosted speech API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:ctranslate2
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:torchaudio
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound", "huggingface_token"]
  trust_notes: "Pin all model revisions (Whisper, alignment, diarisation), protect the HF token used for gated models, and keep audio local."
evidence:
  - {"id": "ev-001", "claim": "The m-bain/whisperx repository is MIT licensed and describes WhisperX with word-level timestamps and diarisation.", "source_url": "https://github.com/m-bain/whisperx", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The WhisperX README documents load_model/transcribe plus alignment and speaker-assignment workflows.", "source_url": "https://github.com/m-bain/whisperx#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official m-bain/whisperx release v3.8.6 confirms version 3.8.6 of WhisperX.", source_url: "https://github.com/m-bain/whisperx/releases/tag/v3.8.6", source_tier: "tier1_official_primary", version_scope: "3.8.6", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official m-bain/whisperx releases page lists versioned WhisperX releases across its history.", source_url: "https://github.com/m-bain/whisperx/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists ctranslate2 as a dependency, supporting the requires relationship with tech:ctranslate2."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists nltk as a dependency, supporting the requires relationship with tech:nltk."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists numpy as a dependency, supporting the requires relationship with tech:numpy."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists omegaconf as a dependency, supporting the requires relationship with tech:omegaconf."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists pandas as a dependency, supporting the requires relationship with tech:pandas."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists huggingface-hub as a dependency, supporting the requires relationship with tech:huggingface-hub."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists pytorch as a dependency, supporting the requires relationship with tech:pytorch."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists torchaudio as a dependency, supporting the requires relationship with tech:torchaudio."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists transformers as a dependency, supporting the requires relationship with tech:transformers."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official m-bain/whisperx pyproject.toml manifest lists pytest as a dependency, supporting the requires relationship with tech:pytest."
    source_url: "https://github.com/m-bain/whisperx/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Alignment languages, diarisation models, and batch-size behaviour vary by release; pin whisperx and the HF diarisation model together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "whisperx"
  install_command: "pip install whisperx"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with faster-whisper/CTranslate2, torch, and (for diarisation) a Hugging Face token"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# WhisperX

## Overview
WhisperX layers production features on faster-whisper: batched transcription, wav2vec2 forced alignment for word-level timestamps, and optional pyannote speaker diarisation. It is the common choice when local STT must produce subtitle-grade timing and who-said-what output rather than raw segments.

## When to use
- You need word-level timestamps and speaker labels for subtitles, meeting notes, or diarised transcripts.
- You already self-host faster-whisper and want alignment/diarisation without a hosted STT API.

## When to avoid
- You only need plain local transcription; faster-whisper alone is simpler.
- Your policy forbids external model downloads or HF-token-gated diarisation models.

## Installation and setup
Install WhisperX with its faster-whisper backend (GPU recommended for diarisation):
```bash
pip install whisperx
```

## Configuration and usage
Transcribe, align to word level, and optionally assign speakers:
```python
import whisperx

model = whisperx.load_model("base", device="cpu", compute_type="int8")
audio = whisperx.load_audio("meeting.wav")
result = model.transcribe(audio, batch_size=16)
align_model, metadata = whisperx.load_align_model(language_code=result["language"], device="cpu")
result = whisperx.align(result["segments"], align_model, metadata, audio, device="cpu")
print(result["segments"][0]["words"][:3])
```

## Limitations and trade-offs
- Diarisation needs gated pyannote models and an HF token, plus careful speaker-count tuning.
- Alignment quality drops for languages/accents without a bundled alignment model.

## Security and trust
- Scope the HF token to diarisation models only and keep it out of committed config.
- Raw audio and diarised transcripts are sensitive; encrypt at rest and limit retention.

## Version notes
- Releases are versioned on GitHub/PyPI; pin whisperx, faster-whisper, and diarisation model revisions as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The m-bain/whisperx repository is MIT licensed and | https://github.com/m-bain/whisperx | 2026-12-11 |
| `ev-002` | The WhisperX README documents load_model/transcribe plus alignment and speaker-assignment workflows. | https://github.com/m-bain/whisperx#readme | 2026-12-11 |

**Unknowns:** Alignment languages, diarisation models, and batch-size behaviour vary by release; pin whisperx and the HF diarisation model together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
