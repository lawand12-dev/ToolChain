---
schema_version: "2.0.0"
id: "tech:faster-whisper"
record_revision: 2
kind: "library"
name: "faster-whisper"
aliases: ["faster_whisper"]
summary: "MIT Python library reimplementing OpenAI Whisper speech recognition on CTranslate2 for fast local transcription on CPU and GPU."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted"]
maintainer:
  name: "SYSTRAN"
  type: "company"
  url: "https://github.com/SYSTRAN"
external_ids:
  github_repo: "SYSTRAN/faster-whisper"
  pypi_package: "faster-whisper"
  purl: "pkg:pypi/faster-whisper"
  context7_id: "/systran/faster-whisper"
links:
  official_site: null
  documentation: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/README.md"
  repository: "https://github.com/SYSTRAN/faster-whisper"
  changelog: "https://github.com/SYSTRAN/faster-whisper/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library; Whisper checkpoint weights carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "CTranslate2-backed Whisper inference with 8-bit/16-bit compute types and VAD filtering options."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.2.1"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2024-02-22"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need fast offline/local speech-to-text in Python without a cloud STT bill per minute.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are transcribing calls, meetings, or media inside your own infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need word-level speaker diarisation out of the box; WhisperX layers alignment/diarisation on top.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need managed streaming STT APIs with SLAs; Deepgram fits that operating model.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Local speed and privacy trade against operating model downloads, compute sizing, and your own diarisation/alignment.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:whisperx", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "WhisperX builds its transcription pipeline on faster-whisper models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepgram", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-hosted local transcription instead of Deepgram's hosted speech API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:ctranslate2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound", "model_weight_storage"]
  trust_notes: "Pin package and model revisions, download weights from trusted sources, and keep raw audio inside your boundary by default."
evidence:
  - {"id": "ev-001", "claim": "The SYSTRAN/faster-whisper repository is MIT licensed and describes a faster Whisper transcription implementation.", "source_url": "https://github.com/SYSTRAN/faster-whisper", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The faster-whisper README documents CTranslate2 models, compute types, and the transcribe API.", "source_url": "https://github.com/SYSTRAN/faster-whisper#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official SYSTRAN/faster-whisper release v1.2.1 confirms version 1.2.1 of faster-whisper.", source_url: "https://github.com/SYSTRAN/faster-whisper/releases/tag/v1.2.1", source_tier: "tier1_official_primary", version_scope: "1.2.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official SYSTRAN/faster-whisper releases page publishes the release history used for tracked majors of faster-whisper.", source_url: "https://github.com/SYSTRAN/faster-whisper/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official SYSTRAN/faster-whisper release v1.2.1 confirms version 1.2.1 of faster-whisper.", source_url: "https://github.com/SYSTRAN/faster-whisper/releases/tag/v1.2.1", source_tier: "tier1_official_primary", version_scope: "1.2.1", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official SYSTRAN/faster-whisper requirements.txt lists ctranslate2 among the runtime dependencies of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SYSTRAN/faster-whisper requirements.txt lists huggingface_hub among the runtime dependencies of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official SYSTRAN/faster-whisper requirements.txt lists tokenizers among the runtime dependencies of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official SYSTRAN/faster-whisper requirements.txt lists onnxruntime among the runtime dependencies of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official SYSTRAN/faster-whisper requirements.txt lists av among the runtime dependencies of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official SYSTRAN/faster-whisper requirements.txt lists tqdm among the runtime dependencies of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official SYSTRAN/faster-whisper requirements.conversion.txt lists transformers for the conversion extra of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/requirements.conversion.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official SYSTRAN/faster-whisper setup.py lists pytest among the dev extras of faster-whisper."
    source_url: "https://github.com/SYSTRAN/faster-whisper/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Model size, compute_type, and device choices change speed/accuracy materially; benchmark per hardware and language."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "faster-whisper"
  install_command: "pip install faster-whisper"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with CTranslate2 (and CUDA libraries for GPU); model weights download on first use"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# faster-whisper

## Overview
faster-whisper reimplements OpenAI's Whisper speech recognition on the CTranslate2 inference engine, delivering substantially faster transcription with int8/float16 compute types and optional voice-activity filtering. It runs entirely locally, making it the default self-hosted STT substrate that higher-level tools (such as WhisperX) build on.

## When to use
- You need fast offline/local speech-to-text in Python without a cloud STT bill per minute.
- You are transcribing calls, meetings, or media inside your own infrastructure.

## When to avoid
- You need word-level speaker diarisation out of the box; WhisperX layers alignment/diarisation on top.
- You need managed streaming STT APIs with SLAs; Deepgram fits that operating model.

## Installation and setup
Install the package; model weights download from the Hub on first use (pin revisions for production):
```bash
pip install faster-whisper
```

## Configuration and usage
Transcribe a file locally and iterate over segments:
```python
from faster_whisper import WhisperModel

model = WhisperModel("base", device="cpu", compute_type="int8")
segments, info = model.transcribe("meeting.wav", beam_size=5)
for seg in segments:
    print(f"[{seg.start:.2f} -> {seg.end:.2f}] {seg.text}")
```

## Limitations and trade-offs
- No built-in diarisation or forced alignment; those layers come from WhisperX or custom code.
- Accuracy/speed vary strongly by model size, language, and compute_type on your hardware.

## Security and trust
- Audio never leaves your machine by default; keep downloads pinned and caches access-controlled.
- Treat transcripts as sensitive: encrypt stored audio/text and scope retention accordingly.

## Version notes
- Releases are versioned on GitHub/PyPI; pin faster-whisper with ctranslate2 and the exact Whisper checkpoint revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The SYSTRAN/faster-whisper repository is MIT licensed and | https://github.com/SYSTRAN/faster-whisper | 2026-12-11 |
| `ev-002` | The faster-whisper README documents CTranslate2 models, compute types, and the transcribe API. | https://github.com/SYSTRAN/faster-whisper#readme | 2026-12-11 |

**Unknowns:** Model size, compute_type, and device choices change speed/accuracy materially; benchmark per hardware and language. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
