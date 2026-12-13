---
schema_version: "2.0.0"
id: "tech:mlx"
record_revision: 1
kind: "library"
name: "MLX (Apple)"
aliases: ["Apple MLX"]
summary: "MIT Apple array framework for machine learning on Apple silicon with unified memory and NumPy-like APIs."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "local-inference", "cross-platform"]
maintainer:
  name: "Apple"
  type: "company"
  url: "https://www.apple.com"
external_ids:
  github_repo: "ml-explore/mlx"
  pypi_package: "mlx"
  purl: "pkg:pypi/mlx"
links:
  official_site: null
  documentation: "https://ml-explore.github.io/mlx/"
  repository: "https://github.com/ml-explore/mlx"
  changelog: "https://github.com/ml-explore/mlx/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source framework free to use; it runs on Apple silicon hardware you already own."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["macos", "ios"]
languages: ["Python", "C++", "Swift"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apple-silicon array/ML framework (lazy evaluation, unified memory) with MLX examples and LLM tooling around it."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.32.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-12-05"
fit:
  use_when:
    - {"statement": "You develop ML on Apple silicon and want NumPy-like arrays exploiting unified memory.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a local framework for prototyping/inference tuned for Macs rather than CUDA GPUs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need CUDA/Linux datacenter training; PyTorch on GPU workstations fits better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need the full PyTorch ecosystem of custom CUDA kernels and distributed training.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Apple-silicon unified-memory speed trades against platform lock-in and a smaller ecosystem.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MLX-LM ecosystem runs converted Hugging Face checkpoints through MLX inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Apple-silicon-native array framework alternative for local Mac development.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Pin mlx wheels per macOS/Apple-silicon build and load only reviewed model weights converted for MLX."
evidence:
  - {"id": "ev-001", "claim": "The ml-explore/mlx repository is MIT licensed and presents MLX as an array framework for Apple silicon.", "source_url": "https://github.com/ml-explore/mlx", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MLX documentation covers arrays, operations, and neural-network modules on Apple silicon.", "source_url": "https://ml-explore.github.io/mlx/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms mlx latest stable version 0.32.5 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mlx/json","source_tier":"tier2_registry_advisory","version_scope":"0.32.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mlx: versions.tracked_majors (source: https://pypi.org/pypi/mlx/json).'
    source_url: https://pypi.org/pypi/mlx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:mlx: PyPI requires_dist of mlx@0.32.5: numpy>=2; extra == "dev" (source: https://pypi.org/pypi/mlx/json).'
    source_url: https://pypi.org/pypi/mlx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:mlx: PyPI requires_dist of mlx@0.32.5: pytest; extra == "dev" (source: https://pypi.org/pypi/mlx/json).'
    source_url: https://pypi.org/pypi/mlx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:mlx: PyPI requires_dist of mlx@0.32.5: pytest-xdist; extra == "dev" (source: https://pypi.org/pypi/mlx/json).'
    source_url: https://pypi.org/pypi/mlx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:mlx: PyPI requires_dist of mlx@0.32.5: torch>=2.9; extra == "dev" (source: https://pypi.org/pypi/mlx/json).'
    source_url: https://pypi.org/pypi/mlx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:mlx: PyPI requires_dist of mlx@0.32.5: sphinx; extra == "docs" (source: https://pypi.org/pypi/mlx/json).'
    source_url: https://pypi.org/pypi/mlx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "MLX-LM and converter tooling are adjacent projects with separate releases; pin mlx with the exact converter/checkpoint."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "mlx"
  install_command: "pip install mlx"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "macOS (Apple silicon) or supported Apple platforms; pin Python/macOS build per machine"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# MLX (Apple)

## Overview
MLX is Apple's MIT-licensed array framework for machine learning on Apple silicon, with a NumPy-like Python API, lazy evaluation, and unified-memory execution across CPU/GPU. Developers on Macs use it for fast local prototyping and inference, with surrounding tools (e.g. MLX-LM) converting Hugging Face checkpoints to MLX format.

## When to use
- You develop ML on Apple silicon and want NumPy-like arrays exploiting unified memory.
- You need a local framework for prototyping/inference tuned for Macs rather than CUDA GPUs.

## When to avoid
- You need CUDA/Linux datacenter training; PyTorch on GPU workstations fits better.
- You need the full PyTorch ecosystem of custom CUDA kernels and distributed training.

## Installation and setup
Install the wheel on an Apple-silicon Mac:
```bash
pip install mlx
```

## Configuration and usage
Run a small lazy computation and materialise it:
```python
import mlx.core as mx

a = mx.array([1.0, 2.0, 3.0])
b = mx.array([4.0, 5.0, 6.0])
print(mx.eval(a + b), (a + b).tolist())
```

## Limitations and trade-offs
- Apple-platform only: code and kernels do not port to CUDA/ROCm datacenter training.
- Ecosystem (distributed training, custom kernels, pretrained zoos) is far smaller than PyTorch's.

## Security and trust
- Pin mlx per macOS/Python build; native wheels are privileged local code.
- Load only reviewed MLX-converted weights from pinned revisions, since conversion pipelines vary.

## Version notes
- Releases are versioned on GitHub/PyPI; pin mlx with converter tooling and checkpoints as one tested bundle.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MLX repository | https://github.com/ml-explore/mlx | 2026-12-11 |
| `ev-002` | MLX documentation | https://ml-explore.github.io/mlx/ | 2026-12-11 |

**Unknowns:** MLX-LM and converter tooling are adjacent projects with separate releases; pin mlx with the exact converter/checkpoint. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
