---
schema_version: "2.0.0"
id: "tech:nemo-framework"
record_revision: 1
kind: "library"
name: "NeMo Framework (NVIDIA)"
aliases: ["NVIDIA NeMo"]
summary: "Apache-2.0 NVIDIA framework for training, fine-tuning, and deploying LLMs and multimodal models at scale on GPU clusters."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning", "llm", "gpu-inference", "self-hosted"]
maintainer:
  name: "NVIDIA"
  type: "company"
  url: "https://www.nvidia.com"
external_ids:
  github_repo: "NVIDIA/NeMo"
  pypi_package: "nemo_toolkit"
  purl: "pkg:pypi/nemo_toolkit"
links:
  official_site: "https://www.nvidia.com/en-us/ai-data-science/products/nemo/"
  documentation: "https://docs.nvidia.com/nemo-framework/"
  repository: "https://github.com/NVIDIA/NeMo"
  changelog: "https://github.com/NVIDIA/NeMo/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; NVIDIA GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "NVIDIA's large-scale training framework (Megatron-core based collections) for LLM/multimodal pretraining and fine-tuning."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-09-19'
    - major: '1'
      status: unknown
      released_at: '2021-06-03'
    - major: '2'
      status: unknown
      released_at: '2024-11-14'
    - major: '3'
      status: current
      released_at: '2026-08-07'
fit:
  use_when:
    - {"statement": "You are training or fine-tuning large LLMs/multimodal models on multi-GPU NVIDIA clusters at scale.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want NVIDIA's supported training collections and recipes rather than assembling primitives yourself.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a quick single-GPU LoRA fine-tune; lighter fine-tuning tools fit better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your stack is not NVIDIA-centric; NeMo's optimizations assume NVIDIA hardware and containers.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Production-grade large-scale training trades against heavyweight installs, NVIDIA-centric assumptions, and config complexity.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NeMo collections are built on PyTorch and Megatron-core training loops.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:nemo-guardrails", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NeMo Guardrails builds on the NeMo ecosystem for runtime LLM guardrails.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:smart-open
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:text-unidecode
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:hydra-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:lightning
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:mamba
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:flash-attention
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin nemo_toolkit with matching CUDA/PyTorch containers; training jobs download data/checkpoints and run privileged on clusters."
evidence:
  - {"id": "ev-001", "claim": "The NVIDIA/NeMo repository is Apache-2.0 licensed and presents NeMo for large-scale model training.", "source_url": "https://github.com/NVIDIA/NeMo", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "NVIDIA NeMo Framework documentation covers its training collections and deployment workflows.", "source_url": "https://docs.nvidia.com/nemo-framework/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms nemo_toolkit latest stable version 3.0.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/nemo_toolkit/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:nemo-framework: versions.tracked_majors (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: fsspec>=2024.12.0 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: huggingface_hub>=0.24 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: numba; platform_system == "Darwin" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: numpy>=1.22 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:onnx for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: onnx>=1.7.0 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: scikit-learn (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: setuptools>=70.0.0 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:smart-open for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: smart-open (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:text-unidecode for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: text-unidecode (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: torch>=2.6.0 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: tqdm>=4.41.0 (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:hydra-core for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: hydra-core<=1.3.2,>1.3; extra == "core" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:lightning for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: lightning<=2.4.0,>2.2.1; extra == "core" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:omegaconf for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: omegaconf<=2.3; extra == "core" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: transformers; extra == "core" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: datasets>=3.2.0; extra == "common-only" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: pandas; extra == "common-only" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:librosa for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: librosa>=0.10.1; extra == "asr-only" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: packaging; extra == "asr-only" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: scipy>=0.14; extra == "asr-only" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: matplotlib; extra == "tts" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:nltk for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: nltk; extra == "tts" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: peft<=0.18.0; extra == "speechlm2-only" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:mamba for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: mamba-ssm==2.3.2.post1; extra == "compiled" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:flash-attention for tech:nemo-framework: PyPI requires_dist of nemo_toolkit@3.0.0: flash-attn==2.8.3; extra == "compiled" (source: https://pypi.org/pypi/nemo_toolkit/json).'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/nemo_toolkit/json). pypi releases: major 0 last published 2020-07-10; major 2 first published 2024-06-06; zero publishes since'
    source_url: https://pypi.org/pypi/nemo_toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Collection APIs (LLM, ASR, vision) and container pins move across releases; pin nemo_toolkit with its NVIDIA container version."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "nemo_toolkit"
  install_command: "pip install nemo_toolkit"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Linux with NVIDIA GPUs, CUDA, and matching PyTorch builds; containers recommended"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# NeMo Framework (NVIDIA)

## Overview
NeMo Framework (NVIDIA NeMo) is NVIDIA's open framework for training, fine-tuning, and deploying large models — LLM and multimodal collections built on PyTorch/Megatron-core, with recipes for pretraining, SFT, RLHF-style alignment, and export/serving. It is the heavyweight option when models and clusters are large and NVIDIA-centric.

## When to use
- You are training or fine-tuning large LLMs/multimodal models on multi-GPU NVIDIA clusters at scale.
- You want NVIDIA's supported training collections and recipes rather than assembling primitives yourself.

## When to avoid
- You need a quick single-GPU LoRA fine-tune; lighter fine-tuning tools fit better.
- Your stack is not NVIDIA-centric; NeMo's optimizations assume NVIDIA hardware and containers.

## Installation and setup
Install into a pinned NVIDIA container environment (preferred) or the nemo_toolkit wheel:
```bash
pip install nemo_toolkit
```

## Configuration and usage
Typical collection-style usage imports the NLP/LLM modules (pin APIs to your release):
```python
import nemo.collections.nlp as nlp

print(nlp)  # pin the exact collection APIs for your NeMo release
```

## Limitations and trade-offs
- Operational weight is high: containers, distributed configs, and checkpoint formats need deliberate management.
- NVIDIA-centric optimization means small/non-NVIDIA deployments pay complexity without the benefit.

## Security and trust
- Run training only from pinned containers/commits; jobs download datasets and weights with cluster credentials.
- Verify checkpoint provenance before converting/exporting models for serving.

## Version notes
- Releases are versioned on GitHub/PyPI; pin nemo_toolkit, the NVIDIA container, CUDA, and PyTorch as one tested set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NeMo repository | https://github.com/NVIDIA/NeMo | 2026-12-11 |
| `ev-002` | NeMo Framework documentation | https://docs.nvidia.com/nemo-framework/ | 2026-12-11 |

**Unknowns:** Collection APIs (LLM, ASR, vision) and container pins move across releases; pin nemo_toolkit with its NVIDIA container version. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
