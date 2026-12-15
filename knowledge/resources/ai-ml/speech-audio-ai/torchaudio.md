---
schema_version: "2.0.0"
id: "tech:torchaudio"
record_revision: 2
kind: "library"
name: "torchaudio"
aliases: ["TorchAudio"]
summary: "BSD-3-Clause audio I/O and transforms library for PyTorch: codecs, resampling, waveforms, and spectrogram/feature transforms in-graph."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "cross-platform"]
maintainer:
  name: "PyTorch"
  type: "foundation"
  url: "https://pytorch.org"
external_ids:
  github_repo: "pytorch/audio"
  pypi_package: "torchaudio"
  purl: "pkg:pypi/torchaudio"
links:
  official_site: null
  documentation: "https://docs.pytorch.org/audio/stable/"
  repository: "https://github.com/pytorch/audio"
  changelog: "https://github.com/pytorch/audio/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library free to use with PyTorch; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "PyTorch-native audio layer (torchaudio.load, transforms, functional resample) versioned in lockstep with PyTorch releases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.11.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-08-08"
    - major: '2'
      status: current
      released_at: "2023-03-15"
fit:
  use_when:
    - {"statement": "You build PyTorch speech/audio models and need loading, resampling, and spectrogram/mel transforms inside the tensor graph.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want audio preprocessing that runs on the same device/dtype as your model without NumPy round-trips.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your pipeline is NumPy-first or offline feature extraction; librosa is the simpler CPU tool there.", "evidence_ids": ["ev-002"]}
    - {"statement": "You cannot pin a matching torch+torchaudio version pair from the same release train.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "In-graph, device-native audio transforms trade against strict torch/torchaudio version lockstep and codec backend differences.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "torchaudio releases are version-matched to PyTorch and operate on torch tensors.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:whisper", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "torchaudio loading/resampling commonly prepares waveforms for Whisper-class ASR models.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:librosa"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Python audio libraries; torchaudio provides PyTorch-native tensor transforms and pipelines, while librosa provides general audio and music signal-processing algorithms for music information retrieval."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "gpu_compute"]
  trust_notes: "Pin torch and torchaudio from the same release train, treat audio decoding as untrusted-input parsing, and verify codec backend availability in your image."
evidence:
  - {"id": "ev-001", "claim": "The pytorch/audio repository is BSD-3-Clause licensed and presents torchaudio as the PyTorch audio library for I/O and transforms.", "source_url": "https://github.com/pytorch/audio", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "torchaudio documentation covers load/save, resampling, transforms (MelSpectrogram etc.), and pipelines for PyTorch audio workflows.", "source_url": "https://docs.pytorch.org/audio/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official pytorch/audio release tag v2.11.1 confirms latest stable version 2.11.1.", source_url: "https://github.com/pytorch/audio/releases/tag/v2.11.1", source_tier: "tier1_official_primary", version_scope: "2.11.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pytorch/audio releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/pytorch/audio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official librosa documentation describes librosa as a Python library for audio and music signal processing."
    source_url: "https://librosa.org/doc/latest/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Codec backends (sox/ffmpeg/soundfile availability) and transform defaults vary by build; pin torch+torchaudio together and test load paths in your image."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "torchaudio"
  install_command: "pip install torchaudio"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with the matching PyTorch build/CUDA from the same release train; pin torch and torchaudio together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# torchaudio

## Overview
torchaudio is the PyTorch ecosystem's audio library: waveform loading/saving through codec backends, resampling, and a rich set of tensor transforms (spectrograms, mel features, filtering, augmentation) that run in-graph on CPU or GPU. Releases are version-matched to PyTorch, making it the natural preprocessing layer for PyTorch speech and music models.

## When to use
- You build PyTorch speech/audio models and need loading, resampling, and spectrogram/mel transforms inside the tensor graph.
- You want audio preprocessing that runs on the same device/dtype as your model without NumPy round-trips.

## When to avoid
- Your pipeline is NumPy-first or offline feature extraction; librosa is the simpler CPU tool there.
- You cannot pin a matching torch+torchaudio version pair from the same release train.

## Installation and setup
Install torchaudio from the same index/release train as your PyTorch build:
```bash
pip install torchaudio
```

## Configuration and usage
Load a waveform and compute a mel spectrogram as tensors:
```python
import torchaudio

waveform, sample_rate = torchaudio.load("speech.wav")
mel = torchaudio.transforms.MelSpectrogram(sample_rate=sample_rate)(waveform)
print(waveform.shape, mel.shape)
```

## Limitations and trade-offs
- Version lockstep is strict: torchaudio must match your PyTorch release, which constrains upgrade order.
- Codec support depends on the installed backend (FFmpeg/soundfile/SoX), so load behaviour can differ between environments.

## Security and trust
- Decode untrusted audio with the same care as any parser; cap file sizes/durations at ingestion boundaries.
- Pin torch+torchaudio wheels from the official index and record the backend available in each deployment image.

## Version notes
- Releases follow PyTorch versioning on GitHub/PyPI; always pin the pair together.
- Transform defaults (window, normalization) evolve — snapshot feature statistics for trained models on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pytorch/audio repository is BSD-3-Clause licensed and | https://github.com/pytorch/audio | 2026-12-11 |
| `ev-002` | torchaudio documentation | https://docs.pytorch.org/audio/stable/ | 2026-12-11 |

**Unknowns:** Codec backends (sox/ffmpeg/soundfile availability) and transform defaults vary by build; pin torch+torchaudio together and test load paths in your image. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
