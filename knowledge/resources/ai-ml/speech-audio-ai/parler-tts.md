---
schema_version: "2.0.0"
id: "tech:parler-tts"
record_revision: 1
kind: "library"
name: "Parler-TTS"
aliases: ["Parler TTS"]
summary: "Apache-2.0 Hugging Face text-to-speech library generating expressive, description-controlled speech locally."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "gpu-inference"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  github_repo: "huggingface/parler-tts"
  pypi_package: "parler-tts"
  purl: "pkg:pypi/parler-tts"
links:
  official_site: "https://huggingface.co/docs/transformers/main/model_doc/parler_tts"
  documentation: null
  repository: "https://github.com/huggingface/parler-tts"
  changelog: "https://github.com/huggingface/parler-tts/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to self-host; individual checkpoints carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Description-conditioned TTS (Parler-TTS mini/large) built on Descript Audio Codec; pin checkpoint revision."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.2.3"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2025-01-09"}]
fit:
  use_when:
    - {"statement": "You want local TTS steered by natural-language voice descriptions (pitch, pace, accent, style).", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a Hugging Face/Transformers-native speech synthesis model to fine-tune or embed.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need the lightest CPU TTS; Piper/Kokoro-class small models fit embedded budgets better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot review per-checkpoint data/licence terms for expressive-voice generation.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Expressive description control trades against heavier GPU generation and checkpoint-term review.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:kokoro", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Local TTS alternative trading preset voices for description-controlled expressive speech.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:piper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lightweight local TTS alternative with a smaller runtime footprint.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin checkpoint revisions, load safetensors where available, and respect consent/licence rules for generated voices."
evidence:
  - {"id": "ev-001", "claim": "The huggingface/parler-tts repository is Apache-2.0 licensed and presents Parler-TTS for text-to-speech.", "source_url": "https://github.com/huggingface/parler-tts", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face documentation describes Parler-TTS models conditioned on text descriptions of the voice.", "source_url": "https://huggingface.co/docs/transformers/main/model_doc/parler_tts", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms parler-tts latest stable version 0.2.3 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/parler-tts/json","source_tier":"tier2_registry_advisory","version_scope":"0.2.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/parler-tts/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:parler-tts: PyPI requires_dist of parler-tts@0.2.3: transformers<=4.46.1,>=4.46.1 (source: https://pypi.org/pypi/parler-tts/json).'
    source_url: https://pypi.org/pypi/parler-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:parler-tts: PyPI requires_dist of parler-tts@0.2.3: torch (source: https://pypi.org/pypi/parler-tts/json).'
    source_url: https://pypi.org/pypi/parler-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:parler-tts: PyPI requires_dist of parler-tts@0.2.3: protobuf>=4.0.0 (source: https://pypi.org/pypi/parler-tts/json).'
    source_url: https://pypi.org/pypi/parler-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:parler-tts: PyPI requires_dist of parler-tts@0.2.3: ruff<=0.0.259,>=0.0.241; extra == "dev" (source: https://pypi.org/pypi/parler-tts/json).'
    source_url: https://pypi.org/pypi/parler-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:parler-tts: PyPI requires_dist of parler-tts@0.2.3: accelerate; extra == "train" (source: https://pypi.org/pypi/parler-tts/json).'
    source_url: https://pypi.org/pypi/parler-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:parler-tts: PyPI requires_dist of parler-tts@0.2.3: datasets[audio]>=2.14.5; extra == "train" (source: https://pypi.org/pypi/parler-tts/json).'
    source_url: https://pypi.org/pypi/parler-tts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Checkpoint sizes, description conditioning, and DAC codec pairing vary by release; pin parler-tts with the checkpoint."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "parler-tts"
  install_command: "pip install parler-tts"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with torch/transformers (GPU recommended) for DAC-based generation"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Parler-TTS

## Overview
Parler-TTS is Hugging Face's open text-to-speech library generating expressive speech conditioned on natural-language descriptions of the desired voice — pitch, speaking rate, accent, and style — rather than fixed speaker IDs. Models (mini/large) run locally through Transformers-style APIs and decode audio with the Descript Audio Codec.

## When to use
- You want local TTS steered by natural-language voice descriptions (pitch, pace, accent, style).
- You need a Hugging Face/Transformers-native speech synthesis model to fine-tune or embed.

## When to avoid
- You need the lightest CPU TTS; Piper/Kokoro-class small models fit embedded budgets better.
- You cannot review per-checkpoint data/licence terms for expressive-voice generation.

## Installation and setup
Install the parler-tts wheel with its ML stack:
```bash
pip install parler-tts torch transformers
```

## Configuration and usage
Generate speech from a prompt plus a voice description (pin the checkpoint):
```python
import torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer

model = ParlerTTSForConditionalGeneration.from_pretrained("pinned-model-id").to("cuda")
tok = AutoTokenizer.from_pretrained("pinned-model-id")
description = "A calm female voice with a slight British accent, speaking slowly."
input_ids = tok(description, return_tensors="pt").to("cuda")
prompt = tok("Hello from Parler.", return_tensors="pt").to("cuda")
print(model.generate(input_ids=input_ids, prompt_input_ids=prompt["input_ids"]).shape)
```

## Limitations and trade-offs
- Heavier than small preset-voice TTS: GPU generation and DAC decoding dominate latency/memory.
- Description control is probabilistic; exact delivery needs prompt tuning and listening checks.

## Security and trust
- Load only pinned safetensors checkpoints with reviewed terms; generated voices carry consent obligations.
- Treat prompt/description text as local input; keep any private text out of shared generation jobs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin parler-tts with torch/transformers and the checkpoint revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Parler-TTS repository | https://github.com/huggingface/parler-tts | 2026-12-11 |
| `ev-002` | Parler-TTS Transformers docs | https://huggingface.co/docs/transformers/main/model_doc/parler_tts | 2026-12-11 |

**Unknowns:** Checkpoint sizes, description conditioning, and DAC codec pairing vary by release; pin parler-tts with the checkpoint. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
