---
schema_version: "2.0.0"
id: "tech:jax"
record_revision: 2
kind: "library"
name: "JAX"
aliases: ["jax"]
summary: "Google Apache-2.0 numerical-computation library combining NumPy-style APIs with XLA compilation for fast CPU, GPU, and TPU programs."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "gpu-inference", "runtime", "distributed-systems"]
maintainer:
  name: "Google (JAX Authors)"
  type: "company"
  url: "https://github.com/jax-ml/jax"
external_ids:
  context7_id: "/jax-ml/jax"
  github_repo: "jax-ml/jax"
  pypi_package: "jax"
  purl: "pkg:pypi/jax"
links:
  official_site: "https://jax.readthedocs.io"
  documentation: "https://jax.readthedocs.io/en/latest/"
  repository: "https://github.com/jax-ml/jax"
  changelog: "https://github.com/jax-ml/jax/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; accelerator hardware/cloud TPUs are billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Functional transformations (jit, grad, vmap, pmap/shard_map) compile NumPy-style code to XLA executables."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.12.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-12-07"
fit:
  use_when:
    - {"statement": "You need high-performance numerical training/research on CPU/GPU/TPU with XLA compilation and explicit functional transforms.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You want the mainstream LLM fine-tuning ecosystem (HF/PEFT/Axolotl), which is PyTorch-first.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "JAX's functional programming model and XLA compile times are a learning curve versus eager PyTorch debugging.", "evidence_ids": ["ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "alternative_to", status: "conditional", conditions: "JAX combines NumPy-style APIs with XLA compilation for CPU, GPU and TPU programs, while PyTorch provides tensor computation, autograd and GPU acceleration for training and running neural networks in Python.", evidence_ids: ["ev-001"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "JAX executes on your accelerators locally; pin the jax/jaxlib build matched to your CPU/GPU/TPU platform from the official index."
evidence:
  - {"id": "ev-001", "claim": "JAX is Apache-2.0 licensed in the jax-ml/jax repository as a NumPy-interface ML framework with XLA acceleration.", "source_url": "https://github.com/jax-ml/jax/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official JAX documentation covers jit, grad, vmap, distributed arrays, and multi-device computation.", "source_url": "https://jax.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms jax latest stable version 0.12.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/jax/json","source_tier":"tier2_registry_advisory","version_scope":"0.12.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:jax: versions.tracked_majors (source: https://pypi.org/pypi/jax/json).'
    source_url: https://pypi.org/pypi/jax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:jax: PyPI requires_dist of jax@0.12.1: numpy>=2.2 (source: https://pypi.org/pypi/jax/json).'
    source_url: https://pypi.org/pypi/jax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:jax: PyPI requires_dist of jax@0.12.1: scipy>=1.15 (source: https://pypi.org/pypi/jax/json).'
    source_url: https://pypi.org/pypi/jax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:jax: PyPI requires_dist of jax@0.12.1: requests; extra == "tpu" (source: https://pypi.org/pypi/jax/json).'
    source_url: https://pypi.org/pypi/jax/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; pin jax/jaxlib wheels (cpu/cuda/tpu variants) from the official installation index.", "TPU-specific performance and sharding behaviour must be benchmarked on the target accelerator."]
spec:
  package_ecosystem: "PyPI"
  package_name: "jax"
  install_command: "pip install jax"
  module_formats: ["wheel"]
  runtime_requirements: "Python >=3.10; jaxlib build matched to CPU/CUDA/TPU"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# JAX

## Overview
JAX is Google's Apache-2.0 Python library for high-performance numerical computation: a NumPy-compatible API whose functions are traced and compiled to XLA executables for CPU, GPU, and TPU. Its composable transformations — `jit`, `grad`, `vmap`, and sharding — underpin research codebases (Flax, physics simulators, RL) and Google's own TPU training stacks.

## When to use
- Performance-critical numerical/ML research, custom training loops, and TPU programmes.
- Vectorised simulations and differentiable programming beyond standard neural-network frameworks.

## When to avoid
- Typical LLM fine-tuning/serving where PyTorch + HF tooling provides recipes and pretrained weights out of the box.
- Teams unwilling to adopt a functional-programming style for model code.

## Installation and setup
```bash
pip install jax
# GPU/TPU wheels: follow the official installation guide for your platform's jaxlib build.
```

## Configuration and usage
```python
import jax
import jax.numpy as jnp

@jax.jit
def loss(params, x, y):
    return jnp.sum((params @ x - y) ** 2)

grad_fn = jax.jit(jax.grad(loss))
print(grad_fn(jnp.ones(4), jnp.ones((4, 1)), jnp.ones(1)))
```

## Limitations and trade-offs
- XLA compilation time and functional style complicate step-through debugging versus eager frameworks.
- Pretrained-model ecosystem is smaller than PyTorch's; many weights require manual porting.

## Security and trust
- Install jaxlib from Google's official package index matched to your accelerator; pin versions in lockfiles.
- Treat traced functions as local code — no sandboxing is provided or implied.

## Version notes
- No exact latest-stable version is asserted here. Apache-2.0 licence per the official LICENSE file.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/jax-ml/jax/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation | https://jax.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin jax/jaxlib wheels (cpu/cuda/tpu variants) from the official installation index. TPU-specific performance and sharding behaviour must be benchmarked on the target accelerator.
