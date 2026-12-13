---
schema_version: "2.0.0"
id: "tech:trl"
record_revision: 1
kind: "library"
name: "TRL"
aliases: ["trl", "Transformer Reinforcement Learning"]
summary: "TRL is Hugging Face's library for training transformer language models with SFT, DPO, GRPO, and other post-training methods on top of Transformers."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["open-source", "python", "fine-tuning"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  github_repo: "huggingface/trl"
  purl: "pkg:pypi/trl"
  pypi_package: "trl"
  context7_id: "/huggingface/trl"
links:
  official_site: "https://huggingface.co/docs/trl"
  documentation: "https://huggingface.co/docs/trl/index"
  repository: "https://github.com/huggingface/trl"
  changelog: "https://github.com/huggingface/trl/releases"
  security_advisories: "https://github.com/huggingface/trl/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; you pay for your own GPU compute and any hosted training platforms separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Hugging Face with frequent releases; v1.20.0 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.20.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You fine-tune open-weight LLMs with SFT, DPO, GRPO, or related post-training recipes using Hugging Face Transformers datasets and models."
      evidence_ids: ["ev-002"]
    - statement: "You want maintained Trainer-based implementations with chat templating, completion-only loss masking, and evaluation hooks for preference and RL training."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need API-based fine-tuning of a closed vendor model, where the provider's own fine-tuning endpoint removes local training entirely."
      evidence_ids: ["ev-002"]
    - statement: "Your team needs a no-code GUI training workflow rather than a Python library integrated with your data pipeline."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "TRL gives first-party, well-tested post-training algorithms on the HF stack, at the cost of rapid API churn across minor versions that requires pinning and regression evals."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:axolotl"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Both fine-tune LLMs; TRL is a Python library of Trainers, Axolotl is a YAML-config-driven training CLI/application."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:transformers"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "TRL trainers wrap Hugging Face Transformers models, tokenizers, and datasets for SFT/DPO/GRPO training loops."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:deepspeed
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:vllm
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:jmespath
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "outbound_network", "workspace_read_write", "hf_token_env"]
  trust_notes: "Load only trusted models/datasets (pickle/`trust_remote_code` risks), keep HF tokens scoped, and treat training data as sensitive until the tuned model is vetted for leakage."
