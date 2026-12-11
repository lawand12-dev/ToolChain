---
schema_version: 2.0.0
id: tech:mlflow
record_revision: 1
kind: developer_tool
name: MLflow
aliases:
- mlflow-tracking
summary: Open-source AI/ML platform for experiment tracking, model registry, deployment, and LLM evaluation/provenance across frameworks and providers.
primary_category: ai-ml
subcategory: ai-evaluation-observability
tags:
- open-source
- observability
- python
- api-first
- self-hosted
maintainer:
  name: MLflow Contributors
  type: community
  url: https://mlflow.org
external_ids:
  github_repo: mlflow/mlflow
  pypi_package: mlflow
  purl: pkg:pypi/mlflow@3.18.1
links:
  official_site: https://mlflow.org
  documentation: https://mlflow.org/docs/latest/
  repository: https://github.com/mlflow/mlflow
  changelog: https://github.com/mlflow/mlflow/releases
  security_advisories: https://github.com/mlflow/mlflow/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source platform; Databricks-hosted MLflow is commercial.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: v3.18.1 verified on GitHub (mlflow/mlflow) on 2026-12-11 under Apache-2.0.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.18.1
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You run many ML/LLM experiments and need one system of record for params, metrics, artifacts, code versions, and registered model versions.
    evidence_ids:
    - ev-002
  - statement: You evaluate LLM applications offline (datasets + scorers) and want results tracked alongside classical experiment metrics.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You only need lightweight LLM tracing/prompts in production and prefer a dedicated observability product; Langfuse/Phoenix are narrower there.
    evidence_ids:
    - ev-002
  - statement: You have no experiment-governance need — a notebook and a CSV suffice until models reach production accountability.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: One platform for tracking-through-registry-through-evaluation, at the cost of operating a backend store + artifact store and learning its entity model (runs, experiments, registry stages).
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langfuse
  relation: alternative_to
  source_version_range: '>=3.0'
  target_version_range: null
  conditions: Langfuse is LLM-observability-first (tracing/prompts/evals); MLflow spans classical ML tracking, registry, and LLM evaluation in one platform.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:promptfoo
  relation: works_with
  source_version_range: '>=3.0'
  target_version_range: null
  conditions: Promptfoo evaluates prompts/models in CI; teams commonly log comparable metrics/traces into MLflow for longitudinal comparison.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: '>=3.0'
  target_version_range: 3.10+
  conditions: MLflow's tracking/evaluate APIs are Python-first (with Java/REST clients).
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: pypi
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - outbound_network
  - backend_store_access
  trust_notes: 'Tracking servers store artifacts, params, and (in LLM tracing) prompt/response payloads: treat the MLflow backend and artifact store as sensitive, authenticate the tracking server, and never log raw secrets as params.'
evidence:
- id: ev-001
  claim: MLflow v3.18.1 is published on GitHub (mlflow/mlflow) under Apache-2.0.
  source_url: https://github.com/mlflow/mlflow/releases
  source_tier: tier1_official_primary
  version_scope: 3.18.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official MLflow documentation introduces tracking, model registry, deployment, and LLM evaluation capabilities.
  source_url: https://mlflow.org/docs/latest/
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official MLflow tracking documentation covers logging params, metrics, tags, and artifacts from Python.
  source_url: https://mlflow.org/docs/latest/tracking/
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official MLflow evaluation documentation covers evaluating models/LLM outputs with scorers and datasets.
  source_url: https://mlflow.org/docs/latest/evaluation/
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
unknowns:
- Databricks-hosted MLflow features (Unity Catalog lineage, serverless model serving) diverge from the open-source server verified here.
spec:
  interface: browser
  install_methods:
  - pip
  - docker_compose
  - mlflow_cloud
  - kubernetes_helm
  primary_workflows:
  - experiment_tracking
  - model_registry
  - llm_evaluation
  - model_deployment
  config_files:
  - mlflow.db
  - mlartifacts/
  - .mlflow/
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# MLflow

## Overview
MLflow is the open-source ML platform originally from Databricks: a tracking server records experiment runs (params, metrics, tags, artifacts, lineage), a model registry versions packaged models with aliases/stages, and the 3.x line adds first-class LLM evaluation (datasets, scorers, tracing) and agent observability. It is framework-agnostic — PyTorch, scikit-learn, and LLM apps all log through the same fluent APIs — and self-hostable with a SQL backend store plus object artifact storage. Managed Databricks MLflow extends it; the OSS server is the portable core.

## When to use
- You run many ML/LLM experiments and need one system of record for params, metrics, artifacts, code versions, and registered model versions.
- You evaluate LLM applications offline (datasets + scorers) and want results tracked alongside classical experiment metrics.
- You need a self-hostable tracking server + registry without adopting a single cloud vendor's ML platform.

## When to avoid
- You only need lightweight LLM tracing/prompts in production and prefer a dedicated observability product; Langfuse/Phoenix are narrower there.
- You have no experiment-governance need — a notebook and a CSV suffice until models reach production accountability.

## Installation and setup
Install the pinned MLflow Python package:

```bash
pip install mlflow==3.18.1
mlflow --version
```

## Configuration and usage
Log an experiment run with params, metrics, and an artifact:

```python
import mlflow
mlflow.set_tracking_uri('http://localhost:5000')
mlflow.set_experiment('catalog-recommender')
with mlflow.start_run(run_name='baseline') as run:
    mlflow.log_param('learning_rate', 0.01)
    mlflow.log_metric('ndcg', 0.842)
    mlflow.set_tag('git_commit', 'abc1234')
print(run.info.run_id)
```

Serve a local tracking UI backed by SQLite for development:

```bash
mlflow ui --backend-store-uri sqlite:///mlflow.db --default-artifact-root ./mlartifacts --port 5000
```

## Limitations and trade-offs
- Operating production MLflow means running the tracking server plus SQL/object backends with backups and auth in front — not a single binary free lunch.
- LLM trace volume and artifact retention grow fast; lifecycle policies for old runs/artifacts must be designed.
- Databricks-specific features are the gravitational pull in docs/examples; verify portability of workflows you adopt.

## Security and trust
- Authenticate the tracking server (reverse proxy/OAuth) and encrypt artifact storage: trace payloads often contain prompts and customer data.
- Never log secrets/tokens as params or tags; scrub inputs before tracing LLM calls in regulated domains.

## Version notes
`v3.18.1` (2026-12-09) is the latest verified stable release as of 2026-12-11.
Pin the `mlflow` Python package and server version together; tracking-client/server skew can reject newer run attributes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MLflow v3.18.1 is published on GitHub (mlflow/mlflow) under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official MLflow documentation introduces tracking, model registry, deployment, and LLM evaluation capabilities. | mlflow.org | 2026-12-11 |
| `ev-003` | Official MLflow tracking documentation covers logging params, metrics, tags, and artifacts from Python. | mlflow.org | 2026-12-11 |
| `ev-004` | Official MLflow evaluation documentation covers evaluating models/LLM outputs with scorers and datasets. | mlflow.org | 2026-12-11 |

**Unknowns:** Databricks-hosted MLflow features (Unity Catalog lineage, serverless model serving) diverge from the open-source server verified here.
