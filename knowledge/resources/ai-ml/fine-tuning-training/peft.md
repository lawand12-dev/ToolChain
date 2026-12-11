---
schema_version: 2.0.0
id: tech:peft
record_revision: 1
kind: library
name: PEFT
aliases:
- huggingface-peft
- parameter-efficient-finetuning
summary: Hugging Face library for parameter-efficient fine-tuning (LoRA, QLoRA and adapters) of pre-trained models with minimal trainable parameters.
primary_category: ai-ml
subcategory: fine-tuning-training
tags:
- open-source
- fine-tuning
- python
- llm-sdk
maintainer:
  name: Hugging Face
  type: company
  url: https://huggingface.co
external_ids:
  github_repo: huggingface/peft
  pypi_package: peft
  purl: pkg:pypi/peft@0.22.0
  context7_id: /huggingface/peft
links:
  official_site: https://huggingface.co/docs/peft
  documentation: https://huggingface.co/docs/peft/quicktour
  repository: https://github.com/huggingface/peft
  changelog: https://github.com/huggingface/peft/releases
  security_advisories: https://github.com/huggingface/peft/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source library.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: v0.22.0 verified on GitHub (huggingface/peft) on 2026-12-11 under Apache-2.0.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.22.0
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: 'You fine-tune open-weight LLMs efficiently: LoRA/QLoRA adapters train a fraction of parameters on a single GPU and merge back for serving.'
    evidence_ids:
    - ev-002
  - statement: You build training code programmatically (custom loops with Transformers/TRL) and want the reference PEFT implementation, not a config-driven CLI.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want a zero-code YAML training harness with data pipelines and launchers included; Axolotl/Unsloth/LLaMA-Factory wrap that for you.
    evidence_ids:
    - ev-002
  - statement: You need full fine-tuning quality on every parameter and have the compute; PEFT is a capacity/quality trade-off, not a free win.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Dramatic memory/compute savings and swappable adapters, at the cost of adapter capacity limits and quantization/backend compatibility homework.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:trl
  relation: works_with
  source_version_range: '>=0.19'
  target_version_range: 0.x
  conditions: TRL's SFT/DPO trainers integrate PEFT trainers/models for LoRA-based alignment runs.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:axolotl
  relation: alternative_to
  source_version_range: '>=0.19'
  target_version_range: null
  conditions: Axolotl is a batteries-included YAML training CLI (PEFT under the hood); PEFT is the programmatic library underneath such tools.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:transformers
  relation: works_with
  source_version_range: '>=0.19'
  target_version_range: null
  conditions: PEFT wraps Hugging Face Transformers models (AutoModelForCausalLM) and merges/saves adapters in HF formats.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:unsloth
  relation: alternative_to
  source_version_range: '>=0.19'
  target_version_range: null
  conditions: Unsloth accelerates LoRA training with Triton kernels; PEFT is the framework-agnostic reference implementation.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: pypi
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - gpu_access
  - outbound_network
  trust_notes: 'The risk is data, not code: fine-tuning datasets and base-model weights should come from pinned, trusted sources; adapters trained on sensitive data can memorize it — apply the same controls as to the raw data.'
evidence:
- id: ev-001
  claim: PEFT v0.22.0 is published on GitHub (huggingface/peft) under Apache-2.0.
  source_url: https://github.com/huggingface/peft/releases
  source_tier: tier1_official_primary
  version_scope: 0.22.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official PEFT documentation catalogs methods (LoRA, QLoRA, IA3, prompt tuning and more) and their trade-offs.
  source_url: https://huggingface.co/docs/peft
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official PEFT quicktour demonstrates wrapping a Transformers model, training an adapter, and merging it.
  source_url: https://huggingface.co/docs/peft/quicktour
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official PEFT LoRA documentation covers target modules, rank (r), alpha, and dropout configuration.
  source_url: https://huggingface.co/docs/peft/main/en/package_reference/lora
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
unknowns:
- Quantization/backend matrix (bitsandbytes, GPTQ/AWQ, per-device support) shifts per release; check the exact method+backend support table for your GPU stack.
spec:
  package_ecosystem: PyPI
  package_name: peft
  install_command: pip install peft==0.22.0
  module_formats:
  - python_package
  - adapter_checkpoint
  runtime_requirements: Python >=3.10, PyTorch >=2.0, transformers; CUDA required for large-model training
  tree_shakeable: false
  typescript_types: null
  zero_dependencies: false
