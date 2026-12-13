---
schema_version: "2.0.0"
id: "tech:espnet"
record_revision: 1
kind: "library"
name: "ESPnet"
aliases: ["ESPnet Toolkit"]
summary: "Apache-2.0 end-to-end speech processing toolkit for ASR, TTS, translation, and related speech tasks in PyTorch."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted", "gpu-inference"]
maintainer:
  name: "ESPnet Community"
  type: "community"
  url: "https://github.com/espnet"
external_ids:
  github_repo: "espnet/espnet"
  pypi_package: "espnet"
  purl: "pkg:pypi/espnet"
links:
  official_site: null
  documentation: "https://espnet.github.io/espnet/"
  repository: "https://github.com/espnet/espnet"
  changelog: "https://github.com/espnet/espnet/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to self-host; your GPU/data pipeline infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "End-to-end speech toolkit (ESPnet2 recipes, streaming ASR/TTS) built on PyTorch; pin recipe + model."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-05-02"
    - major: '202204'
      status: unknown
      released_at: "2022-04-12"
    - major: '202205'
      status: unknown
      released_at: "2022-05-28"
    - major: '202207'
      status: unknown
      released_at: "2022-08-02"
    - major: '202209'
      status: unknown
      released_at: "2022-10-04"
    - major: '202211'
      status: unknown
      released_at: "2022-12-11"
    - major: '202301'
      status: unknown
      released_at: "2023-02-01"
    - major: '202304'
      status: unknown
      released_at: "2023-05-01"
    - major: '202308'
      status: unknown
      released_at: "2023-08-03"
    - major: '202310'
      status: unknown
      released_at: "2023-10-25"
    - major: '202402'
      status: unknown
      released_at: "2024-02-06"
    - major: '202412'
      status: unknown
      released_at: "2024-12-04"
    - major: '202506'
      status: unknown
      released_at: "2025-08-11"
    - major: '202509'
      status: unknown
      released_at: "2025-09-13"
    - major: '202511'
      status: unknown
      released_at: "2025-11-17"
    - major: '202609'
      status: unknown
      released_at: "2026-09-02"
    - major: '202610'
      status: unknown
      released_at: "2026-09-19"
    - major: '202611'
      status: unknown
      released_at: "2026-10-23"
    - major: '202612'
      status: unknown
      released_at: "2026-11-29"
fit:
  use_when:
    - {"statement": "You need a full speech toolkit: train ASR/TTS/translation models, not just run a checkpoint.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want research-grade ESPnet2 recipes with streaming and multi-task speech models.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need pretrained ASR/TTS inference; Whisper/Kokoro-class packages are narrower.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot operate recipe/data pipelines; ESPnet expects Kaldi-style data preparation.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Full train-to-deploy speech research toolkit trades against recipe complexity and data-prep burden.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:speechbrain", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Speech toolkit alternative with a different recipe/API philosophy.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ESPnet2 models are implemented and trained in PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin espnet with recipe/model revisions, verify pretrained-model hashes, and treat training data as sensitive local input."
evidence:
  - {"id": "ev-001", "claim": "The espnet/espnet repository is Apache-2.0 licensed and presents ESPnet as an end-to-end speech toolkit.", "source_url": "https://github.com/espnet/espnet", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ESPnet documentation covers ESPnet2 recipes for ASR, TTS, and related speech tasks.", "source_url": "https://espnet.github.io/espnet/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:espnet: versions.tracked_majors (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Recipe, pretrained-model, and streaming-serving coverage varies by task/language; pin espnet with the exact recipe."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "espnet"
  install_command: "pip install espnet"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch (GPU recommended for training) and recipe data-preparation tooling"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# ESPnet

## Overview
ESPnet is an Apache-2.0 end-to-end speech processing toolkit built on PyTorch, covering automatic speech recognition, text-to-speech, speech translation, and enhancement through ESPnet2 recipes. It is a train-to-deploy research/production toolkit — data preparation, multi-GPU training, streaming inference — rather than a single pretrained checkpoint.

## When to use
- You need a full speech toolkit: train ASR/TTS/translation models, not just run a checkpoint.
- You want research-grade ESPnet2 recipes with streaming and multi-task speech models.

## When to avoid
- You only need pretrained ASR/TTS inference; Whisper/Kokoro-class packages are narrower.
- You cannot operate recipe/data pipelines; ESPnet expects Kaldi-style data preparation.

## Installation and setup
Install the toolkit wheel (recipes are cloned/run from the repository for training):
```bash
pip install espnet
```

## Configuration and usage
Build recognition with a pinned ESPnet2 pretrained model via its inference interface:
```python
from espnet2.bin.asr_inference import Speech2Text

recognizer = Speech2Text(asr_train_config="<pinned-config>", asr_model_file="<pinned-model>")
text, *_ = recognizer(audio_array)
print(text)
```

## Limitations and trade-offs
- Recipe complexity is high: data prep, configs, and model cards must match exactly before training works.
- Pretrained coverage is task/language-specific; many languages/tasks need your own training run.

## Security and trust
- Pin espnet, recipe, and model files; verify pretrained hashes from official ESPnet/Zenodo links.
- Treat training corpora and speaker data as sensitive; keep GPU training hosts network-restricted.

## Version notes
- Releases are versioned with ESPnet2 recipe changes; pin espnet with PyTorch and the recipe commit together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ESPnet repository | https://github.com/espnet/espnet | 2026-12-11 |
| `ev-002` | ESPnet documentation | https://espnet.github.io/espnet/ | 2026-12-11 |

**Unknowns:** Recipe, pretrained-model, and streaming-serving coverage varies by task/language; pin espnet with the exact recipe. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
