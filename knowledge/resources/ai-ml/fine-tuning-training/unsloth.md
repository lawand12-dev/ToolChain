---
schema_version: 2.0.0
id: tech:unsloth
record_revision: 4
kind: library
name: Unsloth
aliases:
  - Unsloth AI
summary: Python fine-tuning library with hand-written Triton GPU kernels that accelerates LoRA, QLoRA, and GRPO training while cutting VRAM usage on open-weight LLMs.
primary_category: ai-ml
subcategory: fine-tuning-training
tags:
  - open-source
  - python
  - fine-tuning
  - open-weights
  - gpu-inference
  - y-combinator
maintainer:
  name: Unsloth AI
  type: company
  url: https://unsloth.ai
external_ids:
  github_repo: unslothai/unsloth
  purl: pkg:pypi/unsloth
  pypi_package: unsloth
  context7_id: /unslothai/unsloth
links:
  official_site: https://unsloth.ai
  documentation: https://docs.unsloth.ai
  repository: https://github.com/unslothai/unsloth
  changelog: https://github.com/unslothai/unsloth/releases
  pricing: https://unsloth.ai/pricing
  security_advisories: https://github.com/unslothai/unsloth/security
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Core single-GPU Python library is Apache-2.0; multi-GPU enterprise acceleration and managed training features are commercial.
  status: verified
  evidence_ids:
    - ev-001
  tiers:
    - name: Unsloth (open-source framework)
      price_usd_month: 0
      summary: Open-source framework for running and training LLMs on your own local hardware.
    - name: Unsloth Desktop
      price_usd_month: 0
      summary: Free, open-source app for Mac, Windows and Linux.
platforms:
  - linux
  - windows
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Widely used for fast single-GPU LoRA/QLoRA SFT and RL fine-tuning with direct GGUF and vLLM export.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: calver
  latest_stable: 2026.11.13
  tracked_majors: [{"major": "2026", "status": "current", "released_at": "2026-01-04"}]
  lts: null
fit:
  use_when:
    - statement: You want to fine-tune open-weight LLMs (Qwen3, Llama, DeepSeek distilled) on a single consumer or cloud GPU with significantly lower VRAM usage.
      evidence_ids:
        - ev-001
    - statement: You want direct export from fine-tuned LoRA adapters into Ollama GGUF or vLLM-ready safetensors.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need open-source distributed multi-node FSDP/DeepSpeed cluster training across dozens of GPUs (consider Axolotl).
      evidence_ids:
        - ev-001
    - statement: Prompt engineering or hybrid RAG already solves the task without maintaining custom fine-tuned weights.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Open-source Unsloth optimizes primarily for single-GPU efficiency; multi-GPU distributed features live in commercial tiers or require alternative trainers.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:axolotl
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: YAML-driven multi-GPU DeepSpeed/FSDP fine-tuning alternative.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:qwen
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Supports Qwen3 LoRA/QLoRA and GRPO fine-tuning out of the box.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Unsloth is a Python library for fine-tuning language models.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:diffusers
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:trl
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:structlog
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: 4.9
  permissions_required:
    - gpu_compute
    - filesystem_write
  trust_notes: Audit training datasets for PII and prompt-injection poison before fine-tuning; pin PyTorch, Triton, and Unsloth versions for reproducible runs.
