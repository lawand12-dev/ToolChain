---
schema_version: "2.0.0"
id: "tech:lightning"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Pin lightning with a matching PyTorch/CUDA build, load checkpoints only from trusted sources (they are pickle-bearing), and scope logger destinations."
evidence:
  - {"id": "ev-001", "claim": "The Lightning-AI/lightning repository is Apache-2.0 licensed and presents PyTorch Lightning for structuring deep-learning training.", "source_url": "https://github.com/Lightning-AI/lightning", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Lightning documentation covers LightningModule, Trainer, logging, callbacks, and scaling across devices.", "source_url": "https://lightning.ai/docs/pytorch/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms lightning latest stable version 2.6.6 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/lightning/json","source_tier":"tier2_registry_advisory","version_scope":"2.6.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:lightning: versions.tracked_majors (source: https://pypi.org/pypi/lightning/json).'
    source_url: https://pypi.org/pypi/lightning/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
