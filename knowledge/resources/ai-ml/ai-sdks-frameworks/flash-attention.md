---
schema_version: "2.0.0"
id: "tech:flash-attention"
record_revision: 1
kind: "library"
name: "FlashAttention"
aliases: ["flash-attn"]
summary: "BSD-3-Clause IO-aware attention kernels for PyTorch that speed and slim attention in training and inference."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "gpu-inference", "performance", "python"]
maintainer:
  name: "Dao AI Lab"
  type: "community"
  url: "https://github.com/Dao-AILab"
external_ids:
  github_repo: "Dao-AILab/flash-attention"
  pypi_package: "flash-attn"
  purl: "pkg:pypi/flash-attn"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Dao-AILab/flash-attention"
  changelog: "https://github.com/Dao-AILab/flash-attention/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source kernels free to use; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python", "CUDA", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Optimized attention kernels (flash-attn package) integrated by PyTorch SDPA/Transformers; CUDA pairing is critical."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.8.3.post2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2022-11-15'
    - major: '1'
      status: unknown
      released_at: '2023-04-12'
    - major: '2'
      status: current
      released_at: '2023-07-24'
fit:
  use_when:
    - {"statement": "Your PyTorch training/inference is attention-bound and you run supported Nvidia GPUs with matching CUDA builds.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need memory-efficient long-context attention without materializing full attention matrices.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are on CPU, Apple silicon, or unsupported hardware; use PyTorch SDPA/math attention instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot maintain matching CUDA/PyTorch/flash-attn builds in your environment.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Large speed/memory wins in attention trade against strict CUDA/PyTorch/GPU version pairing.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "FlashAttention kernels are consumed from PyTorch training/inference code.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Transformers can dispatch attention to FlashAttention implementations when installed.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Install matching wheels for your CUDA/PyTorch pair from pinned versions; native kernels execute with full local privileges."
evidence:
  - {"id": "ev-001", "claim": "The Dao-AILab/flash-attention repository is BSD-3-Clause licensed and presents FlashAttention kernels.", "source_url": "https://github.com/Dao-AILab/flash-attention", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The FlashAttention README documents installation requirements and using its attention functions from PyTorch.", "source_url": "https://github.com/Dao-AILab/flash-attention#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms flash-attn latest stable version 2.8.3.post2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/flash-attn/json","source_tier":"tier2_registry_advisory","version_scope":"2.8.3.post2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flash-attention: versions.tracked_majors (source: https://pypi.org/pypi/flash-attn/json).'
    source_url: https://pypi.org/pypi/flash-attn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:flash-attention: PyPI requires_dist of flash-attn@2.8.3.post2: torch (source: https://pypi.org/pypi/flash-attn/json).'
    source_url: https://pypi.org/pypi/flash-attn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/flash-attn/json). pypi info.version=2.8.3.post2; first numeric component 2 equals max tracked major 2; RULE EXTENSION (leader-decision, wave-latest-cu…'
    source_url: https://pypi.org/pypi/flash-attn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Supported GPU generations, CUDA/PyTorch pairings, and dtype/feature coverage vary by release; pin the exact wheel."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "flash-attn"
  install_command: "pip install flash-attn --no-build-isolation"
  module_formats: ["python", "wheel", "cuda"]
  runtime_requirements: "Nvidia GPU with matching CUDA and PyTorch builds; check the release wheel matrix before installing"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# FlashAttention

## Overview
FlashAttention is a family of IO-aware exact-attention kernels (published as the `flash-attn` Python package and integrated into PyTorch SDPA) that avoid materializing attention matrices in GPU memory. Training and inference with long sequences run faster with a smaller memory footprint, at the cost of strict CUDA/PyTorch/GPU compatibility requirements.

## When to use
- Your PyTorch training/inference is attention-bound and you run supported Nvidia GPUs with matching CUDA builds.
- You need memory-efficient long-context attention without materializing full attention matrices.

## When to avoid
- You are on CPU, Apple silicon, or unsupported hardware; use PyTorch SDPA/math attention instead.
- You cannot maintain matching CUDA/PyTorch/flash-attn builds in your environment.

## Installation and setup
Install the wheel matching your CUDA/PyTorch pair (source builds need a full CUDA toolkit):
```bash
pip install flash-attn --no-build-isolation
```

## Configuration and usage
Call the fused attention kernel from PyTorch code:
```python
import torch
from flash_attn import flash_attn_func

q = torch.randn(1, 128, 8, 64, device="cuda", dtype=torch.float16)
print(flash_attn_func(q, q, q).shape)
```

## Limitations and trade-offs
- Wheel compatibility is the main failure mode: GPU arch, CUDA, and PyTorch versions must align exactly.
- Kernels are Nvidia/CUDA-centric; non-CUDA stacks fall back to slower generic attention.

## Security and trust
- Install only pinned wheels matching your environment; source builds compile privileged native code.
- Verify numerical parity against reference attention on your shapes before switching training runs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin flash-attn with CUDA, PyTorch, and GPU arch as one matrix.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FlashAttention repository | https://github.com/Dao-AILab/flash-attention | 2026-12-11 |
| `ev-002` | FlashAttention README | https://github.com/Dao-AILab/flash-attention#readme | 2026-12-11 |

**Unknowns:** Supported GPU generations, CUDA/PyTorch pairings, and dtype/feature coverage vary by release; pin the exact wheel. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