evidence:
  - id: "ev-001"
    claim: "TRL v1.20.0 is published by Hugging Face on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/huggingface/trl/releases/tag/v1.20.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.20.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official TRL documentation describes training transformer language models with reinforcement learning and supervised/preference fine-tuning methods such as SFT and DPO."
    source_url: "https://huggingface.co/docs/trl"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:trl: PyPI requires_dist of trl@1.20.0: accelerate>=1.12.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:trl: PyPI requires_dist of trl@1.20.0: datasets>=4.7.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:trl: PyPI requires_dist of trl@1.20.0: huggingface_hub>=0.34.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:trl: PyPI requires_dist of trl@1.20.0: jinja2 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:trl: PyPI requires_dist of trl@1.20.0: numpy>=1.26.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:trl: PyPI requires_dist of trl@1.20.0: packaging>20.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:trl: PyPI requires_dist of trl@1.20.0: pandas>=2.1.1 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:trl: PyPI requires_dist of trl@1.20.0: psutil>=5.9.4 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:trl: PyPI requires_dist of trl@1.20.0: pyarrow>=21.0.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:trl: PyPI requires_dist of trl@1.20.0: pyyaml>=6.0.1 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:trl: PyPI requires_dist of trl@1.20.0: torch>=2.6.0 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:trl: PyPI requires_dist of trl@1.20.0: transformers!=5.25.0,>=4.56.2 (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:deepspeed for tech:trl: PyPI requires_dist of trl@1.20.0: deepspeed>=0.18.6; extra == "deepspeed" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:trl: PyPI requires_dist of trl@1.20.0: peft>=0.18.0; extra == "peft" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:trl: PyPI requires_dist of trl@1.20.0: pytest-cov; extra == "test" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:trl: PyPI requires_dist of trl@1.20.0: pytest-xdist; extra == "test" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:trl: PyPI requires_dist of trl@1.20.0: pytest<9.2; extra == "test" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:vllm for tech:trl: PyPI requires_dist of trl@1.20.0: vllm<0.36.0,>=0.23.0; extra == "vllm" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:trl: PyPI requires_dist of trl@1.20.0: aiohttp>=3.13.3; extra == "vllm" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:trl: PyPI requires_dist of trl@1.20.0: requests; extra == "vllm" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:trl: PyPI requires_dist of trl@1.20.0: Pillow; extra == "vlm" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:jmespath for tech:trl: PyPI requires_dist of trl@1.20.0: jmespath; extra == "dev" (source: https://pypi.org/pypi/trl/json).'
    source_url: https://pypi.org/pypi/trl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact supported Transformers/PEFT version matrix per TRL minor release changes frequently; pin the compatible stack from the release notes when upgrading."
spec:
  package_ecosystem: "pypi"
  package_name: "trl"
  install_command: "pip install trl==1.20.0"
  module_formats: ["python"]
  runtime_requirements: "Python >=3.10 (see release notes); PyTorch and Transformers GPU stack installed separately or via extras"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# TRL

## Overview
TRL (Transformer Reinforcement Learning) is Hugging Face's Apache-2.0 Python library for post-training transformer language models. It provides Trainer classes built on Transformers for supervised fine-tuning (SFT), direct preference optimization (DPO), GRPO and other RL methods, including chat-template handling, completion-only loss, packing, and common evaluation utilities.

## When to use
- SFT/DPO/RL fine-tuning of open-weight models where you already use the Hugging Face ecosystem (models, tokenizers, datasets).
- Teams that want reference implementations of preference/RL algorithms maintained alongside Transformers.

## When to avoid
- Closed-model API fine-tuning offered by model providers, where local training adds no value.
- Non-Python or GUI-first training workflows.

## Installation and setup
```bash
pip install trl==1.20.0
```

Install the matching PyTorch/Transformers GPU stack for your hardware and pin versions together.

## Configuration and usage
Run an SFT pass over a chat-formatted dataset:

```python
from datasets import load_dataset
from trl import SFTConfig, SFTTrainer

dataset = load_dataset("your-chat-dataset")["train"]

trainer = SFTTrainer(
    model="your-base-model-id",
    args=SFTConfig(
        output_dir="models/sft-run-1",
        per_device_train_batch_size=4,
        gradient_accumulation_steps=4,
        learning_rate=1e-5,
        num_train_epochs=1,
        logging_steps=10,
        save_strategy="epoch",
    ),
    train_dataset=dataset,
)

trainer.train()
trainer.save_model("models/sft-run-1/final")
```

Model and dataset identifiers above are placeholders: point them at models/datasets you have rights to train on.

## Limitations and trade-offs
- TRL's API evolves quickly between minor releases; config fields (for example dataset column names and packing options) change, so pin and re-run evals per upgrade.
- TRL provides training loops, not data quality: unfiltered SFT/preference data degrades models regardless of trainer correctness.
- Full fine-tuning memory demands exceed LoRA/QLoRA setups; estimator sizing per model still applies.

## Security and trust
- Only load datasets/models from trusted sources; disable `trust_remote_code` unless you have audited the remote code.
- Keep `HF_TOKEN` scoped and out of committed configs; trained checkpoints can memorize sensitive training text, so vet before sharing.

## Version notes
- `v1.20.0` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-09).
- Pin `trl`, `transformers`, `peft`, and `datasets` as a tested set per release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.20.0` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | SFT/DPO/RL post-training library on Transformers | huggingface.co/docs/trl | 2026-12-11 |

**Unknowns:** The exact compatible Transformers/PEFT versions for each TRL minor release should be confirmed in that release's notes.
