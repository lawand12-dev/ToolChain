---
schema_version: "2.0.0"
id: "tech:litgpt"
record_revision: 1
kind: "library"
name: "LitGPT"
aliases: ["lit-gpt"]
summary: "Hackable PyTorch library by Lightning AI for pretraining, fine-tuning, and generating from decoder LLMs with modular, readable implementations."
primary_category: "ai-ml"
subcategory: "fine-tuning-training"
tags: ["python", "open-source", "fine-tuning", "llm"]
maintainer:
  name: "Lightning AI"
  type: "company"
  url: "https://lightning.ai"
external_ids:
  github_repo: "Lightning-AI/litgpt"
  pypi_package: "litgpt"
  purl: "pkg:pypi/litgpt"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Lightning-AI/litgpt"
  changelog: "https://github.com/Lightning-AI/litgpt/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; GPU compute and base-model licences are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Modular GPT implementation with CLI workflows for pretraining, LoRA/full fine-tuning, and inference across many open architectures."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.5.13"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-03-18"
fit:
  use_when:
    - {"statement": "You want transparent, hackable LLM training/fine-tuning code you can read and modify end to end.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are pretraining or fine-tuning decoder LLMs with PyTorch and Lightning-ecosystem tooling.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a polished hosted fine-tuning service or a GUI trainer.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your workflow depends on a specific feature only present in Hugging Face TRL/Axolotl stacks.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Readability and hackability trade against assembling more of the pipeline yourself than turnkey trainers provide.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LitGPT models and training loops are implemented directly in PyTorch.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:axolotl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both fine-tune LLMs; LitGPT emphasises hackable library/CLI code, Axolotl a config-driven training application.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:transformers", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Readable from-scratch implementations instead of the Hugging Face Transformers abstraction layer.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin litgpt, torch, and checkpoint revisions together; load weights only from trusted sources and audit any custom modelling code."
evidence:
  - {"id": "ev-001", "claim": "LitGPT repository is Apache-2.0 licensed and describes hackable pretraining and fine-tuning for decoder LLMs.", "source_url": "https://github.com/Lightning-AI/litgpt", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LitGPT releases page lists versioned releases of the Lightning AI training library.", "source_url": "https://github.com/Lightning-AI/litgpt/releases", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms litgpt latest stable version 0.5.13 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/litgpt/json","source_tier":"tier2_registry_advisory","version_scope":"0.5.13","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:litgpt: versions.tracked_majors (source: https://pypi.org/pypi/litgpt/json).'
    source_url: https://pypi.org/pypi/litgpt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "CLI subcommands, config names, and supported architectures evolve; confirm against the pinned release's README/docs."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "litgpt"
  install_command: "pip install litgpt"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a matching PyTorch stack (GPU recommended for training); pin litgpt+torch together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# LitGPT

## Overview
LitGPT is Lightning AI's hackable library for training decoder language models in PyTorch. It provides clean, modular implementations of popular GPT-style architectures with CLI workflows for pretraining, LoRA and full fine-tuning, checkpoint conversion, and generation, favouring readability over abstraction.

## When to use
- Learning, extending, or auditing exactly how an LLM training loop works.
- Pretraining or fine-tuning decoder LLMs with code you can modify at every layer.

## When to avoid
- Teams that want maximal turnkey training UX or hosted fine-tuning.
- Workflows locked to a feature available only in another trainer's ecosystem.

## Installation and setup
Install litgpt with a matching PyTorch stack, then use its CLI after checking the pinned release's commands:
```bash
pip install litgpt
```

## Configuration and usage
Assemble a small GPT from LitGPT's modular blocks (placeholder sizes for a smoke test):
```python
from litgpt import GPT, Config

config = Config(block_size=2048, vocab_size=50257, n_layer=4, n_head=8, n_embd=512)
model = GPT(config)
print(sum(p.numel() for p in model.parameters()))
```

## Limitations and trade-offs
- Hackability shifts assembly and debugging burden to you versus config-driven trainers.
- Supported-model and CLI churn across releases requires pinning and re-running smoke tests per upgrade.

## Security and trust
- Load checkpoints only from trusted sources at pinned revisions; treat pickle artifacts as code-bearing.
- Vet trained checkpoints for memorised training data before sharing them outside your organisation.

## Version notes
- Releases are versioned on GitHub/PyPI; pin litgpt with its matching torch version and checkpoint format.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LitGPT GitHub repository | https://github.com/Lightning-AI/litgpt | 2026-12-11 |
| `ev-002` | LitGPT releases | https://github.com/Lightning-AI/litgpt/releases | 2026-12-11 |

**Unknowns:** CLI subcommands, config names, and supported architectures evolve; confirm against the pinned release's README/docs. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
