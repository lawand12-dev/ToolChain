---
schema_version: "2.0.0"
id: "tech:open-instruct"
record_revision: 2
kind: "library"
name: "open-instruct (AI2)"
aliases: []
summary: "Apache-2.0 AI2 toolkit for training and evaluating language models with open SFT and preference-optimization recipes."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning", "llm", "self-hosted"]
maintainer:
  name: "Allen Institute for AI"
  type: "foundation"
  url: "https://allenai.org"
external_ids:
  github_repo: "allenai/open-instruct"
links:
  official_site: "https://allenai.org"
  documentation: "https://allenai.github.io/open-instruct/get_started/installation/"
  repository: "https://github.com/allenai/open-instruct"
  changelog: "https://github.com/allenai/open-instruct/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to self-host; GPU infrastructure and datasets are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "AI2's open-recipe training/eval toolkit (Tulu lineage) for SFT and preference optimization at research scale."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-01-26"
fit:
  use_when:
    - {"statement": "You want reproducible AI2 training recipes and datasets for SFT/preference tuning rather than a black box.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are running research-scale post-training on clusters with published configs to follow.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a quick laptop LoRA run; Axolotl/Unsloth-style tools are lighter for small fine-tunes.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot operate multi-GPU training yourself; hosted fine-tuning avoids that burden.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Fully open recipes and data trade against research-grade operational complexity and GPU requirements.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Config-driven fine-tuning alternative oriented to smaller practical runs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepspeed", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "AI2 training recipes commonly use DeepSpeed for distributed training.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:trl", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "open-instruct and TRL both provide instruction-tuning workflows over transformer models.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin datasets, model revisions, and recipe configs; training code executes with cluster privileges and downloads data."
evidence:
  - {"id": "ev-001", "claim": "The allenai/open-instruct repository is Apache-2.0 licensed and presents AI2's open instruction-tuning toolkit.", "source_url": "https://github.com/allenai/open-instruct", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The open-instruct README documents its SFT/preference training and evaluation workflows.", "source_url": "https://github.com/allenai/open-instruct#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official allenai/open-instruct release v0.3.0 confirms latest stable version 0.3.0.","source_url":"https://github.com/allenai/open-instruct/releases/tag/v0.3.0","source_tier":"tier1_official_primary","version_scope":"0.3.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official allenai/open-instruct releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/allenai/open-instruct/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Recipe entrypoints, dataset mixes, and dependency pins change across releases; follow the pinned release's configs exactly."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "source"
  package_name: "open-instruct"
  install_command: "git clone https://github.com/allenai/open-instruct && pip install -e ."
  module_formats: ["python", "source"]
  runtime_requirements: "Python with torch/transformers and distributed-training deps; multi-GPU for full recipes"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# open-instruct (AI2)

## Overview
open-instruct is the Allen Institute for AI's open toolkit for post-training language models: published SFT and preference-optimization recipes, datasets in the Tulu lineage, and evaluation harnesses. Its value over quick fine-tune wrappers is reproducibility — the exact data mixes and configs behind public AI2 models, runnable on your own cluster.

## When to use
- You want reproducible AI2 training recipes and datasets for SFT/preference tuning rather than a black box.
- You are running research-scale post-training on clusters with published configs to follow.

## When to avoid
- You need a quick laptop LoRA run; Axolotl/Unsloth-style tools are lighter for small fine-tunes.
- You cannot operate multi-GPU training yourself; hosted fine-tuning avoids that burden.

## Installation and setup
Clone a pinned release and install it in its training environment:
```bash
git clone https://github.com/allenai/open-instruct
pip install -e .
```

## Configuration and usage
Follow a pinned recipe's finetuning entrypoint with its own config (illustrative flags):
```bash
# Pin the release, then run its documented finetuning script with the recipe config:
python src/open_instruct/finetune.py --model_name_or_path <pinned-base-model> --tokenizer_name <pinned-tokenizer>
```

## Limitations and trade-offs
- Research-scale by design: full recipes assume multi-GPU/cluster operations and long runs.
- Entry points and configs churn between releases; recipes are not portable across versions without rework.

## Security and trust
- Pin the clone, datasets, and base-model revisions; training pipelines download and execute a lot of artifacts.
- Sandbox training jobs: data loading and checkpointing run with the privileges of the job.

## Version notes
- Releases are versioned on GitHub; pin the toolkit commit with datasets, base model, and recipe config as one reproducible set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | open-instruct repository | https://github.com/allenai/open-instruct | 2026-12-11 |
| `ev-002` | open-instruct README | https://github.com/allenai/open-instruct#readme | 2026-12-11 |

**Unknowns:** Recipe entrypoints, dataset mixes, and dependency pins change across releases; follow the pinned release's configs exactly. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
