---
schema_version: 2.0.0
id: tech:unsloth
record_revision: 3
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
  last_verified_at: '2026-12-12'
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
  - id: ev-005
    claim: "Tracked majors (2026) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/unsloth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (2026) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/unsloth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Official Y Combinator directory page lists this company in the Summer 2024 batch (Active)."
    source_url: https://www.ycombinator.com/companies/unsloth-ai
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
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
