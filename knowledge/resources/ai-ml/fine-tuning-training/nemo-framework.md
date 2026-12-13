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
      status: unknown
      released_at: "2019-09-19"
    - major: '1'
      status: unknown
      released_at: "2021-06-03"
    - major: '2'
      status: unknown
      released_at: "2024-11-14"
    - major: '3'
      status: current
      released_at: "2026-08-07"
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
