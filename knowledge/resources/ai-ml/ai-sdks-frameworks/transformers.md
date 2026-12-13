---
schema_version: "2.0.0"
id: "tech:transformers"
record_revision: 2
kind: "library"
name: "Hugging Face Transformers"
aliases: ["transformers", "HF Transformers"]
summary: "Apache-2.0 Python library providing pretrained transformer models for text, vision, and audio tasks behind unified pipeline and Trainer APIs."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "llm-sdk", "python", "llm", "fine-tuning"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  github_repo: "huggingface/transformers"
  purl: "pkg:pypi/transformers"
  pypi_package: "transformers"
  context7_id: "/huggingface/transformers"
links:
  official_site: "https://huggingface.co/docs/transformers"
  documentation: "https://huggingface.co/docs/transformers/index"
  repository: "https://github.com/huggingface/transformers"
  changelog: "https://github.com/huggingface/transformers/releases"
  security_advisories: "https://github.com/huggingface/transformers/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; individual pretrained checkpoints carry their own model licenses, and Hub hosting/API usage may be billed by Hugging Face."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained flagship ML library; v5.27.0 verified on 2026-12-11 via GitHub releases and PyPI transformers 5.27.0."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.27.0"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need pretrained encoder/decoder/vision/audio models with a common load-tokenize-generate API and thousands of community checkpoints."
      evidence_ids: ["ev-002"]
    - statement: "You are fine-tuning or evaluating open-weight models and want Trainer, datasets integration, and PEFT-compatible workflows in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hosted chat API with provider keys only; use a model-provider SDK instead of downloading weights."
      evidence_ids: ["ev-002"]
    - statement: "Your workload is high-throughput production serving that needs a dedicated inference engine rather than eager PyTorch execution."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Model coverage and ecosystem depth trade off against large dependency trees (PyTorch/TorchVision/tokenizers) and per-checkpoint license review."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: ">=5.0"
    target_version_range: ">=3.10"
    conditions: "Transformers is a Python library built on PyTorch; install with a compatible CPython version."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:vllm"
    relation: "alternative_to"
    source_version_range: ">=5.0"
    target_version_range: null
    conditions: "Transformers loads weights for training/evaluation locally; vLLM serves generation at production throughput instead."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:qwen"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Transformers ships model implementations for Qwen architectures alongside other open-weight models."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:torchaudio
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:faiss
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:deepspeed
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: 6.2
  permissions_required: ["filesystem_read_write", "outbound_https", "gpu_optional"]
  trust_notes: "Only load model weights from trusted repos and prefer safetensors over pickle checkpoints; review each checkpoint's model license before redistribution."
evidence:
  - id: "ev-001"
    claim: "Transformers v5.27.0 is published on GitHub under Apache-2.0, matching PyPI transformers 5.27.0."
    source_url: "https://github.com/huggingface/transformers/releases/tag/v5.27.0"
    source_tier: "tier1_official_primary"
    version_scope: "5.27.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Transformers documentation covers pipelines, AutoModel loading, generation, Trainer fine-tuning, and hundreds of architectures/checkpoints."
    source_url: "https://huggingface.co/docs/transformers/index"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Hugging Face Transformers lists versioned releases and changes."
    source_url: "https://github.com/huggingface/transformers/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Hugging Face Transformers describes the product, its features, and intended use."
    source_url: "https://huggingface.co/docs/transformers"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires huggingface-hub>=2.4.0,<3.0."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires numpy>=1.17."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires packaging>=20.0."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires pyyaml>=5.1."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires regex>=2025.10.22."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires tokenizers>=0.23.1,<0.24.0."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires typer."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires safetensors>=0.8.0."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires tqdm>=4.60."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires torch>=2.6; extra == \"torch\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires accelerate>=1.1.0; extra == \"torch\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires Pillow>=10.0.1,<=15.0; extra == \"vision\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires torchaudio; extra == \"audio\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires av; extra == \"video\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires datasets>=2.15.0; extra == \"quality\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires ruff==0.14.10; extra == \"quality\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires GitPython<3.1.19; extra == \"quality\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires urllib3<2.0.0; extra == \"quality\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires rich; extra == \"quality\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires protobuf; extra == \"sentencepiece\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires tiktoken; extra == \"tiktoken\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires jinja2>=3.1.6; extra == \"chat_template\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires scikit-learn; extra == \"sklearn\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires faiss-cpu; extra == \"retrieval\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires deepspeed>=0.9.3; extra == \"deepspeed\"."
    source_url: https://github.com/huggingface/transformers/blob/v5.27.0/setup.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Per-checkpoint licenses and gated-repo terms vary by model; check each model's card before commercial use."
