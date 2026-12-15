---
schema_version: "2.0.0"
id: "tech:sherpa-onnx"
record_revision: 2
kind: "library"
name: "sherpa-onnx"
aliases: ["sherpa-onnx"]
summary: "Apache-2.0 ONNX Runtime speech toolkit for offline ASR, TTS, diarisation, and enhancement across many platforms."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "local-inference", "self-hosted", "cross-platform", "embedded"]
maintainer:
  name: "k2-fsa Contributors"
  type: "community"
  url: "https://github.com/k2-fsa/sherpa-onnx"
external_ids:
  github_repo: "k2-fsa/sherpa-onnx"
  pypi_package: "sherpa-onnx"
  purl: "pkg:pypi/sherpa-onnx"
links:
  official_site: "https://k2-fsa.github.io/sherpa/onnx/"
  documentation: https://k2-fsa.github.io/sherpa/onnx/index.html
  repository: "https://github.com/k2-fsa/sherpa-onnx"
  changelog: "https://github.com/k2-fsa/sherpa-onnx/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to self-host via PyPI wheels or source builds; model files carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["C++", "Python", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Offline/streaming speech recognition, synthesis, diarisation, and audio tagging built on ONNX Runtime, APIs in many languages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.4"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2023-11-21"
    - major: '2'
      status: current
      released_at: "2026-10-23"
fit:
  use_when:
    - {"statement": "You need offline or streaming ASR/TTS/diarisation on desktop, mobile, web, or embedded targets via ONNX models.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want one toolkit with Python and C++ APIs covering recognition, synthesis, and audio enhancement tasks.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need reference Whisper checkpoints in PyTorch; OpenAI Whisper is the upstream implementation.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a hosted speech API with managed scaling; sherpa-onnx is a local/embedded library.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Broad offline ONNX speech coverage and many language APIs trade against per-model export formats and pinned model files per task.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:onnx-runtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "sherpa-onnx runs its speech models on ONNX Runtime execution providers.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Multi-model ONNX speech toolkit versus OpenAI's Python Whisper reference package and checkpoints.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The sherpa-onnx Python package installs with pip and is imported from Python 3."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin sherpa-onnx and each ONNX model file together, verify model provenance, and keep audio local when privacy matters."
evidence:
  - {"id": "ev-001", "claim": "The k2-fsa/sherpa-onnx repository is Apache-2.0 licensed and presents sherpa-onnx as an ONNX Runtime speech toolkit installable via PyPI.", "source_url": "https://github.com/k2-fsa/sherpa-onnx", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "sherpa-onnx documentation covers pip installation and offline/streaming ASR and TTS usage with ONNX models.", "source_url": "https://k2-fsa.github.io/sherpa/onnx/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official k2-fsa/sherpa-onnx release v2.0.4 confirms latest stable version 2.0.4 (accessed 2026-12-12).", source_url: "https://github.com/k2-fsa/sherpa-onnx/releases/tag/v2.0.4", source_tier: "tier1_official_primary", version_scope: "2.0.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official k2-fsa/sherpa-onnx releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/k2-fsa/sherpa-onnx/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official k2-fsa/sherpa-onnx repository presents sherpa-onnx as an ONNX Runtime-based speech toolkit."
    source_url: "https://github.com/k2-fsa/sherpa-onnx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sherpa-onnx Python installation documentation instructs pip install sherpa-onnx and verifying the install with python3."
    source_url: "https://k2-fsa.github.io/sherpa/onnx/python/install.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Supported model families, export formats, and per-language APIs vary by release; pin sherpa-onnx with the exact ONNX model exports you benchmark."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "sherpa-onnx"
  install_command: "pip install sherpa-onnx"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python wheel installs with bundled ONNX Runtime; native builds need a C++ toolchain and CMake"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# sherpa-onnx

## Overview
sherpa-onnx is an Apache-2.0 speech toolkit (k2-fsa) built on ONNX Runtime. It supports offline and streaming automatic speech recognition with many model families, plus text-to-speech, speaker diarisation, and audio enhancement/tagging. APIs exist in Python and C++ (among others) for desktop, mobile, web, and embedded deployment.

## When to use
- You need offline or streaming ASR/TTS/diarisation on desktop, mobile, web, or embedded targets via ONNX models.
- You want one toolkit with Python and C++ APIs covering recognition, synthesis, and audio enhancement tasks.

## When to avoid
- You only need reference Whisper checkpoints in PyTorch; OpenAI Whisper is the upstream implementation.
- You want a hosted speech API with managed scaling; sherpa-onnx is a local/embedded library.

## Installation and setup
Install the Python wheel for your platform, then download a pinned ONNX model export:
```bash
pip install sherpa-onnx
```

## Configuration and usage
Build an offline recognizer from a pinned Paraformer ONNX export and tokens file:
```python
import sherpa_onnx

recognizer = sherpa_onnx.OfflineRecognizer.from_paraformer(
    paraformer="./sherpa-onnx-paraformer-zh-2023-03-28/model.int8.onnx",
    tokens="./sherpa-onnx-paraformer-zh-2023-03-28/tokens.txt",
    num_threads=4,
)
print(recognizer)
```

## Limitations and trade-offs
- Each task needs its own exported ONNX model and tokens/config; model choice drives accuracy and footprint.
- Streaming, offline, TTS, and diarisation use different recognizer/generator classes, so APIs are not interchangeable.

## Security and trust
- Verify ONNX model files and tokens from trusted publishers before loading them into native code.
- Keep recordings local where required; sherpa-onnx wheels still execute native inference code on your host.

## Version notes
- Releases ship wheels and source builds on GitHub/PyPI; pin sherpa-onnx, ONNX Runtime provider, and model exports as one bundle.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | sherpa-onnx repository | https://github.com/k2-fsa/sherpa-onnx | 2026-12-11 |
| `ev-002` | sherpa-onnx documentation | https://k2-fsa.github.io/sherpa/onnx/ | 2026-12-11 |

**Unknowns:** Supported model families, export formats, and per-language APIs vary by release; pin sherpa-onnx with the exact ONNX model exports you benchmark. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
