---
schema_version: "2.0.0"
id: "tech:pytorch"
record_revision: 1
kind: "library"
name: "PyTorch"
aliases: ["torch"]
summary: "Open-source deep-learning framework with tensor computation, autograd, and GPU acceleration used to train and run neural networks in Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "gpu-inference", "runtime", "llm", "embeddings"]
maintainer:
  name: "PyTorch Foundation (Linux Foundation)"
  type: "foundation"
  url: "https://pytorch.org"
external_ids:
  github_repo: "pytorch/pytorch"
  pypi_package: "torch"
  purl: "pkg:pypi/torch"
  context7_id: "/pytorch/pytorch"
links:
  official_site: "https://pytorch.org"
  documentation: "https://pytorch.org/docs/stable/"
  repository: "https://github.com/pytorch/pytorch"
  changelog: "https://github.com/pytorch/pytorch/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source framework; GPU infrastructure costs are separate."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "PyTorch 2.x line with torch.compile and eager-mode execution; latest stable 2.15.0 per PyPI."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.15.0"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-03-15"}]
  lts: null
fit:
  use_when:
    - {"statement": "You are training or fine-tuning neural networks in Python and want autograd, GPU kernels, and the ecosystem most ML libraries build on.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need classic tabular ML (trees, linear models) where scikit-learn is simpler, or a non-Python runtime.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "CUDA wheel/driver matching and large install sizes make environment setup heavier than pure-Python libraries.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hugging Face Transformers models are implemented and run as PyTorch modules.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:axolotl", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Axolotl fine-tuning runs on PyTorch with DeepSpeed/FSDP distributed training.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:sympy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_access"]
  trust_notes: "Pin wheels from the official PyTorch index for your CUDA version; loading untrusted pickle checkpoints can execute code — prefer safetensors where possible."
evidence:
  - {"id": "ev-001", "claim": "PyTorch is BSD-3-Clause licensed on GitHub (pytorch/pytorch) as the open-source tensor/autograd framework.", "source_url": "https://github.com/pytorch/pytorch/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official PyTorch documentation covers tensors, autograd, torch.compile, distributed training, and deployment paths.", "source_url": "https://pytorch.org/docs/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "PyPI registry confirms torch 2.15.0 as the latest stable release (info.version).", "source_url": "https://pypi.org/pypi/torch/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.15.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/torch/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/torch/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:pytorch: PyPI requires_dist of torch@2.15.0: filelock (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:pytorch: PyPI requires_dist of torch@2.15.0: setuptools>=77.0.3 (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:sympy for tech:pytorch: PyPI requires_dist of torch@2.15.0: sympy>=1.13.3 (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:networkx for tech:pytorch: PyPI requires_dist of torch@2.15.0: networkx>=2.5.1 (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:pytorch: PyPI requires_dist of torch@2.15.0: jinja2 (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:pytorch: PyPI requires_dist of torch@2.15.0: fsspec>=0.8.5 (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:pytorch: PyPI requires_dist of torch@2.15.0: pyyaml; extra == "pyyaml" (source: https://pypi.org/pypi/torch/json).'
    source_url: https://pypi.org/pypi/torch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Pin the torch wheel (CPU/CUDA variant) from pytorch.org for your platform.", "Checkpoint (.pt/.pth pickle) loading executes arbitrary code; exact parity with safetensors depends on the saved architecture."]
spec:
  package_ecosystem: "PyPI"
  package_name: "torch"
  install_command: "pip install torch"
  module_formats: ["wheel"]
  runtime_requirements: "Python >=3.9; CUDA wheel variant matched to GPU driver"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# PyTorch

## Overview
PyTorch is the dominant open-source deep-learning framework: a tensor library with automatic differentiation, GPU acceleration, and a large ecosystem (Transformers, PEFT, Accelerate, Lightning, ONNX export). Its eager execution model plus `torch.compile` makes it the default substrate for LLM training, fine-tuning, embeddings, and custom model code.

## When to use
- Training, fine-tuning, and prototyping neural networks in Python, especially LLM/VLM work.
- Building custom models where autograd and GPU kernels are required.

## When to avoid
- Tabular/classical ML problems handled well by scikit-learn without tensors or GPUs.
- Non-Python production runtimes where exporting to ONNX/TensorRT is the deployment path.

## Installation and setup
```bash
pip install torch
# CUDA build (pick the wheel for your CUDA version from pytorch.org):
# pip install torch --index-url https://download.pytorch.org/whl/cu124
```

## Configuration and usage
```python
import torch

x = torch.randn(3, 3, requires_grad=True)
y = (x ** 2).sum()
y.backward()
print(x.grad)  # gradient of sum(x^2)
```

## Limitations and trade-offs
- Wheel size and CUDA/driver matching are the main setup friction; always pin the index URL per environment.
- Pickle-based checkpoints are code-execution risk; prefer safetensors for sharing weights.

## Security and trust
- Install from the official PyTorch index, not random mirrors, and record exact wheel versions in lockfiles.
- Never load untrusted `.pt` checkpoints with `weights_only=False` on production data paths.

## Version notes
- Latest stable torch 2.15.0 per PyPI (info.version, observed 2026-12-12). BSD-3-Clause licence per the official LICENSE file; pin your wheel from the official index.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/pytorch/pytorch/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation | https://pytorch.org/docs/stable/ | 2026-12-11 |
| `ev-003` | PyPI registry confirms torch 2.15.0 as latest stable | https://pypi.org/pypi/torch/json | 2026-12-12 |

**Unknowns:** Pin the torch wheel (CPU/CUDA variant) from pytorch.org for your platform. Checkpoint (.pt/.pth pickle) loading executes arbitrary code; exact parity with safetensors depends on the saved architecture.
