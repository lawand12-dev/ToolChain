---
schema_version: "2.0.0"
id: "tech:tfx"
record_revision: 1
kind: "developer_tool"
name: "TensorFlow Extended (TFX)"
aliases: ["TFX"]
summary: "Apache-2.0 Google production ML pipelines platform (TFDV, Trainer, Pusher, orchestration) for validating, training, and deploying TensorFlow models."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "workflows", "ci-cd", "self-hosted"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://www.tensorflow.org"
external_ids:
  github_repo: "tensorflow/tfx"
  pypi_package: "tfx"
  purl: "pkg:pypi/tfx"
links:
  official_site: "https://www.tensorflow.org/tfx"
  documentation: "https://www.tensorflow.org/tfx/guide"
  repository: "https://github.com/tensorflow/tfx"
  changelog: "https://github.com/tensorflow/tfx/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform free to self-host; cloud orchestration/infrastructure you run it on is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "TFX is in maintenance; new Google-stack deployments should check current upstream guidance and managed alternatives first."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.21.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-03-06"
    - major: '1'
      status: current
      released_at: "2021-07-22"
fit:
  use_when:
    - {"statement": "You run production TensorFlow pipelines and need integrated data validation, training, evaluation, and model deployment stages.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You maintain existing TFX pipelines/components (ExampleGen, StatisticsGen, Trainer, Pusher) and their orchestration.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are starting a new framework-agnostic ML platform; maintained orchestrators (Kubeflow, Flyte, ZenML) are safer defaults.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your models are not TensorFlow-based; TFX components assume TFRecords/TensorFlow training conventions.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "End-to-end production-ML components trade against TensorFlow coupling, maintenance status, and orchestrator complexity.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:tensorflow", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "TFX Trainer and components train and serve TensorFlow models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kubernetes-native ML platform alternative to TFX pipeline orchestration for new deployments.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "kubernetes_admin"]
  trust_notes: "Pipeline jobs run as privileged code with data-store and cluster credentials; scope IAM/RBAC per pipeline and pin tfx with TensorFlow versions."
evidence:
  - {"id": "ev-001", "claim": "The tensorflow/tfx repository is Apache-2.0 licensed and presents TensorFlow Extended (TFX) as a production ML pipelines platform.", "source_url": "https://github.com/tensorflow/tfx", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "TFX documentation covers pipelines and components for data validation, training, model evaluation, and deployment orchestration.", "source_url": "https://www.tensorflow.org/tfx/guide", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms tfx latest stable version 1.21.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tfx/json","source_tier":"tier2_registry_advisory","version_scope":"1.21.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tfx: versions.tracked_majors (source: https://pypi.org/pypi/tfx/json).'
    source_url: https://pypi.org/pypi/tfx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Orchestrators (local/Kubernetes/Vertex), component APIs, and TensorFlow version coupling evolve; pin tfx with TensorFlow and confirm upstream maintenance guidance."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip install tfx"]
  primary_workflows: ["define and run TFX ML pipelines", "validate data with TFDV/statistics components", "train, evaluate, and push models", "orchestrate pipelines locally or on Kubernetes"]
  ci_integration: true
  offline_capable: null
---

# TensorFlow Extended (TFX)

## Overview
TensorFlow Extended (TFX) is Google's Apache-2.0 platform for production ML pipelines on TensorFlow: components such as ExampleGen, StatisticsGen, SchemaGen, Transform, Trainer, Evaluator, and Pusher form a typed pipeline DSL with data validation (TFDV) and model artifact management, runnable under local, Kubernetes, or managed orchestrators.

## When to use
- You run production TensorFlow pipelines and need integrated data validation, training, evaluation, and model deployment stages.
- You maintain existing TFX pipelines/components (ExampleGen, StatisticsGen, Trainer, Pusher) and their orchestration.

## When to avoid
- You are starting a new framework-agnostic ML platform; maintained orchestrators (Kubeflow, Flyte, ZenML) are safer defaults.
- Your models are not TensorFlow-based; TFX components assume TFRecords/TensorFlow training conventions.

## Installation and setup
Install TFX matched to your TensorFlow version:
```bash
pip install tfx
```

## Configuration and usage
Assemble a minimal pipeline and run it with the local DAG runner:
```python
from tfx import v1 as tfx
from tfx.components import CsvExampleGen, Trainer

example_gen = CsvExampleGen(input_base="data/")
trainer = Trainer(module_file="trainer.py", examples=example_gen.outputs["examples"])
pipeline = tfx.dsl.Pipeline(
    pipeline_name="my-pipeline",
    components=[example_gen, trainer],
)
tfx.orchestration.LocalDagRunner().run(pipeline)
```

## Limitations and trade-offs
- Deep TensorFlow coupling: data formats, training modules, and serving assume the TF ecosystem end to end.
- Maintenance status plus orchestrator choices (local/Kubernetes/cloud) make new-platform adoption a deliberate, checked decision.

## Security and trust
- Pipeline components read production data and write model artefacts; scope cloud/cluster credentials per pipeline, not per workstation.
- Pin tfx with TensorFlow and orchestrator components; treat training module files as deployable code under review.

## Version notes
- Releases are versioned on GitHub/PyPI; pin tfx and TensorFlow as one tested set.
- Component APIs (especially Trainer/Transform) change across majors — re-validate schemas/statistics on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The tensorflow/tfx repository is Apache-2.0 licensed and | https://github.com/tensorflow/tfx | 2026-12-11 |
| `ev-002` | TFX documentation | https://www.tensorflow.org/tfx/guide | 2026-12-11 |

**Unknowns:** Orchestrators (local/Kubernetes/Vertex), component APIs, and TensorFlow version coupling evolve; pin tfx with TensorFlow and confirm upstream maintenance guidance. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
