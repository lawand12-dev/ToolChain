---
schema_version: "2.0.0"
id: "tech:librosa"
record_revision: 1
kind: "library"
name: "librosa"
aliases: ["librosa"]
summary: "Python library for audio and music signal processing: loading, resampling, spectrograms, chroma, MFCCs, and tempo features on NumPy/SciPy."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "cross-platform", "analytics", "local-inference"]
maintainer:
  name: "Librosa Developers"
  type: "community"
  url: "https://librosa.org"
external_ids:
  github_repo: "librosa/librosa"
  pypi_package: "librosa"
  purl: "pkg:pypi/librosa"
links:
  official_site: "https://librosa.org"
  documentation: "https://librosa.org/doc/main/"
  repository: "https://github.com/librosa/librosa"
  changelog: "https://github.com/librosa/librosa/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "ISC"
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Open-source library free to run locally; verify the LICENSE file in the pinned release before redistribution."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "The default Python audio-feature toolbox (load/display/spectrogram/MFCC/chroma/beat) feeding most NumPy/PyTorch audio pipelines."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2013-12-14"
    - major: '1'
      status: current
      released_at: "2026-08-11"
fit:
  use_when:
    - {"statement": "You need audio loading/resampling and classic features (mel spectrogram, MFCC, chroma, tempo) for ML pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are prototyping music/speech analysis in Python on NumPy/SciPy arrays.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need in-graph PyTorch audio transforms on GPU tensors; torchaudio targets that execution model.", "evidence_ids": ["ev-002"]}
    - {"statement": "You need production speech recognition/synthesis models; librosa is feature extraction, not an ASR/TTS model.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Mature, readable NumPy audio features trade against CPU-bound processing and optional ffmpeg/soundfile dependencies.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:numpy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "librosa signals and features are NumPy arrays throughout its API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scipy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "librosa builds filtering/spectral routines on SciPy and soundfile backends.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "librosa features are converted to tensors for downstream PyTorch speech/music models.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:decorator
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Audio files stay local; treat media decoding as untrusted-input parsing, pin librosa with NumPy/SciPy wheels, and verify the release LICENSE."
evidence:
  - {"id": "ev-001", "claim": "The librosa/librosa repository presents librosa as a Python library for audio and music signal processing built on NumPy and SciPy.", "source_url": "https://github.com/librosa/librosa", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "librosa documentation covers loading/resampling audio, spectrograms, MFCC/chroma features, tempo, and display helpers.", "source_url": "https://librosa.org/doc/main/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms librosa latest stable version 1.0.1 and license ISC (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/librosa/json","source_tier":"tier2_registry_advisory","version_scope":"1.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:librosa: versions.tracked_majors (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:librosa: PyPI requires_dist of librosa@1.0.1: numba>=0.61.0 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:librosa: PyPI requires_dist of librosa@1.0.1: numpy>=2.1.0 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:librosa: PyPI requires_dist of librosa@1.0.1: scipy>=1.15.0 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:librosa: PyPI requires_dist of librosa@1.0.1: scikit-learn>=1.6.0 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:librosa: PyPI requires_dist of librosa@1.0.1: joblib>=1.2.0 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:decorator for tech:librosa: PyPI requires_dist of librosa@1.0.1: decorator>=5.2.1 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:librosa: PyPI requires_dist of librosa@1.0.1: msgpack>=1.0.5 (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:librosa: PyPI requires_dist of librosa@1.0.1: matplotlib>=3.10.0; extra == "display" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:librosa: PyPI requires_dist of librosa@1.0.1: packaging>=23.2; extra == "tests" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:librosa: PyPI requires_dist of librosa@1.0.1: pytest>=9.0.0; extra == "tests" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:librosa: PyPI requires_dist of librosa@1.0.1: pytest-cov>=6.0.0; extra == "tests" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:librosa: PyPI requires_dist of librosa@1.0.1: coverage>=7.6.0; extra == "tests" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:librosa: PyPI requires_dist of librosa@1.0.1: sphinx>=8.1.0; extra == "docs" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:librosa: PyPI requires_dist of librosa@1.0.1: ipython>=7.0; extra == "docs" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:librosa: PyPI requires_dist of librosa@1.0.1: pandas>=2.0.0; extra == "docs" (source: https://pypi.org/pypi/librosa/json).'
    source_url: https://pypi.org/pypi/librosa/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact SPDX licence is not asserted in this record; verify the LICENSE file shipped with the pinned librosa release before redistribution."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "librosa"
  install_command: "pip install librosa"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with NumPy, SciPy, and soundfile; some formats need ffmpeg available for decoding"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# librosa

## Overview
librosa is the standard Python toolbox for audio and music signal processing: loading and resampling audio, STFT/mel spectrograms, MFCCs, chroma, spectral contrast, beat/tempo estimation, and display utilities, all as NumPy arrays on top of SciPy/soundfile. Most Python speech/music ML pipelines either use librosa features directly or mirror them in a tensor framework.

## When to use
- You need audio loading/resampling and classic features (mel spectrogram, MFCC, chroma, tempo) for ML pipelines.
- You are prototyping music/speech analysis in Python on NumPy/SciPy arrays.

## When to avoid
- You need in-graph PyTorch audio transforms on GPU tensors; torchaudio targets that execution model.
- You need production speech recognition/synthesis models; librosa is feature extraction, not an ASR/TTS model.

## Installation and setup
Install the PyPI wheel (install ffmpeg separately only if your formats need it):
```bash
pip install librosa
```

## Configuration and usage
Load audio at a fixed sample rate and compute MFCC features:
```python
import librosa

y, sr = librosa.load("audio.wav", sr=22050)
mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
print(mfcc.shape)  # (13, frames)
```

## Limitations and trade-offs
- CPU/NumPy-bound: very long files or dataset-scale feature extraction need chunking, caching, or a tensor-native alternative.
- Decoding depends on soundfile/ffmpeg availability per format, which varies across deployment images.

## Security and trust
- Decode untrusted media defensively (size/duration caps); librosa is parser code running in your process.
- Verify the pinned release's LICENSE file in-place; this record deliberately does not assert an SPDX identifier.

## Version notes
- Releases are versioned on GitHub/PyPI; pin librosa with NumPy/SciPy/soundfile as one tested set.
- Default parameters (e.g. centering, normalization) have changed across majors — snapshot feature shapes/statistics on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The librosa/librosa repository presents librosa as a Python library for audio and music signal processing built on NumPy and SciPy. | https://github.com/librosa/librosa | 2026-12-11 |
| `ev-002` | librosa documentation | https://librosa.org/doc/main/ | 2026-12-11 |

**Unknowns:** Exact SPDX licence is not asserted in this record; verify the LICENSE file shipped with the pinned librosa release before redistribution. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
