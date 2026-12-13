---
schema_version: "2.0.0"
id: "tech:accelerate"
record_revision: 1
kind: "library"
name: "Accelerate (HF)"
aliases: ["huggingface-accelerate"]
summary: "Hugging Face Apache-2.0 library that launches PyTorch training/inference across devices and distributed setups with mixed precision and minimal code changes."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning", "distributed-systems", "runtime"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  context7_id: "/huggingface/accelerate"
  github_repo: "huggingface/accelerate"
  pypi_package: "accelerate"
  purl: "pkg:pypi/accelerate"
links:
  official_site: "https://huggingface.co/docs/accelerate/index"
  documentation: https://huggingface.co/docs/accelerate
  repository: "https://github.com/huggingface/accelerate"
  changelog: "https://github.com/huggingface/accelerate/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source library; GPU/cloud compute for training is billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Thin abstraction over PyTorch/HF distributed launchers (single/multi-GPU, mixed precision, checkpointing)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.16.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2024-10-07"}]
fit:
  use_when:
    - {"statement": "You want HF/PyTorch training code to run on one GPU, many GPUs, or TPUs with a few lines changed via the Accelerator API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need ZeRO-3/FSDP2-level memory partitioning controls deeper than Accelerate defaults; pair with DeepSpeed/FSDP configs.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Abstraction leaks: custom distributed logic eventually needs raw PyTorch or DeepSpeed configuration knowledge.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Accelerate launches Hugging Face Transformers training across devices.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:trl", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TRL training scripts run on Accelerate-managed distributed launches.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:peft", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PEFT adapters are trained through Accelerate-launched PyTorch loops.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:diffusers
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:deepspeed
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_write", "network_access"]
  trust_notes: "Accelerate launches your training code across ranks; pin versions and run only trusted training scripts/datasets."
evidence:
  - {"id": "ev-001", "claim": "Accelerate is Apache-2.0 licensed on GitHub (huggingface/accelerate) as a simple way to launch PyTorch models on almost any device/distributed configuration.", "source_url": "https://github.com/huggingface/accelerate/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Accelerate documentation covers the Accelerator API, mixed precision, distributed training, and checkpointing.", "source_url": "https://huggingface.co/docs/accelerate/index", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim": "Official huggingface/accelerate GitHub releases page lists v1.16.0 as its first release block (released 16 Nov), confirming latest stable version 1.16.0 (Latest badge not asserted).","source_url": "https://github.com/huggingface/accelerate/releases","source_tier":"tier1_official_primary","version_scope":"1.16.0","observed_at": "2026-12-13"}
  - {"id": "ev-004", "claim": "Official huggingface/accelerate GitHub release v1.0.0 published 2024-10-07 confirms tracked major 1 released_at 2024-10-07.", "source_url": "https://github.com/huggingface/accelerate/releases/tag/v1.0.0", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-13"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:accelerate: links.documentation (source: https://github.com/huggingface/accelerate).'
    source_url: https://github.com/huggingface/accelerate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares numpy>=1.17 as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares packaging>=20.0 as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares psutil as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares pyyaml as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares torch>=2.6.0 as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares huggingface_hub>=0.21.0 as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares safetensors>=0.4.3 as a core dependency."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares ruff==0.13.1 under extra \"quality\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares pytest>=7.2.0 under extra \"test-prod\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares pytest-xdist under extra \"test-prod\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares datasets under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares diffusers under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares peft under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares transformers under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares scipy under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares scikit-learn under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares tqdm under extra \"test-dev\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares deepspeed under extra \"deepspeed\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares rich under extra \"rich\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: "Official huggingface/accelerate setup.py at tag v1.16.0 declares matplotlib under extra \"test-trackers\"."
    source_url: https://github.com/huggingface/accelerate/blob/v1.16.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; pin accelerate/PyTorch versions together in lockfiles.", "FSDP/DeepSpeed feature parity depends on the backend config you supply; defaults may not fit every model."]
spec:
  package_ecosystem: "PyPI"
  package_name: "accelerate"
  install_command: "pip install accelerate"
  module_formats: ["wheel"]
  runtime_requirements: "Python with PyTorch"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Accelerate (HF)

## Overview
Accelerate is Hugging Face's Apache-2.0 library for running PyTorch code across hardware and distributed configurations. Wrapping the model, optimizer, and dataloader in its Accelerator API enables mixed precision, gradient accumulation/sync control, and multi-GPU/TPU launching (including DeepSpeed/FSDP backends) with minimal changes to single-device training code, and it underpins HF Trainer and many fine-tuning scripts.

## When to use
- Porting a single-device PyTorch/HF training loop to multi-GPU with a small diff.
- Running consistent mixed-precision training and checkpointing across laptop, workstation, and cluster.

## When to avoid
- Exotic distributed algorithms needing bespoke process-group control beyond Accelerate/DeepSpeed configs.
- Pure inference serving (Accelerate is a training/launch abstraction, not an inference server).

## Installation and setup
```bash
pip install accelerate
accelerate config   # interactive run configuration (single/multi-GPU, mixed precision)
```

## Configuration and usage
```python
from accelerate import Accelerator
import torch

accelerator = Accelerator(mixed_precision="bf16")
model = torch.nn.Linear(8, 1)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3)
model, optimizer = accelerator.prepare(model, optimizer)
print(f"device={accelerator.device} ranks={accelerator.num_processes}")
```

## Limitations and trade-offs
- Backend-specific options (FSDP, DeepSpeed ZeRO) surface through config files you must understand anyway.
- Debugging multi-rank failures requires reading backend logs; single-process intuitions break.

## Security and trust
- Run only trusted training code/datasets; accelerated jobs fan out execution across devices/nodes.
- Pin accelerate + torch versions; distributed mismatches are a common silent-failure source.

## Version notes
- No exact latest-stable version is asserted here. Apache-2.0 licence per the official LICENSE file.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/huggingface/accelerate/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation | https://huggingface.co/docs/accelerate/index | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin accelerate/PyTorch versions together in lockfiles. FSDP/DeepSpeed feature parity depends on the backend config you supply; defaults may not fit every model.
