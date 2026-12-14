---
schema_version: "2.0.0"
id: "tech:keras"
record_revision: 1
kind: "library"
name: "Keras"
aliases: ["keras-io"]
summary: "High-level deep-learning API (now multi-backend) for building, training, and deploying neural networks in Python on TensorFlow, JAX, or PyTorch."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "gpu-inference", "llm", "runtime"]
maintainer:
  name: "Keras team"
  type: "community"
  url: "https://keras.io"
external_ids:
  context7_id: "/keras-team/keras"
  github_repo: "keras-team/keras"
  pypi_package: "keras"
  purl: "pkg:pypi/keras"
links:
  official_site: "https://keras.io"
  documentation: "https://keras.io/api/"
  repository: "https://github.com/keras-team/keras"
  changelog: "https://github.com/keras-team/keras/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; backend frameworks and GPU compute are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Keras 3 multi-backend release line runs the same API on TensorFlow, JAX, or PyTorch backends."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.16.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-10-11'
    - major: '1'
      status: eol
      released_at: '2016-04-11'
      snapshot_path: "knowledge/versions/tech-keras/1.md"
      migration_url: "https://pypi.org/pypi/keras/json"
    - major: '2'
      status: unknown
      released_at: '2017-03-14'
    - major: '3'
      status: current
      released_at: '2023-11-28'
fit:
  use_when:
    - {"statement": "You want a high-level, beginner-friendly neural-network API with a choice of backend (TensorFlow/JAX/PyTorch).", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are prototyping or teaching models and shipping via Keras export paths (ONNX/TFLite/saved models).", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need low-level PyTorch custom training loops, kernels, or the deepest LLM-training ecosystem features.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your runtime is not Python, or you need a pure inference engine rather than a training framework.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Readable model code and backend portability trade against abstraction overhead versus writing backend-native code.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:tensorflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Keras was originated with TensorFlow and remains a first-class backend choice.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:pytorch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Keras offers a higher-level multi-backend API; PyTorch offers lower-level eager control and ecosystem depth.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Install Keras plus a pinned backend from official indexes; saved-model loading paths can execute code, so prefer vetted safetensors/ONNX artifacts for untrusted models."
evidence:
  - {"id": "ev-001", "claim": "Keras repository is Apache-2.0 licensed (keras-team/keras) as the multi-backend deep-learning API.", "source_url": "https://github.com/keras-team/keras", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Keras documentation describes building and training models across TensorFlow, JAX, and PyTorch backends.", "source_url": "https://keras.io/api/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms keras latest stable version 3.16.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/keras/json","source_tier":"tier2_registry_advisory","version_scope":"3.16.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:keras: versions.tracked_majors (source: https://pypi.org/pypi/keras/json).'
    source_url: https://pypi.org/pypi/keras/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:keras: PyPI requires_dist of keras@3.16.0: numpy (source: https://pypi.org/pypi/keras/json).'
    source_url: https://pypi.org/pypi/keras/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:keras: PyPI requires_dist of keras@3.16.0: rich (source: https://pypi.org/pypi/keras/json).'
    source_url: https://pypi.org/pypi/keras/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:h5py for tech:keras: PyPI requires_dist of keras@3.16.0: h5py (source: https://pypi.org/pypi/keras/json).'
    source_url: https://pypi.org/pypi/keras/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:keras: PyPI requires_dist of keras@3.16.0: packaging (source: https://pypi.org/pypi/keras/json).'
    source_url: https://pypi.org/pypi/keras/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/keras/json). pypi releases: major 0 last published 2017-07-07; major 3 first published 2023-11-28; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/keras/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Backend/version compatibility matrices change per Keras release; pin keras with your chosen backend together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "keras"
  install_command: "pip install keras"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with one backend installed (tensorflow, jax, or torch); pin versions together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Keras

## Overview
Keras is a high-level Python deep-learning API for defining, training, and deploying neural networks. In its current multi-backend form the same Keras code runs on TensorFlow, JAX, or PyTorch, making it a portable layer for prototypes, teaching, and production models that do not need backend-specific low-level control.

## When to use
- Rapid prototyping and education with readable model definitions.
- Portable models that should run across TensorFlow/JAX/PyTorch backends.

## When to avoid
- Custom training loops or kernels where backend-native APIs (especially PyTorch) give more control.
- Production LLM training/serving stacks built directly on PyTorch-native libraries.

## Installation and setup
Install Keras and exactly one pinned backend for your hardware:
```bash
pip install keras  # plus one pinned backend: tensorflow, jax, or torch
```

## Configuration and usage
Define and train a tiny classifier with the Functional/Sequential API:
```python
import os
os.environ.setdefault("KERAS_BACKEND", "tensorflow")  # or "jax" / "torch"

import keras
from keras import layers

model = keras.Sequential([
    layers.Input(shape=(10,)),
    layers.Dense(32, activation="relu"),
    layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
print(model.summary())
```

## Limitations and trade-offs
- Backend version pinning is the main operational friction; Keras, backend, and CUDA versions must move together.
- Abstractions hide backend specifics, which helps portability but can complicate debugging performance bottlenecks.

## Security and trust
- Install from official package indexes and record exact keras/backend versions in your lockfile.
- Treat .keras/.h5 saved models from untrusted sources as code-bearing artifacts; prefer safetensors/ONNX where possible.

## Version notes
- Releases are semantic-versioned on GitHub/PyPI; pin the keras release matching your chosen backend's supported version range.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Keras GitHub repository | https://github.com/keras-team/keras | 2026-12-11 |
| `ev-002` | Keras API documentation | https://keras.io/api/ | 2026-12-11 |

**Unknowns:** Backend/version compatibility matrices change per Keras release; pin keras with your chosen backend together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
