---
schema_version: "2.0.0"
id: "tech:coqui-tts"
record_revision: 1
kind: "library"
name: "Coqui TTS"
aliases: ["Coqui TTS (TTS)"]
summary: "MPL-2.0 community-maintained text-to-speech toolkit (Coqui company shut) with many downloadable and trainable TTS models."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted", "gpu-inference"]
maintainer:
  name: "Coqui Community"
  type: "community"
  url: "https://github.com/coqui-ai"
external_ids:
  github_repo: "coqui-ai/TTS"
  pypi_package: "TTS"
  purl: "pkg:pypi/tts"
links:
  official_site: null
  documentation: "https://tts.readthedocs.io/en/latest/"
  repository: "https://github.com/coqui-ai/TTS"
  changelog: "https://github.com/coqui-ai/TTS/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 code free to self-host; individual model licences vary and are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Original company Coqui shut down; codebase is now community-maintained (coqui-ai/TTS). Pin fork/release and model licence."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.22.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-01-26"
fit:
  use_when:
    - {"statement": "You need local TTS from a broad model zoo (multi-speaker/multi-lingual) via one Python API.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want to train/fine-tune TTS models with the Coqui toolkit recipe code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need vendor support or rapid security fixes; the original company shut down and maintenance is community-led.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot verify each model's licence/voice-consent terms before commercial use.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Broad model zoo and training code trade against community-maintenance risk and per-model licences.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:piper", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Fast local neural TTS alternative with a narrower, deployment-focused runtime.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:parler-tts", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Descriptive-prompt TTS alternative to Coqui's model-zoo approach.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:torchaudio
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:spacy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "gpu_compute"]
  trust_notes: "Pin TTS release and model name/revision together, verify per-model licences, and avoid unvetted community forks."
evidence:
  - {"id": "ev-001", "claim": "The coqui-ai/TTS repository is MPL-2.0 licensed for code and presents the Coqui TTS toolkit.", "source_url": "https://github.com/coqui-ai/TTS", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Coqui TTS documentation covers model zoo usage and training recipes.", "source_url": "https://tts.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms TTS latest stable version 0.22.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/TTS/json","source_tier":"tier2_registry_advisory","version_scope":"0.22.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:coqui-tts: versions.tracked_majors (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: cython >=0.29.30 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: scipy >=1.11.2 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: torch >=2.1 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:torchaudio for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: torchaudio (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:librosa for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: librosa >=0.10.0 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: scikit-learn >=1.3.0 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: tqdm >=4.64.1 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: pyyaml >=6.0 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: fsspec >=2023.6.0 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: aiohttp >=3.8.1 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: packaging >=23.1 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: flask >=2.0.1 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: pandas <2.0,>=1.4 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: matplotlib >=3.7.0 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:nltk for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: nltk (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: transformers >=4.33.0 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:spacy for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: spacy[ja] >=3 (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: numba ==0.55.1 ; python_version < "3.9" (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: numpy ==1.22.0 ; python_version <= "3.10" (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:coqui-tts: PyPI requires_dist of TTS@0.22.0: coverage ; extra == ''all'' (source: https://pypi.org/pypi/TTS/json).'
    source_url: https://pypi.org/pypi/TTS/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Per-model licences (code MPL-2.0 vs model weights/voices) differ; confirm the exact model terms before shipping."
  - "Latest stable version is not asserted here; pin the community release from the official releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "TTS"
  install_command: "pip install TTS"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a compatible torch/torchaudio stack from the pinned release; model downloaded separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Coqui TTS

## Overview
Coqui TTS is a text-to-speech toolkit offering a large zoo of downloadable synthesis/vocoder models plus training recipes behind one Python API. The original company Coqui shut down, so the MPL-2.0 codebase is now community-maintained under coqui-ai/TTS; treat it as maintenance-mode software and verify each model's licence individually.

## When to use
- You need local TTS from a broad model zoo (multi-speaker/multi-lingual) via one Python API.
- You want to train/fine-tune TTS models with the Coqui toolkit recipe code.

## When to avoid
- You need vendor support or rapid security fixes; the original company shut down and maintenance is community-led.
- You cannot verify each model's licence/voice-consent terms before commercial use.

## Installation and setup
Install the PyPI package from a pinned, community-reviewed release:
```bash
pip install TTS
```

## Configuration and usage
Synthesize speech with one pinned model from the model zoo:
```python
from TTS.api import TTS

tts = TTS(model_name="tts_models/en/ljspeech/tacotron2-DDC")  # pin exact model + licence
tts.tts_to_file(text="Hello from Coqui TTS.", file_path="hello.wav")
print("wrote hello.wav")
```

## Limitations and trade-offs
- Community maintenance means slower fixes and dependency drift; pin torch and model revisions with TTS.
- Model/voice licences vary widely (research/non-commercial datasets); the MPL code licence does not cover every model.

## Security and trust
- Use only pinned community releases/models you have reviewed; do not run unvetted forks with production credentials.
- Check voice-consent and model licences before cloning voices or shipping generated audio commercially.

## Version notes
- Releases are versioned on GitHub/PyPI by the community; pin TTS, torch stack, and model revision as one tested set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Coqui TTS repository | https://github.com/coqui-ai/TTS | 2026-12-11 |
| `ev-002` | Coqui TTS documentation | https://tts.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Per-model licences (code MPL-2.0 vs model weights/voices) differ; confirm the exact model terms before shipping. Latest stable version is not asserted here; pin the community release from the official releases page at adoption time.