spec:
  package_ecosystem: "PyPI"
  package_name: "transformers"
  install_command: "pip install transformers==5.27.0 torch"
  module_formats: ["sdist", "wheel"]
  runtime_requirements: "Python >=3.10 with PyTorch; GPU libraries optional for accelerated inference/training"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Hugging Face Transformers

## Overview
Transformers is Hugging Face's Apache-2.0 Python library — the standard toolkit for downloading, loading, fine-tuning, and generating with pretrained transformer models across NLP, vision, audio, and multimodal tasks. A unified API (`AutoModel`, tokenizers, `pipeline`) covers thousands of community checkpoints on the Hub, while the Trainer abstracts the training loop for supervised fine-tuning and the model-generation utilities handle decoding strategies. It is where most open-weight models first land before being packaged into serving engines.

## When to use
- Prototyping, fine-tuning (full or LoRA via PEFT), or evaluating open-weight models locally.
- Classification, embeddings, summarization, translation, ASR, and image tasks via ready-made pipelines.
- Research code that must swap architectures/checkpoints behind one API.

## When to avoid
- Managed chat APIs — provider SDKs are simpler when you do not need the weights.
- Latency-critical serving at scale — export weights to vLLM/SGLang or a hosted inference service.

## Installation and setup
Install the pinned library with PyTorch for your platform:

```bash
pip install transformers==5.27.0 torch
```

CPU-only installs work for inference prototyping; GPU training needs the matching CUDA build of PyTorch from pytorch.org.

## Configuration and usage
Run a text-generation pipeline against a Hub checkpoint:

```python
from transformers import pipeline

generator = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-0.5B-Instruct",
    device_map="auto",
)
result = generator(
    [{"role": "user", "content": "Explain HTTP caching in one paragraph."}],
    max_new_tokens=120,
)
print(result[0]["generated_text"][-1]["content"])
```

For training, subclass `transformers.Trainer` with a `TrainingArguments` dataclass configuration (`per_device_train_batch_size`, `learning_rate`, `num_train_epochs`) and a Hugging Face `Dataset` — checkpoint license review applies before any redistribution of fine-tuned weights.

## Limitations and trade-offs
- Heavyweight dependency tree (PyTorch alone is gigabytes with CUDA wheels).
- Eager-mode generation is convenient but slower than dedicated serving stacks.
- The library license (Apache-2.0) does not cover individual checkpoints; many carry custom or gated terms.

## Security and trust
- Load only `safetensors` weights from trusted repositories; treat pickle (`.bin`) checkpoints as code execution.
- Pin model revisions (`revision=`) in production code so Hub updates cannot silently change weights.
- Scan datasets for PII before fine-tuning and sharing checkpoints.

## Version notes
- `v5.27.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0; PyPI `transformers` 5.27.0).
- Major lines (4.x to 5.x) have carried breaking API changes; pin major/minor in training code and read migration notes before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v5.27.0` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Pipelines, AutoModel, Trainer, checkpoint ecosystem | huggingface.co/docs/transformers | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Each checkpoint's license/gating varies; check the model card before use.
