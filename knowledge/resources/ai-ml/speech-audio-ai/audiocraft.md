---
schema_version: "2.0.0"
id: "tech:audiocraft"
record_revision: 1
kind: "library"
name: "AudioCraft"
aliases: ["MusicGen"]
summary: "MIT Meta Python library for audio generation (MusicGen, AudioGen, EnCodec) from text prompts, runnable locally."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted", "gpu-inference"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://ai.meta.com"
external_ids:
  context7_id: "/facebookresearch/audiocraft"
  github_repo: "facebookresearch/audiocraft"
  pypi_package: "audiocraft"
  purl: "pkg:pypi/audiocraft"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/facebookresearch/audiocraft"
  changelog: "https://github.com/facebookresearch/audiocraft/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to self-host; individual model weights carry their own terms, GPU is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference generation library for MusicGen/AudioGen/EnCodec checkpoints; pin model and library revisions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2023-09-07"}]
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2023-09-07"}]
fit:
  use_when:
    - {"statement": "You need text-to-music or text-to-audio generation running locally with Meta's reference models.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want EnCodec-based audio tokenization/compression inside your own PyTorch pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need speech-to-text or TTS; Whisper/Kokoro-class models cover those tasks instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot run GPU generation locally; use a hosted audio-generation API instead.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Reference-quality local audio generation trades against GPU cost and per-checkpoint licence review.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "AudioCraft models are also exposed through the Transformers ecosystem for some pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:whisper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Speech-audio alternative across generation vs recognition tasks in the same stack.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin checkpoint revisions and review each model's licence; treat prompts/audio files as untrusted local inputs."
evidence:
  - {"id": "ev-001", "claim": "The facebookresearch/audiocraft repository is MIT licensed and presents AudioCraft for audio generation.", "source_url": "https://github.com/facebookresearch/audiocraft", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The AudioCraft README documents generating audio with MusicGen/AudioGen models from text prompts.", "source_url": "https://github.com/facebookresearch/audiocraft#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms audiocraft latest stable version 1.3.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/audiocraft/json","source_tier":"tier2_registry_advisory","version_scope":"1.3.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/audiocraft/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/audiocraft/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Checkpoint sizes, licences, and generation APIs vary by model (MusicGen/AudioGen/EnCodec); pin audiocraft with the checkpoint."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "audiocraft"
  install_command: "pip install audiocraft"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch (GPU recommended) and audio dependencies from the wheel"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# AudioCraft

## Overview
AudioCraft is Meta's open-source Python library for audio generation: MusicGen for text-to-music, AudioGen for text-to-sound effects, and the EnCodec neural codec underneath. Models generate locally from text prompts (and optional melody conditioning), giving teams a reference implementation instead of a black-box hosted audio API.

## When to use
- You need text-to-music or text-to-audio generation running locally with Meta's reference models.
- You want EnCodec-based audio tokenization/compression inside your own PyTorch pipeline.

## When to avoid
- You need speech-to-text or TTS; Whisper/Kokoro-class models cover those tasks instead.
- You cannot run GPU generation locally; use a hosted audio-generation API instead.

## Installation and setup
Install the PyPI wheel with PyTorch available:
```bash
pip install audiocraft
```

## Configuration and usage
Generate a short music clip from a text prompt:
```python
from audiocraft.models import MusicGen

model = MusicGen.get_pretrained("facebook/musicgen-small")
model.set_generation_params(duration=8)
wav = model.generate(["lo-fi piano loop with soft drums"])
print(wav.shape)
```

## Limitations and trade-offs
- Generation is GPU-hungry and slower than hosted APIs at volume; batching/quantization is on you.
- Library MIT terms do not settle every checkpoint's licence; review MusicGen/AudioGen weights separately.

## Security and trust
- Download checkpoints only at pinned revisions from official Meta/Hugging Face sources.
- Treat prompts and conditioning audio as untrusted input in local generation jobs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin audiocraft with torch and the exact checkpoint you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AudioCraft repository | https://github.com/facebookresearch/audiocraft | 2026-12-11 |
| `ev-002` | AudioCraft README | https://github.com/facebookresearch/audiocraft#readme | 2026-12-11 |

**Unknowns:** Checkpoint sizes, licences, and generation APIs vary by model (MusicGen/AudioGen/EnCodec); pin audiocraft with the checkpoint. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
