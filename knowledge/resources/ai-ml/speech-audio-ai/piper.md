---
schema_version: "2.0.0"
id: "tech:piper"
record_revision: 1
kind: "developer_tool"
name: "Piper TTS"
aliases: ["Piper", "piper-tts"]
summary: "GPL-3.0 fast offline neural text-to-speech featuring many voices that synthesises speech locally on CPU without cloud services."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["gpl", "open-source", "local-first", "cli-first", "self-hosted"]
maintainer:
  name: "Rhasspy"
  type: "community"
  url: "https://github.com/rhasspy"
external_ids:
  github_repo: "rhasspy/piper"
  pypi_package: "piper-tts"
  purl: "pkg:pypi/piper-tts"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/rhasspy/piper"
  changelog: "https://github.com/rhasspy/piper/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0 open-source tool free for local self-hosting; voice model licences vary per voice."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "CLI-first offline TTS (VITS-based voices) with --model voices across many languages; runs on CPU/Raspberry Pi-class hardware."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.1"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2023-07-27"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need private, offline text-to-speech on CPU-only or embedded hardware with no per-character cloud bill.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are building voice assistants, accessibility features, or local narration with swappable voices.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need hosted ultra-realistic voices, SSML/emotion controls, or multi-speaker studio quality; ElevenLabs fits better.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your licence cannot accept GPL-3.0 obligations for distributed/derived deployments.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Free local synthesis trades against naturalness ceilings, GPL obligations, and per-voice licence/model management.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:elevenlabs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Offline self-hosted TTS instead of ElevenLabs' hosted speech API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lightning
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "model_weight_storage"]
  trust_notes: "Pin the binary/pip build and each voice checkpoint; review GPL-3.0 and per-voice terms before redistributing appliances."
evidence:
  - {"id": "ev-001", "claim": "The rhasspy/piper repository distributes Piper offline neural TTS under the GPL-3.0 licence with downloadable voices.", "source_url": "https://github.com/rhasspy/piper", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Piper release assets provide standalone builds and voice models for local CPU synthesis.", "source_url": "https://github.com/rhasspy/piper/releases", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms piper-tts latest stable version 1.9.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/piper-tts/json","source_tier":"tier2_registry_advisory","version_scope":"1.9.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/piper-tts/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/piper-tts/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:piper: PyPI requires_dist of piper-tts@1.9.1: onnxruntime<2,>=1 (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:piper: PyPI requires_dist of piper-tts@1.9.1: torch<3,>=2.5; extra == "train" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lightning for tech:piper: PyPI requires_dist of piper-tts@1.9.1: lightning<3,>=2; extra == "train" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:onnx for tech:piper: PyPI requires_dist of piper-tts@1.9.1: onnx<2,>=1; extra == "train" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:piper: PyPI requires_dist of piper-tts@1.9.1: cython<4,>=3; extra == "train" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:librosa for tech:piper: PyPI requires_dist of piper-tts@1.9.1: librosa<1; extra == "train" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:piper: PyPI requires_dist of piper-tts@1.9.1: mypy==1.14.0; extra == "dev" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:piper: PyPI requires_dist of piper-tts@1.9.1: pytest==8.3.4; extra == "dev" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:build for tech:piper: PyPI requires_dist of piper-tts@1.9.1: build==1.2.2; extra == "dev" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:piper: PyPI requires_dist of piper-tts@1.9.1: flask<4,>=3; extra == "http" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:piper: PyPI requires_dist of piper-tts@1.9.1: transformers<6,>=4; extra == "zh" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:piper: PyPI requires_dist of piper-tts@1.9.1: pandas<3,>=2; extra == "th" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:piper: PyPI requires_dist of piper-tts@1.9.1: requests<3,>=2; extra == "th" (source: https://pypi.org/pypi/piper-tts/json).'
    source_url: https://pypi.org/pypi/piper-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Maintained lineage (original piper vs piper1-gpl) and voice licensing vary; confirm the exact build and voice you pin."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip install piper-tts", "standalone binary download"]
  primary_workflows: ["offline text-to-speech synthesis", "voice assistant narration", "batch audiobook generation"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Piper TTS

## Overview
Piper is a fast, offline neural text-to-speech system (VITS-family voices) designed to run locally on CPU, including Raspberry Pi-class hardware and voice-assistant appliances. A CLI takes text plus a voice model and writes a wav file, with dozens of community voices across languages and no network dependency at synthesis time.

## When to use
- You need private, offline text-to-speech on CPU-only or embedded hardware with no per-character cloud bill.
- You are building voice assistants, accessibility features, or local narration with swappable voices.

## When to avoid
- You need hosted ultra-realistic voices, SSML/emotion controls, or multi-speaker studio quality; ElevenLabs fits better.
- Your licence cannot accept GPL-3.0 obligations for distributed/derived deployments.

## Installation and setup
Install the pip package or download a standalone binary, plus one voice model:
```bash
pip install piper-tts
```

## Configuration and usage
Synthesise speech from stdin text with a pinned voice:
```bash
echo "Your build is ready." | piper --model en_US-lessac-medium --output_file ready.wav
```

## Limitations and trade-offs
- Voice naturalness and language coverage trail frontier hosted TTS (ElevenLabs-class systems).
- Each voice is a separate checkpoint with its own licence; manage and pin them explicitly.

## Security and trust
- Fully offline synthesis keeps text local; still pin binaries/voices by hash from official releases.
- GPL-3.0 obligations apply to distributed derivatives; record licence evidence for appliances.

## Version notes
- Releases and voice packs are versioned upstream; pin the piper build and voice model together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rhasspy/piper repository distributes Piper offline neural TTS under the GPL-3.0 licence with downloadable voices. | https://github.com/rhasspy/piper | 2026-12-11 |
| `ev-002` | Piper release assets provide standalone builds and voice models for local CPU synthesis. | https://github.com/rhasspy/piper/releases | 2026-12-11 |

**Unknowns:** Maintained lineage (original piper vs piper1-gpl) and voice licensing vary; confirm the exact build and voice you pin. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
