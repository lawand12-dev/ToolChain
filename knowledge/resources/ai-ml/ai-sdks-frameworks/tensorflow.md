---
schema_version: "2.0.0"
id: "tech:tensorflow"
record_revision: 1
kind: "library"
name: "TensorFlow"
aliases: []
summary: "Google open-source end-to-end ML platform for training and serving neural networks, with Keras APIs and TFX production tooling."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "runtime", "llm", "embeddings", "gpu-inference"]
maintainer:
  name: "Google (TensorFlow Authors)"
  type: "company"
  url: "https://www.tensorflow.org"
external_ids:
  github_repo: "tensorflow/tensorflow"
  pypi_package: "tensorflow"
  purl: "pkg:pypi/tensorflow"
  context7_id: "/tensorflow/tensorflow"
links:
  official_site: "https://www.tensorflow.org"
  documentation: "https://www.tensorflow.org/guide"
  repository: "https://github.com/tensorflow/tensorflow"
  changelog: "https://github.com/tensorflow/tensorflow/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; TPU/GPU cloud compute is billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "TensorFlow 2.x line with Keras 3 multi-backend support; exact latest version not asserted here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.22.0"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2019-09-30"}]
  lts: null
fit:
  use_when:
    - {"statement": "You maintain existing TF/Keras models or need TensorFlow Serving/SavedModel deployment inside a Google-oriented stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are starting new LLM training/fine-tuning in Python, where the PyTorch+HF ecosystem is the prevailing default.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Maintaining two framework ecosystems duplicates tooling; most current LLM fine-tuning recipes target PyTorch first.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:mlflow", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "MLflow tracks and serves TensorFlow/Keras models through its TensorFlow flavor.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:flatbuffers
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:termcolor
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:keras
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_access"]
  trust_notes: "SavedModel artifacts are trusted code/data bundles; pin versions and only load models from trusted sources."
evidence:
  - {"id": "ev-001", "claim": "TensorFlow is Apache-2.0 licensed on GitHub (tensorflow/tensorflow) as an end-to-end ML platform.", "source_url": "https://github.com/tensorflow/tensorflow/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official TensorFlow guides cover Keras model building, distribution strategies, and export/serving workflows.", "source_url": "https://www.tensorflow.org/guide", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms tensorflow latest stable version 2.22.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tensorflow/json","source_tier":"tier2_registry_advisory","version_scope":"2.22.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/tensorflow/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/tensorflow/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:flatbuffers for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: flatbuffers>=25.9.23 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: packaging (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: protobuf<8.0.0,>=6.31.1 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: requests<3,>=2.21.0 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:termcolor for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: termcolor>=1.1.0 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: grpcio<2.0,>=1.24.3 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:keras for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: keras>=3.12.0 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: numpy>=1.26.0 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:h5py for tech:tensorflow: PyPI requires_dist of tensorflow@2.22.0: h5py<3.15.0,>=3.11.0 (source: https://pypi.org/pypi/tensorflow/json).'
    source_url: https://pypi.org/pypi/tensorflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; pin the tensorflow wheel matched to your Python/CUDA (or CPU) target.", "Keras 3's multi-backend behaviour can differ from legacy TF-core semantics; verify migration for existing models."]
spec:
  package_ecosystem: "PyPI"
  package_name: "tensorflow"
  install_command: "pip install tensorflow"
  module_formats: ["wheel"]
  runtime_requirements: "Python >=3.9; CPU wheel by default, GPU support via platform-specific builds"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# TensorFlow

## Overview
TensorFlow is Google's open-source end-to-end ML platform: a tensor computation framework with the Keras high-level API (Keras 3 multi-backend), distributed training strategies, and production tooling (SavedModel, TensorFlow Serving, TFX). It remains common in large organisations with existing TF estates, while new LLM training overwhelmingly targets PyTorch.

## When to use
- Maintaining, retraining, or serving existing Keras/TensorFlow models and pipelines.
- TPU-oriented training where Google's XLA tooling is already standardised.

## When to avoid
- Greenfield LLM fine-tuning where HF/PyTorch recipes and community support concentrate.
- Lightweight CPU-only ML where scikit-learn avoids a heavy framework install.

## Installation and setup
```bash
pip install tensorflow
# CPU-only environments can install the lighter tensorflow-cpu wheel instead.
```

## Configuration and usage
```python
import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(4,)),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(1),
])
model.compile(optimizer="adam", loss="mse")
print(model.summary())
```

## Limitations and trade-offs
- Heavyweight install versus scikit-learn/JAX for many workloads; version pinning across Python/CUDA matters.
- New LLM ecosystem momentum (fine-tuning libraries, serving recipes) lands on PyTorch first.

## Security and trust
- Only load SavedModel artifacts from trusted sources and pin exact wheel versions in lockfiles.
- Keep training data handling inside your environment; export artifacts can embed sample data.

## Version notes
- No exact latest-stable version is asserted here. Apache-2.0 licence per the official LICENSE file; pin wheels from PyPI/official indexes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/tensorflow/tensorflow/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official guides | https://www.tensorflow.org/guide | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the tensorflow wheel matched to your Python/CUDA (or CPU) target. Keras 3's multi-backend behaviour can differ from legacy TF-core semantics; verify migration for existing models.
