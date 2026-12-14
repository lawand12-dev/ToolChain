---
schema_version: "2.0.0"
id: "tech:paddlepaddle"
record_revision: 1
kind: "library"
name: "PaddlePaddle"
aliases: ["Paddle", "paddle"]
summary: "Open-source deep-learning framework from Baidu's Paddle ecosystem for training and deploying neural networks, with broad model and hardware support."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "gpu-inference", "llm", "runtime"]
maintainer:
  name: "PaddlePaddle community"
  type: "community"
  url: "https://www.paddlepaddle.org.cn"
external_ids:
  github_repo: "PaddlePaddle/Paddle"
  pypi_package: "paddlepaddle"
  purl: "pkg:pypi/paddlepaddle"
links:
  official_site: "https://www.paddlepaddle.org.cn"
  documentation: "https://www.paddlepaddle.org.cn/documentation/docs/en/index.html"
  repository: "https://github.com/PaddlePaddle/Paddle"
  changelog: "https://github.com/PaddlePaddle/Paddle/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; GPU infrastructure and deployment tooling are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Full-stack framework (training, inference, and Paddle ecosystem libraries) with CPU/GPU wheels."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-09-28'
    - major: '2'
      status: unknown
      released_at: '2024-09-13'
    - major: '3'
      status: current
      released_at: '2025-03-26'
fit:
  use_when:
    - {"statement": "You build or deploy models inside the PaddlePaddle ecosystem, or need its model zoo and inference tooling.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You operate in environments where PaddlePaddle hardware/vendor support is a stated requirement.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your team standardises on PyTorch or TensorFlow ecosystems, tooling, and hiring familiarity.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need the largest third-party LLM fine-tuning/serving library support, which concentrates on PyTorch.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "End-to-end Paddle ecosystem support trades against a smaller global community and fewer PyTorch-ecosystem integrations.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are full deep-learning frameworks; PyTorch has the larger global LLM ecosystem, Paddle broader domestic/vendor stack support.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:tensorflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Alternative full ML framework with its own training, serving, and model-zoo ecosystem.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Install pinned wheels from the official Paddle index for your device type; loading untrusted pickle checkpoints executes code, so prefer safetensors where available."
evidence:
  - {"id": "ev-001", "claim": "PaddlePaddle repository (PaddlePaddle/Paddle) is Apache-2.0 licensed as an open-source deep-learning framework.", "source_url": "https://github.com/PaddlePaddle/Paddle", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "PaddlePaddle English documentation covers installation, training APIs, and deployment for the framework.", "source_url": "https://www.paddlepaddle.org.cn/documentation/docs/en/index.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms paddlepaddle latest stable version 3.3.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/paddlepaddle/json","source_tier":"tier2_registry_advisory","version_scope":"3.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:paddlepaddle: versions.tracked_majors (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: httpx (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: numpy>=1.21 (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: protobuf>=3.20.2 (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: Pillow (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:networkx for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: networkx (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: safetensors>=0.6.0 (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:paddlepaddle: PyPI requires_dist of paddlepaddle@3.3.1: setuptools; python_version >= "3.12" (source: https://pypi.org/pypi/paddlepaddle/json).'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/paddlepaddle/json). pypi releases: major 1 last published 2020-09-28; major 2 first published 2024-09-13; zero publishes since'
    source_url: https://pypi.org/pypi/paddlepaddle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact wheel variants (CPU/GPU, CUDA versions) and ecosystem library compatibility change per release and were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "paddlepaddle"
  install_command: "pip install paddlepaddle"
  module_formats: ["wheel", "python"]
  runtime_requirements: "Python with the CPU or GPU wheel variant matched to your devices; pin from the official index"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# PaddlePaddle

## Overview
PaddlePaddle is a full-stack deep-learning framework developed around Baidu's Paddle ecosystem, covering model development, training, inference optimisation, and deployment tooling. It exposes Python APIs for tensors and neural networks alongside C++ inference components and a large domestic model ecosystem.

## When to use
- Projects already committed to the Paddle ecosystem or needing its specific model zoo/hardware support.
- Training and serving pipelines built with Paddle-native libraries.

## When to avoid
- PyTorch-standard teams that rely on the Transformers/PEFT/vLLM ecosystem depth.
- Quick prototypes where existing PyTorch examples and tooling would transfer with less friction.

## Installation and setup
Install the wheel variant for your device from the official Paddle installation page (CPU shown):
```bash
pip install paddlepaddle
```

## Configuration and usage
Run a minimal Paddle tensor-autograd example:
```python
import paddle

x = paddle.randn([3, 3], stop_gradient=False)
y = (x ** 2).sum()
y.backward()
print(x.grad)
```

## Limitations and trade-offs
- Ecosystem gravity differs by region: many Paddle-native libraries and examples assume ecosystem familiarity.
- Wheel/device matching (CPU vs GPU builds) must be pinned per environment.

## Security and trust
- Install only from official Paddle indexes and pin versions in lockfiles.
- Do not load untrusted pickle checkpoints; convert or gate artifacts through safetensors where the ecosystem allows.

## Version notes
- Releases are versioned on GitHub/PyPI; pin the paddlepaddle wheel variant (device/CUDA) from the official installation instructions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PaddlePaddle GitHub repository | https://github.com/PaddlePaddle/Paddle | 2026-12-11 |
| `ev-002` | PaddlePaddle documentation | https://www.paddlepaddle.org.cn/documentation/docs/en/index.html | 2026-12-11 |

**Unknowns:** Exact wheel variants (CPU/GPU, CUDA versions) and ecosystem library compatibility change per release and were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
