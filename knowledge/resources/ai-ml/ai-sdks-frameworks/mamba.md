---
schema_version: "2.0.0"
id: "tech:mamba"
record_revision: 1
kind: "library"
name: "Mamba"
aliases: ["mamba-ssm"]
summary: "Apache-2.0 PyTorch implementation of Mamba selective state-space models for linear-time sequence modeling."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "llm", "gpu-inference"]
maintainer:
  name: "State Spaces Lab"
  type: "community"
  url: "https://github.com/state-spaces"
external_ids:
  github_repo: "state-spaces/mamba"
  pypi_package: "mamba-ssm"
  purl: "pkg:pypi/mamba-ssm"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/state-spaces/mamba"
  changelog: "https://github.com/state-spaces/mamba/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source implementation free to use; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python", "CUDA"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference Mamba/Mamba-2 selective SSM blocks (mamba-ssm package) for PyTorch research and hybrid architectures."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.3.2.post1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: '2023-12-04'
    - major: '2'
      status: current
      released_at: '2024-06-03'
fit:
  use_when:
    - {"statement": "You are building or fine-tuning a Mamba/state-space sequence model in PyTorch on Nvidia GPUs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need linear-time long-sequence layers as an alternative/complement to attention blocks.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need standard Transformer checkpoints out of the box; use Transformers architectures instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot maintain matching CUDA/PyTorch builds for its fused kernels.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Linear-time sequence modeling trades against a narrower serving ecosystem than Transformers.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Mamba SSM blocks are implemented as PyTorch modules with fused CUDA kernels.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers ships Mamba-family architectures influenced by this reference implementation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Install wheels matching your CUDA/PyTorch pair from pinned versions; native kernels run with full local privileges."
evidence:
  - {"id": "ev-001", "claim": "The state-spaces/mamba repository is Apache-2.0 licensed and presents the Mamba selective SSM implementation.", "source_url": "https://github.com/state-spaces/mamba", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Mamba README documents installing mamba-ssm and using its blocks in PyTorch models.", "source_url": "https://github.com/state-spaces/mamba#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms mamba-ssm latest stable version 2.3.2.post1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mamba-ssm/json","source_tier":"tier2_registry_advisory","version_scope":"2.3.2.post1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mamba: versions.tracked_majors (source: https://pypi.org/pypi/mamba-ssm/json).'
    source_url: https://pypi.org/pypi/mamba-ssm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:mamba: PyPI requires_dist of mamba-ssm@2.3.2.post1: transformers (source: https://pypi.org/pypi/mamba-ssm/json).'
    source_url: https://pypi.org/pypi/mamba-ssm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:mamba: PyPI requires_dist of mamba-ssm@2.3.2.post1: packaging (source: https://pypi.org/pypi/mamba-ssm/json).'
    source_url: https://pypi.org/pypi/mamba-ssm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:mamba: PyPI requires_dist of mamba-ssm@2.3.2.post1: setuptools>=61.0.0 (source: https://pypi.org/pypi/mamba-ssm/json).'
    source_url: https://pypi.org/pypi/mamba-ssm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:mamba: PyPI requires_dist of mamba-ssm@2.3.2.post1: pytest; extra == "dev" (source: https://pypi.org/pypi/mamba-ssm/json).'
    source_url: https://pypi.org/pypi/mamba-ssm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/mamba-ssm/json). pypi info.version=2.3.2.post1; first numeric component 2 equals max tracked major 2; RULE EXTENSION (leader-decision, wave-latest-cur…'
    source_url: https://pypi.org/pypi/mamba-ssm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "CUDA/PyTorch pairing and Mamba vs Mamba-2 block support vary by release; pin mamba-ssm with the training stack."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "mamba-ssm"
  install_command: "pip install mamba-ssm --no-build-isolation"
  module_formats: ["python", "wheel", "cuda"]
  runtime_requirements: "Nvidia GPU with matching CUDA and PyTorch builds; causal-conv1d pairing may also be required"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Mamba

## Overview
Mamba is the reference PyTorch implementation of selective state-space models (SSMs) for sequence modeling, published as the `mamba-ssm` package. Its Mamba/Mamba-2 blocks scale linearly with sequence length instead of quadratically like attention, making the library a building block for long-context and hybrid SSM-Transformer architectures on Nvidia GPUs.

## When to use
- You are building or fine-tuning a Mamba/state-space sequence model in PyTorch on Nvidia GPUs.
- You need linear-time long-sequence layers as an alternative/complement to attention blocks.

## When to avoid
- You need standard Transformer checkpoints out of the box; use Transformers architectures instead.
- You cannot maintain matching CUDA/PyTorch builds for its fused kernels.

## Installation and setup
Install the wheel matching your CUDA/PyTorch pair:
```bash
pip install mamba-ssm --no-build-isolation
```

## Configuration and usage
Stack Mamba blocks in a small PyTorch sequence model:
```python
import torch
from mamba_ssm import Mamba

block = Mamba(d_model=64, d_state=16, d_conv=4, expand=2).cuda()
x = torch.randn(2, 128, 64, device="cuda")
print(block(x).shape)
```

## Limitations and trade-offs
- Fused CUDA kernels tie the library to Nvidia stacks; CPU/other-vendor paths are limited or slower.
- Serving ecosystem (quantization, engines) is thinner than for mainstream Transformers.

## Security and trust
- Install only pinned wheels for your CUDA/PyTorch pair; source builds compile privileged native code.
- Validate SSM block outputs against reference math before trusting long training runs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin mamba-ssm with CUDA, PyTorch, and companion packages as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mamba repository | https://github.com/state-spaces/mamba | 2026-12-11 |
| `ev-002` | Mamba README | https://github.com/state-spaces/mamba#readme | 2026-12-11 |

**Unknowns:** CUDA/PyTorch pairing and Mamba vs Mamba-2 block support vary by release; pin mamba-ssm with the training stack. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
