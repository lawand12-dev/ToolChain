---
schema_version: "2.0.0"
id: "tech:torchtune"
record_revision: 2
kind: "library"
name: "Torchtune"
aliases: ["torchTune"]
summary: "PyTorch-ecosystem library of recipes and components for fine-tuning LLMs (full, LoRA, quantization-aware) with CLI-driven training runs."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["python", "open-source", "fine-tuning", "llm", "gpu-inference"]
maintainer:
  name: "PyTorch Foundation (Meta)"
  type: "foundation"
  url: "https://pytorch.org"
external_ids:
  github_repo: "meta-pytorch/torchtune"
  pypi_package: "torchtune"
  purl: "pkg:pypi/torchtune"
links:
  official_site: "https://pytorch.org/torchtune"
  documentation: "https://pytorch.org/torchtune/stable/"
  repository: "https://github.com/meta-pytorch/torchtune"
  changelog: "https://github.com/meta-pytorch/torchtune/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library; you pay for your own GPU compute and any hosted platforms separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Recipe-driven fine-tuning (stable recipes for popular open LLMs) built on PyTorch components."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.6.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-03-21"
fit:
  use_when:
    - {"statement": "You fine-tune LLMs with PyTorch-native recipes for full fine-tuning, LoRA, or quantized setups on your own GPUs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want maintained recipes plus modular components instead of assembling a training loop from scratch.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need vendor-hosted fine-tuning of a closed model via an API.", "evidence_ids": ["ev-001"]}
    - {"statement": "You prefer a GUI/no-code trainer or the Hugging Face TRL Trainer abstraction.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "PyTorch-native recipes and components trade against recipe/config churn; pin torchtune with torch and model artifacts together.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Torchtune recipes run on PyTorch tensors, distributed training, and checkpoint formats.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:trl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both fine-tune LLMs; Torchtune is PyTorch-recipe/CLI driven, TRL is Hugging Face Trainer based.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Torchtune offers PyTorch-official recipes while Axolotl offers a YAML-config training application.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:mlflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Load only trusted model/tokenizer artifacts, pin recipe and checkpoint revisions, and treat training data as sensitive until the tuned model is vetted."
evidence:
  - {"id": "ev-001", "claim": "Torchtune repository is BSD-3-Clause licensed and presents PyTorch-official fine-tuning recipes for LLMs.", "source_url": "https://github.com/meta-pytorch/torchtune", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Torchtune documentation describes recipes for full fine-tuning, LoRA, and related training workflows.", "source_url": "https://pytorch.org/torchtune/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official meta-pytorch/torchtune release v0.6.1 confirms latest stable version 0.6.1.", source_url: "https://github.com/meta-pytorch/torchtune/releases/tag/v0.6.1", source_tier: "tier1_official_primary", version_scope: "0.6.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official meta-pytorch/torchtune releases page publishes the Torchtune release history used for tracked majors, including the 0.x line."
    source_url: "https://github.com/meta-pytorch/torchtune/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares datasets as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares huggingface_hub[hf_transfer] as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares safetensors as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares tiktoken as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares tokenizers as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares numpy as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares tqdm as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares omegaconf as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares psutil as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares Pillow>=9.4.0 as a core dependency."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares mlflow under extra \"dev\"."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares pytest==7.4.0 under extra \"dev\"."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares pytest-cov under extra \"dev\"."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares pytest-mock under extra \"dev\"."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official meta-pytorch/torchtune pyproject.toml at tag v0.6.1 declares urllib3<2.0.0 under extra \"dev\"."
    source_url: "https://github.com/meta-pytorch/torchtune/blob/v0.6.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.1"
    observed_at: "2026-12-15"
unknowns:
  - "Recipe names, config keys, and supported model lists change per release; pin torchtune, torch, and model artifacts as a tested set."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "torchtune"
  install_command: "pip install torchtune"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a matching PyTorch GPU stack; pin torchtune+torch+tokenizer/model artifacts together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Torchtune

## Overview
Torchtune is the PyTorch project's library for fine-tuning large language models. It ships opinionated end-to-end recipes (full fine-tuning, LoRA, quantization-aware variants) plus modular components for models, tokenizers, losses, and optimizers, driven mainly through its `tune` CLI and recipe configs.

## When to use
- Fine-tuning open LLMs on your own GPUs with PyTorch-native, maintained recipes.
- Extending official recipes with torchtune's modular components.

## When to avoid
- API-only fine-tuning of closed vendor models.
- Teams that want a GUI trainer or Hugging Face Trainer abstractions instead of PyTorch recipes.

## Installation and setup
Install torchtune with a matching PyTorch GPU stack and download model/tokenizer artifacts per the recipe tutorial:
```bash
pip install torchtune
```

## Configuration and usage
Launch a recipe run (replace paths/flags with those from your pinned version's recipe tutorial):
```bash
# Example shape only: confirm the current recipe name and args for your pinned version.
tune run recipes/llama3_1/8B_full --recipe.args \
  model_path=/path/to/model.pt \
  tokenizer_path=/path/to/tokenizer.model \
  output_dir=/path/to/output
```

## Limitations and trade-offs
- Recipe and config churn across releases requires pinning torchtune, torch, and artifacts as one tested set.
- Torchtune provides training machinery, not data quality; curriculum and eval design remain your responsibility.

## Security and trust
- Only load model/tokenizer artifacts from trusted sources and pin revisions; checkpoints can carry code-bearing metadata in Python ecosystems.
- Keep training datasets containing secrets/PII out of shared checkpoints until leakage checks pass.

## Version notes
- Releases are versioned on GitHub/PyPI; pin the torchtune release whose recipe you tested, with matching torch.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Torchtune GitHub repository | https://github.com/meta-pytorch/torchtune | 2026-12-11 |
| `ev-002` | Torchtune documentation | https://pytorch.org/torchtune/stable/ | 2026-12-11 |

**Unknowns:** Recipe names, config keys, and supported model lists change per release; pin torchtune, torch, and model artifacts as a tested set. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
