---
schema_version: "2.0.0"
id: "tech:ms-swift"
record_revision: 1
kind: "library"
name: "MS-SWIFT"
aliases: ["SWIFT", "ModelScope SWIFT"]
summary: "ModelScope framework for fine-tuning and deploying LLMs and multimodal models (SFT, LoRA/QLoRA, DPO, and more) with a CLI-driven workflow."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["python", "open-source", "fine-tuning", "llm", "gpu-inference"]
maintainer:
  name: "ModelScope (Alibaba)"
  type: "company"
  url: "https://modelscope.cn"
external_ids:
  github_repo: "modelscope/ms-swift"
  pypi_package: "ms-swift"
  purl: "pkg:pypi/ms-swift"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/modelscope/ms-swift"
  changelog: "https://github.com/modelscope/ms-swift/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; GPU compute and base-model licences are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "CLI-first training framework spanning LLM and multimodal fine-tuning, inference, and deployment helpers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.6.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2023-08-02"
    - major: '2'
      status: unknown
      released_at: "2024-04-15"
    - major: '3'
      status: unknown
      released_at: "2024-12-20"
    - major: '4'
      status: current
      released_at: "2026-03-03"
fit:
  use_when:
    - {"statement": "You want a broad CLI fine-tuning framework supporting many open LLMs/multimodal models and methods (SFT, LoRA, DPO).", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You operate in ModelScope-centred ecosystems and need its model/dataset integrations.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your stack is standardised on Hugging Face TRL or PyTorch-native torchtune recipes and tooling.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need vendor-hosted fine-tuning APIs instead of self-operated GPU training.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Wide model/method coverage via one CLI trades against a fast-moving flag surface and ecosystem-specific defaults.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are config/CLI fine-tuning applications; MS-SWIFT adds ModelScope ecosystem integration.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:trl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CLI framework alternative to Hugging Face TRL's Trainer-based post-training library.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MS-SWIFT builds its model/training support on the Hugging Face Transformers ecosystem.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dacite
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:sortedcontainers
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:trl
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Download models/datasets only from trusted sources at pinned revisions, and keep training data with secrets/PII out of shared checkpoints."
evidence:
  - {"id": "ev-001", "claim": "MS-SWIFT repository is Apache-2.0 licensed and describes a ModelScope fine-tuning framework for LLMs and multimodal models.", "source_url": "https://github.com/modelscope/ms-swift", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MS-SWIFT releases page lists versioned framework releases covering training and deployment workflows.", "source_url": "https://github.com/modelscope/ms-swift/releases", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms ms-swift latest stable version 4.6.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ms-swift/json","source_tier":"tier2_registry_advisory","version_scope":"4.6.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ms-swift: versions.tracked_majors (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: accelerate (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: aiohttp (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dacite for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: dacite (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: datasets<4.8.5,>=4.0 (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: fastapi (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: importlib-metadata (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:librosa for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: librosa (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: matplotlib (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:nltk for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: nltk (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: numpy (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: openai (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: pandas (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: peft<0.23,>=0.11 (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: pillow (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: PyYAML>=5.4 (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: requests (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: safetensors (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: scipy (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:sortedcontainers for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: sortedcontainers>=1.5.9 (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: tiktoken (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: tqdm (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: transformers<5.27.0,>=4.33 (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:trl for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: trl<1.0,>=0.15 (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: uvicorn (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:ms-swift: PyPI requires_dist of ms-swift@4.6.2: zstandard (source: https://pypi.org/pypi/ms-swift/json).'
    source_url: https://pypi.org/pypi/ms-swift/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "CLI flags, supported model lists, and dataset formats change rapidly between releases and were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "ms-swift"
  install_command: "pip install ms-swift"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a matching PyTorch/Transformers GPU stack; pin ms-swift with its dependencies per release notes"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# MS-SWIFT

## Overview
MS-SWIFT is ModelScope's open-source framework for fine-tuning and deploying large language and multimodal models. Through a CLI it covers supervised fine-tuning, parameter-efficient methods, preference optimisation, and inference/deployment helpers across a wide catalogue of open models.

## When to use
- Fine-tuning open LLMs/multimodal models with one CLI across many methods and model families.
- Workflows already centred on ModelScope datasets, models, or community tooling.

## When to avoid
- Hugging Face-native teams whose pipelines are built around TRL/Transformers conventions.
- Hosted-API fine-tuning where local GPU training adds no value.

## Installation and setup
Install ms-swift with a matching torch/transformers GPU stack (pin versions from the release notes):
```bash
pip install ms-swift
```

## Configuration and usage
Run a supervised fine-tune (replace model/dataset with assets you have rights to train on):
```bash
# Example shape only: confirm flags for your pinned ms-swift release.
swift sft --model <model-id> --dataset <dataset-id-or-path> --output_dir output/sft-run-1
```

## Limitations and trade-offs
- Broad, fast-moving CLI surface: flags and supported-model lists change often, so lock versions and smoke-test upgrades.
- Coverage breadth can hide method-specific pitfalls; validate SFT/preference data quality yourself.

## Security and trust
- Pin model and dataset revisions from trusted sources; disable remote-code loading unless audited.
- Vet tuned checkpoints for training-data leakage before sharing or deploying them.

## Version notes
- Releases are versioned on GitHub/PyPI; pin ms-swift with its matching torch/transformers set from the release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MS-SWIFT GitHub repository | https://github.com/modelscope/ms-swift | 2026-12-11 |
| `ev-002` | MS-SWIFT releases | https://github.com/modelscope/ms-swift/releases | 2026-12-11 |

**Unknowns:** CLI flags, supported model lists, and dataset formats change rapidly between releases and were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
