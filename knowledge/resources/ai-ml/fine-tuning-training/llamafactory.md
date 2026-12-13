---
schema_version: "2.0.0"
id: "tech:llamafactory"
record_revision: 1
kind: "library"
name: "LLaMA Factory"
aliases: ["LLaMA-Factory", "llamafactory"]
summary: "Apache-2.0 open-source framework unifying efficient fine-tuning of 100+ LLMs/VLMs (LoRA, QLoRA, full FT, DPO) with CLI and Web UI."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning", "cli-first", "llm", "open-weights"]
maintainer:
  name: "LLaMA Factory Contributors (hiyouga)"
  type: "community"
  url: "https://github.com/hiyouga/LLaMAFactory"
external_ids:
  github_repo: "hiyouga/LLaMAFactory"
  pypi_package: "llamafactory"
  purl: "pkg:pypi/llamafactory"
links:
  official_site: null
  documentation: "https://llamafactory.readthedocs.io/en/latest/"
  repository: "https://github.com/hiyouga/LLaMAFactory"
  changelog: "https://github.com/hiyouga/LLaMAFactory/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source framework; GPU/cloud compute for training is billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Unified efficient fine-tuning framework whose repository is Apache-2.0; base-model licences still apply per model."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-05-16"
fit:
  use_when:
    - {"statement": "You want one CLI/Web-UI-driven framework covering SFT, LoRA/QLoRA, full fine-tuning, and preference tuning for many model families.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need production multi-node YAML reproducibility (Axolotl) or single-GPU kernel speed (Unsloth) as the primary emphasis.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Broad model/method coverage trades against depth in any single recipe; validate chat templates per model.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Axolotl emphasises declarative multi-GPU YAML configs over LLaMA Factory's unified CLI/Web UI.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:unsloth", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Unsloth emphasises single-GPU Triton-accelerated fine-tuning speed.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:trl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "TRL provides lower-level post-training components rather than a unified app.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:fire
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:gradio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:sse-starlette
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:torchaudio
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
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_write", "network_access"]
  trust_notes: "Follow each base model's licence, pin dataset/model revisions, and avoid trust_remote_code on unvetted checkpoints."
evidence:
  - {"id": "ev-001", "claim": "The LLaMA Factory repository is licensed under Apache-2.0 while noting model weights keep their own licences.", "source_url": "https://github.com/hiyouga/LLaMAFactory", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official LLaMA Factory documentation covers supported models, training methods (SFT/LoRA/DPO), and CLI/Web UI workflows.", "source_url": "https://llamafactory.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms llamafactory latest stable version 0.9.5 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/llamafactory/json","source_tier":"tier2_registry_advisory","version_scope":"0.9.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:llamafactory: versions.tracked_majors (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: accelerate<=1.11.0,>=1.3.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:av for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: av<=16.0.0,>=10.0.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: datasets<=4.0.0,>=2.16.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: fastapi (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:fire for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: fire (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:gradio for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: gradio<=5.50.0,>=4.38.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: matplotlib>=3.7.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: numpy (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:omegaconf for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: omegaconf (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: packaging (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: pandas (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: peft<=0.18.1,>=0.18.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: protobuf (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: pydantic (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: pyyaml (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: safetensors (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: scipy (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:sse-starlette for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: sse-starlette (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: tiktoken (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: torch>=2.4.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:torchaudio for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: torchaudio>=2.4.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: transformers!=4.52.0,!=4.57.0,<=5.6.0,>=4.55.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:trl for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: trl<=0.24.0,>=0.18.0 (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:llamafactory: PyPI requires_dist of llamafactory@0.9.5: uvicorn (source: https://pypi.org/pypi/llamafactory/json).'
    source_url: https://pypi.org/pypi/llamafactory/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; the project is normally installed from the Git repository — pin the commit you use.", "Base-model licences (Llama Community, DeepSeek, Gemma, etc.) apply to weights independently of this Apache-2.0 codebase."]
spec:
  package_ecosystem: "PyPI"
  package_name: "llamafactory"
  install_command: "git clone https://github.com/hiyouga/LLaMAFactory.git && cd LLaMAFactory && pip install -e '.[torch,metrics]'"
  module_formats: ["wheel", "sdist"]
  runtime_requirements: "Python with PyTorch; CUDA-matched environment for GPU training"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# LLaMA Factory

## Overview
LLaMA Factory is an Apache-2.0 open-source framework (by hiyouga) unifying efficient fine-tuning of 100+ large language and vision-language models. It exposes YAML/CLI and a Web UI (LLaMA Board) over methods including SFT, LoRA/QLoRA, full fine-tuning, and DPO/PPO-style preference tuning, built on Transformers/TRL/PEFT-style components. The codebase licence is Apache-2.0; each base model's weights keep their own licence.

## When to use
- Teams wanting one UI/CLI to fine-tune many model families with LoRA/QLoRA or full-parameter SFT.
- Prototyping/evaluating dataset + method combinations before hardening a production recipe.

## When to avoid
- Multi-node production training where Axolotl's YAML/DeepSpeed emphasis fits better.
- Single-GPU speed-critical runs where Unsloth's kernels lead.

## Installation and setup
```bash
git clone https://github.com/hiyouga/LLaMAFactory.git
cd LLaMAFactory
pip install -e '.[torch,metrics]'
```

## Configuration and usage
```bash
llamafactory-cli train examples/train_lora/llama3_lora_sft.yaml
# Web UI:
llamafactory-cli webui
```

## Limitations and trade-offs
- Very broad coverage means per-model chat templates/datasets need verification; defaults misfire silently.
- Install-from-git workflow requires pinning commits and matching PyTorch/CUDA builds yourself.

## Security and trust
- Check each base model's licence before commercial use of fine-tuned weights.
- Pin dataset and model revisions; scrub training JSONL for secrets before launching jobs.

## Version notes
- No exact latest-stable version is asserted here; pin a git commit. Apache-2.0 codebase licence per the official repository.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | https://github.com/hiyouga/LLaMAFactory | 2026-12-11 |
| `ev-002` | Official documentation | https://llamafactory.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; the project is normally installed from the Git repository — pin the commit you use. Base-model licences (Llama Community, DeepSeek, Gemma, etc.) apply to weights independently of this Apache-2.0 codebase.
