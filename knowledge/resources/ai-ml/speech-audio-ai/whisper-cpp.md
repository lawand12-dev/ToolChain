---
schema_version: "2.0.0"
id: "tech:whisper-cpp"
record_revision: 2
kind: "library"
name: "whisper.cpp"
aliases: ["whisper-cpp"]
summary: "MIT C/C++ port of OpenAI Whisper inference running speech recognition locally on CPU and GPU backends."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "local-inference", "self-hosted", "cross-platform", "systems-programming"]
maintainer:
  name: "ggml-org Contributors"
  type: "community"
  url: "https://github.com/ggml-org/whisper.cpp"
external_ids:
  github_repo: "ggml-org/whisper.cpp"
  purl: "pkg:github/ggml-org/whisper.cpp"
links:
  official_site: null
  documentation: "https://github.com/ggml-org/whisper.cpp/blob/HEAD/README.md"
  repository: "https://github.com/ggml-org/whisper.cpp"
  changelog: "https://github.com/ggml-org/whisper.cpp/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source C/C++ library free to self-host; you supply hardware and model files."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Inference-only C/C++ implementation of Whisper (quantized GGML models) with CLI, server, and bindings for many platforms."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.6"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2022-12-17"
fit:
  use_when:
    - {"statement": "You need fast local Whisper speech-to-text/translation in C/C++ or embedded targets without the Python reference stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want quantized GGML Whisper models on CPU, Apple Silicon, or GPU backends including an HTTP server example.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need the reference Python API, training/fine-tuning, or PyTorch checkpoint tooling; use OpenAI Whisper.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need word-level alignment or diarisation out of the box; WhisperX layers those capabilities on Whisper models.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Portable quantized C/C++ inference trades against build/backend flag management and C API ergonomics versus Python runtimes.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C/C++ inference-only port of the same Whisper checkpoints versus OpenAI's Python reference implementation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:faster-whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "whisper.cpp GGML inference versus faster-whisper CTranslate2 optimized local serving.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:whisperx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "whisper.cpp provides C/C++ inference for Whisper models while WhisperX adds word-level timestamps and diarisation on Whisper models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin the whisper.cpp tag and model file hash, keep audio local where privacy matters, and treat transcripts as sensitive data."
evidence:
  - {"id": "ev-001", "claim": "The ggml-org/whisper.cpp repository is MIT licensed and presents whisper.cpp as a C/C++ Whisper inference implementation.", "source_url": "https://github.com/ggml-org/whisper.cpp", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The whisper.cpp README documents building the project, downloading GGML models, and running transcription CLI/server examples.", "source_url": "https://github.com/ggml-org/whisper.cpp#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official ggml-org/whisper.cpp release v1.9.6 confirms latest stable version 1.9.6.","source_url":"https://github.com/ggml-org/whisper.cpp/releases/tag/v1.9.6","source_tier":"tier1_official_primary","version_scope":"1.9.6","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official ggml-org/whisper.cpp releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/ggml-org/whisper.cpp/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Backend flags (CUDA, Metal, Vulkan, CoreML), model quantisation, and language support vary by tag and model; pin one tag and benchmark your audio."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "CMake"
  package_name: "whisper.cpp"
  install_command: "git clone https://github.com/ggml-org/whisper.cpp"
  module_formats: ["c_library", "cli"]
  runtime_requirements: "C/C++ toolchain with CMake; optional CUDA, Metal, Vulkan, or CoreML backends enabled at build time"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# whisper.cpp

## Overview
whisper.cpp is an MIT-licensed C/C++ implementation of OpenAI Whisper inference (ggml-org), running quantized GGML models locally. It targets CPU, Apple Silicon, and GPU/NPU backends, ships CLI and HTTP server examples plus a C-style API, and is a common embedding path for offline speech-to-text in native apps.

## When to use
- You need fast local Whisper speech-to-text/translation in C/C++ or embedded targets without the Python reference stack.
- You want quantized GGML Whisper models on CPU, Apple Silicon, or GPU backends including an HTTP server example.

## When to avoid
- You need the reference Python API, training/fine-tuning, or PyTorch checkpoint tooling; use OpenAI Whisper.
- You need word-level alignment or diarisation out of the box; WhisperX layers those capabilities on Whisper models.

## Installation and setup
Clone, build, and download a GGML model for your checkpoint:
```bash
git clone https://github.com/ggml-org/whisper.cpp
cd whisper.cpp
cmake -B build
cmake --build build
./models/download-ggml-model.sh base.en
```

## Configuration and usage
Transcribe a WAV file with the CLI (substitute your downloaded model file):
```bash
./build/bin/whisper-cli -m models/ggml-base.en.bin -f meeting.wav
```

## Limitations and trade-offs
- Inference only: no training, and model conversion/quantisation are separate steps from the upstream checkpoints.
- Backend support and flags differ per platform and tag, so performance must be re-benchmarked after upgrades.

## Security and trust
- Only load GGML model files from trusted sources and verify hashes; parsers are native code on your host.
- Keep audio and transcripts local when speech content is sensitive, and bind the example server to localhost unless authenticated.

## Version notes
- Releases are tagged on GitHub; pin one whisper.cpp tag with its GGML model file and backend flags as a tested bundle.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | whisper.cpp repository | https://github.com/ggml-org/whisper.cpp | 2026-12-11 |
| `ev-002` | whisper.cpp README | https://github.com/ggml-org/whisper.cpp#readme | 2026-12-11 |

**Unknowns:** Backend flags (CUDA, Metal, Vulkan, CoreML), model quantisation, and language support vary by tag and model; pin one tag and benchmark your audio. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
