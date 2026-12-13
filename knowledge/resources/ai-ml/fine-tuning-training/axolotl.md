---
schema_version: 2.0.0
id: tech:axolotl
record_revision: 1
kind: developer_tool
name: Axolotl
aliases:
  - Axolotl AI
  - axolotl-ai-cloud/axolotl
summary: Declarative YAML-driven open-source LLM post-training toolkit supporting multi-GPU FSDP, DeepSpeed, LoRA/QLoRA, DPO, and GRPO pipelines.
primary_category: ai-ml
subcategory: fine-tuning-training
tags:
  - open-source
  - python
  - cli-first
  - fine-tuning
  - open-weights
  - gpu-inference
maintainer:
  name: Axolotl AI
  type: community
  url: https://axolotl.ai
external_ids:
  context7_id: /axolotl-ai-cloud/axolotl
  github_repo: axolotl-ai-cloud/axolotl
  purl: pkg:pypi/axolotl
  pypi_package: axolotl
links:
  official_site: https://axolotl.ai
  documentation: https://docs.axolotl.ai
  repository: https://github.com/axolotl-ai-cloud/axolotl
  changelog: https://github.com/axolotl-ai-cloud/axolotl/releases
  pricing: null
  security_advisories: https://github.com/axolotl-ai-cloud/axolotl/security
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Fully open-source under Apache-2.0 for single-GPU and multi-node distributed training.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Standard reproducible YAML trainer for multi-GPU open-weight post-training on PyTorch, DeepSpeed, and FSDP.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.21.1
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2024-11-08"}]
  lts: null
fit:
  use_when:
    - statement: You want reproducible, Git-versioned YAML training configs supporting multi-GPU FSDP, DeepSpeed ZeRO, sequence packing, and FlashAttention.
      evidence_ids:
        - ev-001
    - statement: You need an Apache-2.0 multi-node post-training pipeline for full fine-tuning, LoRA/QLoRA, or preference alignment (DPO/GRPO).
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You only need a quick single-GPU notebook workflow with minimal config boilerplate (Unsloth is often simpler for single-GPU runs).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Rich YAML configuration surface and CUDA/FlashAttention container dependencies take longer to set up than single-GPU notebook libraries.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:unsloth
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Single-GPU Triton-kernel fine-tuning alternative.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Axolotl is a Python fine-tuning framework installed and configured from Python tooling.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:qwen
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Axolotl provides training recipes for fine-tuning Qwen open-weight models.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:trl
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:gradio
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:fire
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
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:antlr4-python3-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:deepspeed
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - gpu_compute
    - filesystem_write
    - network_access
  trust_notes: Run training in pinned official Docker images, avoid trust_remote_code on unvetted repos, and audit Hugging Face dataset revisions.
evidence:
  - id: ev-001
    claim: Axolotl v0.21.1 is an Apache-2.0 CLI and YAML toolkit for distributed LLM fine-tuning (LoRA, QLoRA, FSDP, DeepSpeed, DPO).
    source_url: https://github.com/axolotl-ai-cloud/axolotl/releases
    source_tier: tier1_official_primary
    version_scope: 0.21.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official documentation for Axolotl describes setup, features, and usage workflows.
    source_url: https://docs.axolotl.ai
    source_tier: tier1_official_primary
    version_scope: 0.21.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for Axolotl describes the product, its features, and intended use.
    source_url: https://axolotl.ai
    source_tier: tier1_official_primary
    version_scope: 0.21.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for Axolotl contains source code, README, and project documentation.
    source_url: https://github.com/axolotl-ai-cloud/axolotl
    source_tier: tier1_official_primary
    version_scope: 0.21.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: torch<2.15.0,>=2.13.0 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: packaging==26.0 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: huggingface_hub>=1.31.0 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: peft==0.21.2 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tokenizers for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: tokenizers==0.23.3 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: transformers==5.20.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: accelerate==1.15.0 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: datasets==5.0.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:trl for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: trl==1.14.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:gradio for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: gradio==6.29.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: pydantic==2.13.5 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:fire for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: fire (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: PyYAML==6.0.3 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: requests (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: colorama (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: numba<1.0,>=0.63.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: numpy<3.0,>=2.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: typer==0.25.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: scipy (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: python-dotenv==1.0.1 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: s3fs==2025.10.0 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: zstandard==0.22.0 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:antlr4-python3-runtime for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: antlr4-python3-runtime==4.13.2 (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: boto3>=1.35; extra == "coreweave" (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:deepspeed for tech:axolotl: PyPI requires_dist of axolotl@0.21.1: deepspeed<0.20.0,>=0.18.6; extra == "deepspeed" (source: https://pypi.org/pypi/axolotl/json).'
    source_url: https://pypi.org/pypi/axolotl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact GPU VRAM scaling depends on FlashAttention version, DeepSpeed ZeRO stage, and sample packing length.
spec:
  interface: cli
  install_methods:
    - pip install axolotl
    - docker pull axolotlai/axolotl:main-latest
  primary_workflows:
    - sft-fine-tuning
    - qlora-training
    - dpo-alignment
    - multi-gpu-fsdp
  config_files:
    - config.yaml
    - deepspeed_configs/*.json
---

# Axolotl

## Overview
Axolotl is an Apache-2.0 command-line toolkit for post-training open-weight language models using declarative YAML configuration files. It integrates Hugging Face Transformers, PEFT, DeepSpeed, PyTorch FSDP, sample packing, and FlashAttention so teams can reproduce multi-GPU training runs directly from Git.

## When to use
- Multi-GPU and multi-node fine-tuning clusters requiring reproducible YAML configs checked into version control.
- Full-parameter fine-tuning, LoRA/QLoRA, DPO, or multimodal post-training on Linux GPU containers.

## When to avoid
- Lightweight single-GPU prototyping where a notebook library like Unsloth gets started faster.
- Use cases where prompt engineering or RAG has not yet been benchmarked as a baseline.

## Installation and setup
```bash
docker run --gpus all -it axolotlai/axolotl:main-latest
# or in a CUDA-matched Python environment:
pip install --no-build-isolation axolotl[flash-attn,deepspeed]
```

## Configuration and usage
```yaml
base_model: Qwen/Qwen3-8B
adapter: lora
lora_r: 32
lora_alpha: 64
sequence_len: 4096
sample_packing: true
datasets:
  - path: ./data/train.jsonl
    type: chat_template
```
```bash
axolotl train config.yaml
```

## Limitations and trade-offs
- Requires matching CUDA, PyTorch, and `flash-attn` binary builds; official Docker images prevent most environment drift.
- Large config surface can fail silently if chat templates do not match the base model's tokenizer.

## Security and trust
- Pin dataset and model revisions explicitly in YAML and scan training JSONL files for sensitive credentials before launching jobs.

## Version notes
- `v0.21.1` (verified 2026-12-01 via GitHub Releases on `axolotl-ai-cloud/axolotl`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 YAML fine-tuning CLI (`v0.21.1`) | GitHub Releases / docs | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact GPU VRAM scaling depends on FlashAttention version, DeepSpeed ZeRO stage, and sample packing length.
