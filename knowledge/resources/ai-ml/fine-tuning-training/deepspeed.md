---
schema_version: "2.0.0"
id: "tech:deepspeed"
record_revision: 2
kind: "library"
name: "DeepSpeed"
aliases: ["deepspeed"]
summary: "Microsoft MIT-licensed deep-learning optimisation library providing ZeRO memory partitioning, pipeline/model parallelism, and mixed precision for large-model training."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning", "distributed-systems", "gpu-inference", "runtime"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://www.deepspeed.ai"
external_ids:
  context7_id: "/deepspeedai/DeepSpeed"
  github_repo: "deepspeedai/DeepSpeed"
  pypi_package: "deepspeed"
  purl: "pkg:pypi/deepspeed"
links:
  official_site: "https://www.deepspeed.ai"
  documentation: "https://www.deepspeed.ai/getting-started/"
  repository: "https://github.com/deepspeedai/DeepSpeed"
  changelog: "https://github.com/deepspeedai/DeepSpeed/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source library; GPU/cloud compute for training is billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "ZeRO stages partition optimizer/gradient/parameter state across GPUs to train models larger than single-device memory."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.20.3"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2020-11-12"}]
  lts: null
fit:
  use_when:
    - {"statement": "You are training/fine-tuning large models multi-GPU and need ZeRO-class memory scaling inside a PyTorch/HF stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You run single-GPU LoRA experiments where Accelerate/Trainer defaults or Unsloth are simpler.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "DeepSpeed init/config complexity and CUDA/op build requirements add setup overhead and failure modes.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:axolotl", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Axolotl training configs can select DeepSpeed ZeRO strategies for multi-GPU runs.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:xgboost
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:diffusers
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_write", "network_access"]
  trust_notes: "DeepSpeed compiles CUDA ops at install/runtime; pin builds to your CUDA stack and train only on trusted datasets/checkpoints."
evidence:
  - {"id": "ev-001", "claim": "DeepSpeed is Microsoft's MIT-licensed deep-learning optimisation library for distributed training and inference.", "source_url": "https://github.com/deepspeedai/DeepSpeed/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official DeepSpeed documentation covers ZeRO, pipeline parallelism, and installation for distributed training.", "source_url": "https://www.deepspeed.ai/getting-started/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim": ", confirming latest stable version 0.20.3.","source_url": "https://github.com/deepspeedai/DeepSpeed/releases","source_tier":"tier1_official_primary","version_scope":"0.20.3","observed_at": "2026-12-13"}
  - {id: "ev-004", claim: "Official deepspeedai/DeepSpeed releases page publishes the 0.x release history used for tracked majors.", source_url: "https://github.com/deepspeedai/DeepSpeed/releases", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official deepspeedai/DeepSpeed releases page publishes the 0.x release history used for tracked majors.", source_url: "https://github.com/deepspeedai/DeepSpeed/releases", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official deepspeed requirements file lists msgpack as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official deepspeed requirements file lists numpy as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official deepspeed requirements file lists packaging>=20.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official deepspeed requirements file lists psutil as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official deepspeed requirements file lists pydantic>=2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official deepspeed requirements file lists torch>=2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official deepspeed requirements file lists tqdm as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official deepspeed requirements file lists docutils<0.18 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official deepspeed requirements file lists accelerate as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official deepspeed requirements file lists importlib-metadata>=4 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official deepspeed requirements file lists pytest>=7.2.0,<8.4.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official deepspeed requirements file lists pytest-xdist as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official deepspeed requirements file lists sphinx as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official deepspeed requirements file lists transformers>=4.51.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-dev.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official deepspeed requirements file lists tabulate as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-autotuning.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official deepspeed requirements file lists xgboost as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-autotuning-ml.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official deepspeed requirements file lists protobuf as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-inf.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official deepspeed requirements file lists safetensors as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-inf.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official deepspeed requirements file lists diffusers>=0.25.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-sd.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official deepspeed requirements file lists scipy as a dependency."
    source_url: "https://raw.githubusercontent.com/deepspeedai/DeepSpeed/v0.20.3/requirements/requirements-deepcompile.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.20.3"
    observed_at: "2026-12-15"
unknowns: ["No exact latest-stable version is asserted here; pin the DeepSpeed build matched to your PyTorch/CUDA versions.", "Optimal ZeRO stage and offload settings are workload/hardware specific and must be benchmarked."]
spec:
  package_ecosystem: "PyPI"
  package_name: "deepspeed"
  install_command: "pip install deepspeed"
  module_formats: ["wheel"]
  runtime_requirements: "Python with PyTorch and CUDA-matched toolchain"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# DeepSpeed

## Overview
DeepSpeed is Microsoft's open-source (MIT) distributed-training library for PyTorch. Its ZeRO optimiser partitions optimizer states, gradients, and optionally parameters across data-parallel ranks, alongside pipeline parallelism, mixed precision, and activation checkpointing, letting teams fine-tune or pretrain models far larger than one GPU's memory within Hugging Face Trainer/Axolotl-style stacks.

## When to use
- Multi-GPU/multi-node fine-tuning where model+optimizer state exceeds single-device memory.
- HF Trainer or Axolotl runs that expose DeepSpeed config JSONs for ZeRO stages.

## When to avoid
- Single-GPU LoRA/QLoRA prototyping, where plain Trainer/Accelerate or Unsloth setups are enough.
- Inference-only serving, which belongs to vLLM/SGLang/TensorRT-LLM.

## Installation and setup
```bash
pip install deepspeed
# Build requires a CUDA toolchain matched to your PyTorch wheel; verify with: deepspeed --help
```

## Configuration and usage
```json
// ds_config.json (ZeRO-2 sketch for HF Trainer / Axolotl)
{
  "bf16": {"enabled": true},
  "zero_optimization": {"stage": 2, "offload_optimizer": {"device": "cpu"}},
  "gradient_clipping": 1.0
}
```

## Limitations and trade-offs
- Configuration surface (ZeRO stages, offloading, parallelism) trades flexibility against debugging complexity.
- JIT op compilation ties builds to CUDA/PyTorch versions; pin the whole stack together.

## Security and trust
- Train only on trusted datasets/checkpoints; distributed jobs execute code across all ranks/nodes.
- Keep cluster networking (torch distributed ports) inside private subnets.

## Version notes
- No exact latest-stable version is asserted here. MIT licence per the official LICENSE file; pin builds to your PyTorch/CUDA stack.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/deepspeedai/DeepSpeed/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation | https://www.deepspeed.ai/getting-started/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the DeepSpeed build matched to your PyTorch/CUDA versions. Optimal ZeRO stage and offload settings are workload/hardware specific and must be benchmarked.
