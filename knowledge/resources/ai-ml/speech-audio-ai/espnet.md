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
  latest_stable: '202611'
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-05-02'
    - major: '202204'
      status: eol
      released_at: '2022-04-12'
      snapshot_path: "knowledge/versions/tech-espnet/202204.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202205'
      status: eol
      released_at: '2022-05-28'
      snapshot_path: "knowledge/versions/tech-espnet/202205.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202207'
      status: eol
      released_at: '2022-08-02'
      snapshot_path: "knowledge/versions/tech-espnet/202207.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202209'
      status: eol
      released_at: '2022-10-04'
      snapshot_path: "knowledge/versions/tech-espnet/202209.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202211'
      status: eol
      released_at: '2022-12-11'
      snapshot_path: "knowledge/versions/tech-espnet/202211.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202301'
      status: eol
      released_at: '2023-02-01'
      snapshot_path: "knowledge/versions/tech-espnet/202301.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202304'
      status: eol
      released_at: '2023-05-01'
      snapshot_path: "knowledge/versions/tech-espnet/202304.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202308'
      status: eol
      released_at: '2023-08-03'
      snapshot_path: "knowledge/versions/tech-espnet/202308.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202310'
      status: eol
      released_at: '2023-10-25'
      snapshot_path: "knowledge/versions/tech-espnet/202310.md"
      migration_url: "https://pypi.org/pypi/espnet/json"
    - major: '202402'
      status: unknown
      released_at: '2024-02-06'
    - major: '202412'
      status: unknown
      released_at: '2024-12-04'
    - major: '202506'
      status: unknown
      released_at: '2025-08-11'
    - major: '202509'
      status: unknown
      released_at: '2025-09-13'
    - major: '202511'
      status: unknown
      released_at: '2025-11-17'
    - major: '202609'
      status: unknown
      released_at: '2026-09-02'
    - major: '202610'
      status: unknown
      released_at: '2026-09-19'
    - major: '202611'
      status: unknown
      released_at: '2026-10-23'
    - major: '202612'
      status: current
      released_at: '2026-11-29'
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
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:typeguard
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:hydra-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:torchaudio
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:gradio
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:litgpt
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:whisper
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:sortedcontainers
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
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
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:espnet: PyPI requires_dist of espnet@202612.post1: setuptools<82,>=77.0.3 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:espnet: PyPI requires_dist of espnet@202612.post1: packaging (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:typeguard for tech:espnet: PyPI requires_dist of espnet@202612.post1: typeguard (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:espnet: PyPI requires_dist of espnet@202612.post1: scipy>=1.4.1 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:espnet: PyPI requires_dist of espnet@202612.post1: numpy>=2.0.0 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:espnet: PyPI requires_dist of espnet@202612.post1: PyYAML>=5.1.2 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:espnet: PyPI requires_dist of espnet@202612.post1: filelock (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:librosa for tech:espnet: PyPI requires_dist of espnet@202612.post1: librosa>=0.10.2 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:espnet: PyPI requires_dist of espnet@202612.post1: tqdm>=4.64 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:hydra-core for tech:espnet: PyPI requires_dist of espnet@202612.post1: hydra-core<1.4,>=1.3 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:omegaconf for tech:espnet: PyPI requires_dist of espnet@202612.post1: omegaconf<2.4,>=2.3 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:espnet: PyPI requires_dist of espnet@202612.post1: torch!=2.12.0,!=2.12.1,<2.15,>=2.11.0 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:torchaudio for tech:espnet: PyPI requires_dist of espnet@202612.post1: torchaudio<2.12,>=2.11.0 (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:espnet: PyPI requires_dist of espnet@202612.post1: huggingface-hub (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:espnet: PyPI requires_dist of espnet@202612.post1: transformers; extra == "all" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:espnet: PyPI requires_dist of espnet@202612.post1: scikit-learn>=1.0.0; extra == "cls" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:gradio for tech:espnet: PyPI requires_dist of espnet@202612.post1: gradio; extra == "demo" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:espnet: PyPI requires_dist of espnet@202612.post1: pytest<8.4.0,>=7.0.0; extra == "dev" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:espnet: PyPI requires_dist of espnet@202612.post1: pytest-cov>=2.7.1; extra == "dev" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:espnet: PyPI requires_dist of espnet@202612.post1: sphinx<9.0.0; extra == "doc" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:espnet: PyPI requires_dist of espnet@202612.post1: mcp>=2.0; extra == "mcp" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:espnet: PyPI requires_dist of espnet@202612.post1: peft; extra == "rst" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:litgpt for tech:espnet: PyPI requires_dist of espnet@202612.post1: litgpt==0.4.3; extra == "sds" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:whisper for tech:espnet: PyPI requires_dist of espnet@202612.post1: openai-whisper; extra == "sds" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:sortedcontainers for tech:espnet: PyPI requires_dist of espnet@202612.post1: sortedcontainers; extra == "speechlm" (source: https://pypi.org/pypi/espnet/json).'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: registry draft applied to tech:espnet: versions.latest_stable (source: https://releasealert.dev/github/espnet/espnet).'
    source_url: https://releasealert.dev/github/espnet/espnet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-030
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/espnet/json). pypi releases: major 0 last published 2022-02-08; major 202304 first published 2023-05-01; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-031
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/espnet/json). pypi info.version=202612.post1; first numeric component 202612 equals max tracked major 202612; RULE EXTENSION (leader-decision, wave-la…'
    source_url: https://pypi.org/pypi/espnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
