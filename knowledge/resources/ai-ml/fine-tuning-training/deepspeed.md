---
schema_version: "2.0.0"
id: "tech:deepspeed"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"PyPI registry confirms deepspeed latest stable version 0.20.3 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/deepspeed/json","source_tier":"tier2_registry_advisory","version_scope":"0.20.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/deepspeed/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/deepspeed/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: msgpack (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: numpy (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: packaging>=20.0 (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: psutil (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: pydantic>=2.0.0 (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: torch>=2.0.0 (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: tqdm (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: docutils<0.18; extra == "readthedocs" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: accelerate; extra == "dev" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: importlib-metadata>=4; extra == "dev" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: pytest<8.4.0,>=7.2.0; extra == "dev" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: pytest-xdist; extra == "dev" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: sphinx; extra == "dev" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: transformers>=4.51.3; extra == "dev" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: tabulate; extra == "autotuning" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:xgboost for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: xgboost; extra == "autotuning-ml" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: protobuf; extra == "inf" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: safetensors; extra == "inf" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:diffusers for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: diffusers>=0.25.0; extra == "sd" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:deepspeed: PyPI requires_dist of deepspeed@0.20.3: scipy; extra == "deepcompile" (source: https://pypi.org/pypi/deepspeed/json).'
    source_url: https://pypi.org/pypi/deepspeed/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
