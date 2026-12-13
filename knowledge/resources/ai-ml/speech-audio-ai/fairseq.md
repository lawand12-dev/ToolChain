---
schema_version: "2.0.0"
id: "tech:fairseq"
record_revision: 1
kind: "library"
name: "fairseq"
aliases: ["fairseq (Meta AI)"]
summary: "MIT-licensed Meta sequence-modelling toolkit for training translation, language-modelling, and speech models; now in maintenance."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "fine-tuning", "cross-platform"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://ai.meta.com"
external_ids:
  github_repo: "facebookresearch/fairseq"
  pypi_package: "fairseq"
  purl: "pkg:pypi/fairseq"
links:
  official_site: null
  documentation: "https://fairseq.readthedocs.io/en/latest/"
  repository: "https://github.com/facebookresearch/fairseq"
  changelog: "https://github.com/facebookresearch/fairseq/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source toolkit free to self-host; GPU training infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "fairseq is in maintenance; new sequence-modelling projects should evaluate current Meta/Hugging Face stacks first."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.12.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-02-09"
fit:
  use_when:
    - {"statement": "You maintain or reproduce existing fairseq-based translation/speech/LM training pipelines and checkpoints.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need fairseq's specific architectures, tasks, or preprocessing for a research reproduction.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are starting a new sequence-modelling project; maintained stacks (Transformers, torchtune-style) are safer defaults.", "evidence_ids": ["ev-002"]}
    - {"statement": "You cannot pin an old torch/CUDA/Python combination that fairseq releases were built against.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Proven research toolkit with many tasks/architectures trades against maintenance status and aging dependency pins.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "fairseq models and training loops are implemented in PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Modern maintained sequence-model alternative to fairseq for new translation/NLP work.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:hydra-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:torchaudio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin fairseq with a matching torch/CUDA/Python set, load checkpoints only from trusted sources, and treat corpora/audio as local sensitive data."
evidence:
  - {"id": "ev-001", "claim": "The facebookresearch/fairseq repository is MIT licensed and presents fairseq as a sequence-modelling toolkit for translation, language modelling, and speech.", "source_url": "https://github.com/facebookresearch/fairseq", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "fairseq documentation covers tasks, model architectures, training commands, and generation with pretrained checkpoints.", "source_url": "https://fairseq.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms fairseq latest stable version 0.12.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fairseq/json","source_tier":"tier2_registry_advisory","version_scope":"0.12.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fairseq: versions.tracked_majors (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: cython (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:hydra-core for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: hydra-core (<1.1,>=1.0.7) (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:omegaconf for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: omegaconf (<2.1) (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:regex for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: regex (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: tqdm (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:torchaudio for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: torchaudio (>=0.8.0) (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:fairseq: PyPI requires_dist of fairseq@0.12.2: numpy (<1.20.0) ; python_version < "3.7" (source: https://pypi.org/pypi/fairseq/json).'
    source_url: https://pypi.org/pypi/fairseq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported torch/CUDA/Python combinations are frozen to older stacks; upstream guidance for successor libraries is not pinned in this record."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "fairseq"
  install_command: "pip install fairseq"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a pinned older PyTorch/CUDA build matched to the fairseq release; verify build before training"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# fairseq

## Overview
fairseq is Meta AI Research's MIT-licensed sequence-modelling toolkit, long the reference implementation for machine translation and related tasks (language modelling, speech recognition/synthesis, non-autoregressive models). It provides CLI-driven training (`fairseq-train`), preprocessing/binarisation, and generation/inference over pretrained checkpoints. Upstream is now in maintenance, so its main role is reproducing and maintaining existing pipelines.

## When to use
- You maintain or reproduce existing fairseq-based translation/speech/LM training pipelines and checkpoints.
- You need fairseq's specific architectures, tasks, or preprocessing for a research reproduction.

## When to avoid
- You are starting a new sequence-modelling project; maintained stacks (Transformers, torchtune-style) are safer defaults.
- You cannot pin an old torch/CUDA/Python combination that fairseq releases were built against.

## Installation and setup
Install fairseq with its pinned torch stack (source installs are common for exact research environments):
```bash
pip install fairseq
```

## Configuration and usage
Train a translation model on binarised data (paths/architecture per your dataset):
```bash
fairseq-train data-bin/iwslt14.tokenized.de-en \
  --task translation \
  --arch transformer_iwslt_de_en \
  --optimizer adam --lr 3e-4 --max-tokens 4096
```

## Limitations and trade-offs
- Maintenance status: new PyTorch/CUDA versions may break builds, and fixes land slowly if at all.
- CLI/data-format conventions (binarised corpora, checkpoint args) lock pipelines into fairseq's ecosystem.

## Security and trust
- Training data and audio corpora stay local; checkpoint downloads should be integrity-checked before loading.
- Pin the full environment (fairseq/torch/CUDA) — unpinned rebuilds of old releases often fail or silently change behaviour.

## Version notes
- Releases are versioned on GitHub/PyPI but the supported dependency window is narrow and aging.
- For new work, validate any fairseq choice against current upstream guidance and maintained alternatives first.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The facebookresearch/fairseq repository is MIT licensed and | https://github.com/facebookresearch/fairseq | 2026-12-11 |
| `ev-002` | fairseq documentation | https://fairseq.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Supported torch/CUDA/Python combinations are frozen to older stacks; upstream guidance for successor libraries is not pinned in this record. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