---

# PEFT

## Overview
PEFT (Parameter-Efficient Fine-Tuning) is Hugging Face's library implementing methods that freeze the base model and train a tiny adapter instead: LoRA injects low-rank trainable matrices into attention/MLP projections, QLoRA pairs LoRA with 4-bit quantized frozen weights, and the catalog extends to IA3, prompt/prefix tuning, and more. Adapters save/load/merge in the Hugging Face ecosystem and compose with Transformers models and TRL trainers. It is the library other fine-tuning tools build on, and the default answer to 'fine-tune an LLM on one GPU'.

## When to use
- You fine-tune open-weight LLMs efficiently: LoRA/QLoRA adapters train a fraction of parameters on a single GPU and merge back for serving.
- You build training code programmatically (custom loops with Transformers/TRL) and want the reference PEFT implementation, not a config-driven CLI.
- You ship many small task adapters against one frozen base model and swap adapters at serving time.

## When to avoid
- You want a zero-code YAML training harness with data pipelines and launchers included; Axolotl/Unsloth/LLaMA-Factory wrap that for you.
- You need full fine-tuning quality on every parameter and have the compute; PEFT is a capacity/quality trade-off, not a free win.

## Installation and setup
Install the pinned PEFT with its training stack:

```bash
pip install peft==0.22.0 transformers trl bitsandbytes
```

## Configuration and usage
Wrap a causal LM with a LoRA adapter and inspect what actually trains (canonical PEFT quicktour pattern):

```python
import torch
from transformers import AutoModelForCausalLM
from peft import LoraConfig, get_peft_model

base = AutoModelForCausalLM.from_pretrained('meta-llama/Llama-3.1-8B', torch_dtype=torch.bfloat16, device_map='auto')
config = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, target_modules=['q_proj', 'v_proj'], task_type='CAUSAL_LM')
model = get_peft_model(base, config)
model.print_trainable_parameters()  # ~0.1% trainable for a 8B base at r=16
```

## Limitations and trade-offs
- Adapter capacity is finite: narrow rank/undertrained adapters underperform full fine-tuning on knowledge-heavy tasks.
- QLoRA quality depends on quantization backend support (bitsandbytes/CUDA); CPU/MPS paths are limited or absent.
- Merging adapters changes weight files — keep the adapter artifacts and training config for provenance/reproducibility.

## Security and trust
- Pin base-model revisions (`revision=`) and dataset sources; adapters faithfully absorb biases and any secrets present in training text.
- Treat saved adapters as model artifacts with the same signing/scanning discipline as weights; loading untrusted checkpoints executes pickle code paths in older stacks — prefer safetensors.

## Version notes
`v0.22.0` (2026-11-19) is the latest verified stable release as of 2026-12-11.
Pin `peft` jointly with `transformers`/`trl` versions; trainer integrations move quickly across releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PEFT v0.22.0 is published on GitHub (huggingface/peft) under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official PEFT documentation catalogs methods (LoRA, QLoRA, IA3, prompt tuning and more) and their trade-offs. | huggingface.co | 2026-12-11 |
| `ev-003` | Official PEFT quicktour demonstrates wrapping a Transformers model, training an adapter, and merging it. | huggingface.co | 2026-12-11 |
| `ev-004` | Official PEFT LoRA documentation covers target modules, rank (r), alpha, and dropout configuration. | huggingface.co | 2026-12-11 |

**Unknowns:** Quantization/backend matrix (bitsandbytes, GPTQ/AWQ, per-device support) shifts per release; check the exact method+backend support table for your GPU stack.
