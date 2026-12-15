---
schema_version: "2.0.0"
id: "tech:openrlhf"
record_revision: 2
kind: "library"
name: "OpenRLHF"
aliases: ["OpenRLHF (RLHF framework)"]
summary: "Apache-2.0 RLHF/post-training framework for LLMs built on vLLM, Ray, and DeepSpeed for PPO/DPO-style alignment at scale."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning", "llm", "gpu-inference", "self-hosted"]
maintainer:
  name: "OpenRLHF Community"
  type: "community"
  url: "https://github.com/OpenRLHF"
external_ids:
  github_repo: "OpenRLHF/OpenRLHF"
links:
  official_site: null
  documentation: "https://openrlhf.readthedocs.io/en/latest/architecture.html"
  repository: "https://github.com/OpenRLHF/OpenRLHF"
  changelog: "https://github.com/OpenRLHF/OpenRLHF/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; your model/data licences and GPU costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "RLHF framework (async PPO/DPO variants) over vLLM generation, Ray actors, and DeepSpeed training; pin stack per release."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.12.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-11-15"
fit:
  use_when:
    - {"statement": "You need scalable RLHF/post-training (PPO/DPO) for LLMs across multiple GPUs/nodes with vLLM generation.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a full RLHF training pipeline (reward models, PPO/DPO stages) rather than SFT-only tooling.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need LoRA/SFT fine-tuning; lighter trainers fit without a full RLHF stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot pin the coupled vLLM/Ray/DeepSpeed/GPU stack your release requires.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "High-throughput RLHF training trades against heavy multi-library version coupling and cluster operations.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:trl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Transformers RLHF training alternative to OpenRLHF distributed architecture.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepspeed", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenRLHF training actors are built on DeepSpeed for distributed model training.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenRLHF focuses on RLHF alignment training, while Axolotl focuses on supervised fine-tuning workflows.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin OpenRLHF with vLLM/Ray/DeepSpeed/driver builds, verify model/data revisions, and isolate training data."
evidence:
  - {"id": "ev-001", "claim": "The OpenRLHF/OpenRLHF repository is Apache-2.0 licensed and presents an RLHF framework for LLMs.", "source_url": "https://github.com/OpenRLHF/OpenRLHF", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The OpenRLHF README documents installation and PPO/DPO training launch commands.", "source_url": "https://github.com/OpenRLHF/OpenRLHF#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official OpenRLHF/OpenRLHF release v0.12.0 confirms latest stable version 0.12.0.","source_url":"https://github.com/OpenRLHF/OpenRLHF/releases/tag/v0.12.0","source_tier":"tier1_official_primary","version_scope":"0.12.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official OpenRLHF/OpenRLHF releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/OpenRLHF/OpenRLHF/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Supported algorithms, model architectures, and library pins (vLLM/Ray/DeepSpeed/CUDA) vary by release; pin as one stack."
  - "Latest stable version is not asserted here; pin the version from the official releases page at adoption time."
spec:
  package_ecosystem: "GitHub"
  package_name: "OpenRLHF"
  install_command: "pip install -e . (from a pinned OpenRLHF clone; see release extras)"
  module_formats: ["python"]
  runtime_requirements: "Python with pinned vLLM, Ray, DeepSpeed, torch, and CUDA/driver builds from the selected release"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# OpenRLHF

## Overview
OpenRLHF is an Apache-2.0 framework for RLHF and post-training of large language models, combining vLLM for fast generation, Ray for distributed actors, and DeepSpeed for training across PPO/DPO-style stages. Teams use it when SFT-only trainers are insufficient and they need a scalable alignment pipeline on GPU clusters.

## When to use
- You need scalable RLHF/post-training (PPO/DPO) for LLMs across multiple GPUs/nodes with vLLM generation.
- You want a full RLHF training pipeline (reward models, PPO/DPO stages) rather than SFT-only tooling.

## When to avoid
- You only need LoRA/SFT fine-tuning; lighter trainers fit without a full RLHF stack.
- You cannot pin the coupled vLLM/Ray/DeepSpeed/GPU stack your release requires.

## Installation and setup
Clone a pinned OpenRLHF release and install its stack (extras/requirements per release):
```bash
git clone https://github.com/OpenRLHF/OpenRLHF.git && cd OpenRLHF
pip install -e .  # then the release-pinned vLLM/Ray/DeepSpeed stack
```

## Configuration and usage
Launch a pinned PPO-style training entrypoint (flags per release docs):
```bash
# Pinned release, model, and dataset required; see README for full flags:
python -m openrlhf.cli.train_ppo --pretrain <pinned-model> --dataset <pinned-data> --save_path <ckpt-dir>
```

## Limitations and trade-offs
- The vLLM/Ray/DeepSpeed/CUDA stack is tightly coupled; upgrades require retesting the whole training set.
- RLHF quality depends on reward data/models and evaluation; training throughput alone does not guarantee alignment.

## Security and trust
- Pin OpenRLHF and its GPU library stack together, verify model/data revisions, and isolate training credentials/data.
- Treat third-party reward models/datasets as untrusted artifacts; review licenses and content before training.

## Version notes
- Releases are versioned on GitHub; pin OpenRLHF, vLLM, Ray, DeepSpeed, torch, and driver builds as one tested set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenRLHF repository | https://github.com/OpenRLHF/OpenRLHF | 2026-12-11 |
| `ev-002` | OpenRLHF README | https://github.com/OpenRLHF/OpenRLHF#readme | 2026-12-11 |

**Unknowns:** Supported algorithms, model architectures, and library pins (vLLM/Ray/DeepSpeed/CUDA) vary by release; pin as one stack. Latest stable version is not asserted here; pin the version from the official releases page at adoption time.