evidence:
  - id: ev-001
    claim: Unsloth (PyPI 2026.11.13) is an Apache-2.0 Python library accelerating LoRA, QLoRA, and RL fine-tuning with custom Triton kernels.
    source_url: https://docs.unsloth.ai
    source_tier: tier1_official_primary
    version_scope: 2026.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for Unsloth lists versioned releases and changes.
    source_url: https://github.com/unslothai/unsloth/releases
    source_tier: tier1_official_primary
    version_scope: 2026.11.13
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official repository for Unsloth contains source code, README, and project documentation.
    source_url: https://github.com/unslothai/unsloth
    source_tier: tier1_official_primary
    version_scope: 2026.11.13
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official security page for Unsloth provides the project vulnerability reporting and advisory channel.
    source_url: https://github.com/unslothai/unsloth/security
    source_tier: tier1_official_primary
    version_scope: 2026.11.13
    observed_at: 2026-12-11
  - id: "ev-005"
    claim: "Official unslothai/unsloth releases page publishes the 2026.x release history used for tracked majors."
    source_url: "https://github.com/unslothai/unsloth/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official unslothai/unsloth releases page publishes the 2026.x release history used for tracked majors."
    source_url: "https://github.com/unslothai/unsloth/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: "Official Y Combinator directory page lists this company in the Summer 2024 batch (Active)."
    source_url: https://www.ycombinator.com/companies/unsloth-ai
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-008"
    claim: "Official unsloth package manifest lists wheel>=0.42.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official unsloth package manifest lists packaging==26.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official unsloth package manifest lists torch==2.10.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official unsloth package manifest lists numpy as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official unsloth package manifest lists tqdm as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official unsloth package manifest lists psutil as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official unsloth package manifest lists protobuf as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official unsloth package manifest lists datasets==4.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official unsloth package manifest lists accelerate>=0.34.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official unsloth package manifest lists peft>=0.18.0,!=0.11.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official unsloth package manifest lists huggingface-hub>=0.34.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official unsloth package manifest lists diffusers>=0.39.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official unsloth package manifest lists trl>=0.18.2,!=0.19.0,<=1.20.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official unsloth package manifest lists typer>=0.19.0,<0.29 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official unsloth package manifest lists rich as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official unsloth package manifest lists pydantic as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official unsloth package manifest lists pyyaml as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official unsloth package manifest lists nest-asyncio as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official unsloth package manifest lists structlog>=24.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official unsloth package manifest lists click>=8.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official unsloth package manifest lists fastapi==0.141.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official unsloth package manifest lists uvicorn==0.52.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official unsloth package manifest lists matplotlib==3.10.9 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official unsloth package manifest lists pandas==2.3.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/unslothai/unsloth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-032
    claim: 'Staging draft evidence: context draft applied to tech:unsloth: pricing.tiers (source: https://unsloth.ai/docs).'
    source_url: https://unsloth.ai/docs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - Exact speedup and VRAM savings depend on model architecture, sequence length, and CUDA/PyTorch driver pairings.
spec:
  package_ecosystem: pypi
  package_name: unsloth
  install_command: pip install unsloth
  module_formats:
    - python-wheel
  runtime_requirements: Python >=3.10, CUDA GPU (NVIDIA) or supported ROCm/Intel accelerator
---

# Unsloth

## Overview
Unsloth is an Apache-2.0 Python library that patches Hugging Face Transformers and TRL with custom Triton GPU kernels to accelerate SFT, LoRA, QLoRA, DPO, and GRPO fine-tuning while cutting GPU memory consumption. It exports merged models directly to `safetensors` for vLLM or quantized GGUF for Ollama.

## When to use
- Rapid single-GPU fine-tuning experiments on 4B to 32B open-weight models using consumer RTX GPUs or single A100/H100 instances.
- Teams needing built-in GGUF export for local deployment immediately after training.

## When to avoid
- Large-scale multi-node pretraining or distributed FSDP/DeepSpeed jobs where Axolotl or TorchTitan provides open-source multi-GPU orchestration.
- Problems better solved with retrieval (RAG) or structured prompting before paying the maintenance cost of custom weights.

## Installation and setup
```bash
pip install unsloth
```

## Configuration and usage
```python
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="Qwen/Qwen3-8B",
    max_seq_length=4096,
    load_in_4bit=True,
)
model = FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)
```

## Limitations and trade-offs
- Monkey-patches specific `transformers` and `trl` internals, so strict dependency pinning in `uv.lock` or containers is important.
- Open-source kernel optimizations focus primarily on single-GPU workflows.

## Security and trust
- Sanitize fine-tuning corpora against leaked secrets, customer PII, and poisoned instructions before training.
- Always run held-out safety and regression benchmarks on merged weights before promoting to production inference.

## Version notes
- `unsloth 2026.11.13` (verified 2026-12-01 via PyPI): calendar-versioned active release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 Triton fine-tuning library (`unsloth 2026.11.13`) | Unsloth docs / PyPI | 2026-12-01 |
| `ev-002` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Exact speedup and VRAM savings depend on model architecture, sequence length, and CUDA/PyTorch driver pairings.
