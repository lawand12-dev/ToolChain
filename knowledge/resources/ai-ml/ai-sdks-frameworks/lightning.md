---
schema_version: "2.0.0"
id: "tech:lightning"
record_revision: 2
kind: "library"
name: "PyTorch Lightning"
aliases: ["Lightning", "pytorch-lightning"]
summary: "Apache-2.0 PyTorch framework structuring training, validation, and hardware scaling with minimal boilerplate and built-in logging."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "gpu-inference", "evaluation", "workflows"]
maintainer:
  name: "Lightning AI"
  type: "company"
  url: "https://lightning.ai"
external_ids:
  github_repo: "Lightning-AI/lightning"
  pypi_package: "lightning"
  purl: "pkg:pypi/lightning"
links:
  official_site: "https://lightning.ai"
  documentation: "https://lightning.ai/docs/pytorch/stable/"
  repository: "https://github.com/Lightning-AI/lightning"
  changelog: "https://github.com/Lightning-AI/lightning/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; Lightning cloud offerings and GPU infrastructure are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Deep-learning training framework (LightningModule + Trainer) over PyTorch; package is now `lightning`, formerly pytorch-lightning."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.6.6"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2022-11-01"
    - major: '2'
      status: current
      released_at: "2023-03-15"
fit:
  use_when:
    - {"statement": "You train PyTorch models and want the loop, checkpointing, logging, and multi-device scaling handled by a Trainer.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need reproducible training runs (seed, loggers, callbacks) with minimal boilerplate around your model code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your training loop is highly unconventional; raw PyTorch gives you full control without framework conventions.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need inference/serving; Lightning is a training framework, use a serving engine instead.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Standardised training structure and scaling trade against LightningModule/Trainer conventions and version-coupled APIs.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Lightning models subclass PyTorch nn.Module and train with torch optimisers/dataloaders.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Lightning loggers can stream metrics to MLflow tracking for experiment comparison.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:deepspeed
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:hydra-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin lightning with a matching PyTorch/CUDA build, load checkpoints only from trusted sources (they are pickle-bearing), and scope logger destinations."
evidence:
  - {"id": "ev-001", "claim": "The Lightning-AI/lightning repository is Apache-2.0 licensed and presents PyTorch Lightning for structuring deep-learning training.", "source_url": "https://github.com/Lightning-AI/lightning", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Lightning documentation covers LightningModule, Trainer, logging, callbacks, and scaling across devices.", "source_url": "https://lightning.ai/docs/pytorch/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official Lightning-AI/lightning release 2.6.6 confirms version 2.6.6.", source_url: "https://github.com/Lightning-AI/lightning/releases/tag/2.6.6", source_tier: "tier1_official_primary", version_scope: "2.6.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Lightning-AI/lightning releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/Lightning-AI/lightning/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lightning-AI/lightning requirements/pytorch/base.txt at 2.6.6 declares PyYAML for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/base.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Lightning-AI/lightning requirements/fabric/base.txt at 2.6.6 declares fsspec[http] for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/base.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Lightning-AI/lightning pyproject.toml at 2.6.6 declares packaging for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Lightning-AI/lightning requirements/pytorch/base.txt at 2.6.6 declares tqdm for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/base.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Lightning-AI/lightning requirements/pytorch/strategies.txt at 2.6.6 declares deepspeed for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/strategies.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares cloudpickle for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official Lightning-AI/lightning requirements/fabric/test.txt at 2.6.6 declares coverage for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares fastapi for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official Lightning-AI/lightning requirements/fabric/test.txt at 2.6.6 declares huggingface-hub for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official Lightning-AI/lightning requirements/fabric/test.txt at 2.6.6 declares numpy for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares onnx for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares onnxruntime for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares pandas for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares psutil for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official Lightning-AI/lightning requirements/fabric/test.txt at 2.6.6 declares pytest-cov for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official Lightning-AI/lightning requirements/fabric/test.txt at 2.6.6 declares pytest-timeout for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official Lightning-AI/lightning requirements/fabric/test.txt at 2.6.6 declares pytest for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares scikit-learn for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official Lightning-AI/lightning requirements/pytorch/test.txt at 2.6.6 declares uvicorn for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/test.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official Lightning-AI/lightning requirements/fabric/extra.txt at 2.6.6 declares hydra-core for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/fabric/extra.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official Lightning-AI/lightning requirements/pytorch/extra.txt at 2.6.6 declares matplotlib for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/extra.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official Lightning-AI/lightning requirements/pytorch/extra.txt at 2.6.6 declares omegaconf for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/extra.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official Lightning-AI/lightning requirements/pytorch/extra.txt at 2.6.6 declares rich for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/extra.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official Lightning-AI/lightning requirements/pytorch/examples.txt at 2.6.6 declares ipython[all] for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/examples.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official Lightning-AI/lightning requirements/pytorch/examples.txt at 2.6.6 declares requests for lightning@2.6.6."
    source_url: "https://github.com/Lightning-AI/lightning/blob/2.6.6/requirements/pytorch/examples.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Trainer/Module APIs and the lightning vs pytorch-lightning package split evolve across majors; pin lightning with PyTorch versions together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "lightning"
  install_command: "pip install lightning"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a matching PyTorch/CUDA build; pin torch and lightning together, CPU-only installs omit CUDA wheels"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# PyTorch Lightning

## Overview
PyTorch Lightning (package `lightning`) is an Apache-2.0 deep-learning framework that organises PyTorch code into a `LightningModule` (training/validation steps, optimisers) and a `Trainer` that owns the loop: devices, precision, checkpointing, logging, and callbacks. It removes boilerplate so the same model code scales from laptop CPU to multi-GPU training.

## When to use
- You train PyTorch models and want the loop, checkpointing, logging, and multi-device scaling handled by a Trainer.
- You need reproducible training runs (seed, loggers, callbacks) with minimal boilerplate around your model code.

## When to avoid
- Your training loop is highly unconventional; raw PyTorch gives you full control without framework conventions.
- You only need inference/serving; Lightning is a training framework, use a serving engine instead.

## Installation and setup
Install Lightning matched to your PyTorch build:
```bash
pip install lightning
```

## Configuration and usage
Define the model hooks once and let the Trainer run the loop:
```python
import lightning as L
import torch

class LitModel(L.LightningModule):
    def training_step(self, batch, batch_idx):
        loss = self.model(batch[0]).loss
        self.log("train_loss", loss)
        return loss
    def configure_optimizers(self):
        return torch.optim.Adam(self.parameters(), lr=1e-3)

trainer = L.Trainer(accelerator="auto", devices="auto", max_epochs=3)
trainer.fit(LitModel(), train_dataloaders=train_loader)
```

## Limitations and trade-offs
- Magic Trainer behaviour (precision, distributed setup, checkpoint resume) is convenient but must be understood before debugging failures.
- API churn between majors (callbacks, loggers, package rename) makes unpinned environments fragile.

## Security and trust
- Checkpoints are pickle-based: load only checkpoints you produced or verified, never arbitrary downloads.
- Pin lightning with torch/CUDA and review logger endpoints before sending metrics off-machine.

## Version notes
- Releases are versioned on GitHub/PyPI (`lightning`); the legacy `pytorch-lightning` package name is superseded.
- Pin lightning and torch as one tested set and re-run a smoke epoch on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Lightning-AI/lightning repository is Apache-2.0 licensed and | https://github.com/Lightning-AI/lightning | 2026-12-11 |
| `ev-002` | Lightning documentation | https://lightning.ai/docs/pytorch/stable/ | 2026-12-11 |

**Unknowns:** Trainer/Module APIs and the lightning vs pytorch-lightning package split evolve across majors; pin lightning with PyTorch versions together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
