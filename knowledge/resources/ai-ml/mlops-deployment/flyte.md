---
schema_version: "2.0.0"
id: "tech:flyte"
record_revision: 1
kind: "developer_tool"
name: "Flyte"
aliases: ["Flyte (flytekit)"]
summary: "Apache-2.0 workflow orchestration platform for ML and data pipelines, using the flytekit Python SDK to define tasks on Kubernetes."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "kubernetes", "workflows", "self-hosted", "ci-cd"]
maintainer:
  name: "Flyte"
  type: "foundation"
  url: "https://flyte.org"
external_ids:
  github_repo: "flyteorg/flyte"
  pypi_package: "flytekit"
  purl: "pkg:pypi/flytekit"
links:
  official_site: "https://flyte.org"
  documentation: "https://docs.flyte.org"
  repository: "https://github.com/flyteorg/flyte"
  changelog: "https://github.com/flyteorg/flyte/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform free to self-host; Kubernetes/cloud infrastructure and managed offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Type-safe workflow orchestration (flytekit tasks/workflows registered to a Flyte backend on Kubernetes) from the LF AI & Data ecosystem."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.16.32"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-09-06"
    - major: '1'
      status: current
      released_at: "2022-04-26"
fit:
  use_when:
    - {"statement": "You run ML/data pipelines on Kubernetes and want strongly typed Python tasks/workflows with a hosted execution backend.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need reproducible, versioned workflow registration and execution across dev and production clusters.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You have no Kubernetes platform to operate; Flyte's backend expects a cluster and its storage/secret components.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your pipelines are simple local scripts; a lightweight orchestrator (Prefect/Dagster/Airflow) is less overhead.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Typed, scalable workflow execution trades against operating a Flyte backend (cluster, storage, registration) alongside flytekit.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:kubernetes", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Flyte backend deploys and executes workflow tasks as Kubernetes workloads.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Workflow-orchestration alternative within the Kubernetes ML platform space.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["kubernetes_admin", "filesystem_read_write", "network_socket", "object_storage"]
  trust_notes: "Register only reviewed flytekit code, scope cluster service accounts and object-store credentials per project, and pin flytekit with the backend version."
evidence:
  - {"id": "ev-001", "claim": "The flyteorg/flyte repository is Apache-2.0 licensed and presents Flyte as a workflow orchestration platform for ML and data pipelines.", "source_url": "https://github.com/flyteorg/flyte", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Flyte documentation covers flytekit tasks/workflows, registration, and deploying/running workflows on a Flyte backend.", "source_url": "https://docs.flyte.org", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms flytekit latest stable version 1.16.32 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/flytekit/json","source_tier":"tier2_registry_advisory","version_scope":"1.16.32","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flyte: versions.tracked_majors (source: https://pypi.org/pypi/flytekit/json).'
    source_url: https://pypi.org/pypi/flytekit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Backend components, flytekit APIs, and registration tooling evolve across releases; pin flytekit with the Flyte backend/container versions together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip install flytekit", "flytectl binary", "helm deployment"]
  primary_workflows: ["define tasks and workflows in Python with flytekit", "register and version workflows", "execute workflows on a Kubernetes backend"]
  ci_integration: true
  offline_capable: false
---

# Flyte

## Overview
Flyte is an Apache-2.0 workflow-orchestration platform (LF AI & Data foundation) for ML and data pipelines. Developers define strongly typed tasks and workflows in Python with `flytekit`, register versioned workflows to a Flyte backend, and executions run as Kubernetes pods with tracked inputs, outputs, and lineage. The trade-off is operating that backend alongside your cluster.

## When to use
- You run ML/data pipelines on Kubernetes and want strongly typed Python tasks/workflows with a hosted execution backend.
- You need reproducible, versioned workflow registration and execution across dev and production clusters.

## When to avoid
- You have no Kubernetes platform to operate; Flyte's backend expects a cluster and its storage/secret components.
- Your pipelines are simple local scripts; a lightweight orchestrator (Prefect/Dagster/Airflow) is less overhead.

## Installation and setup
Install flytekit for workflow definitions (the Flyte backend itself deploys via Helm on Kubernetes):
```bash
pip install flytekit
```

## Configuration and usage
Define a typed task and workflow in flytekit:
```python
from flytekit import task, workflow

@task
def double(x: int) -> int:
    return x * 2

@workflow
def my_workflow(x: int) -> int:
    return double(x=x)
```

## Limitations and trade-offs
- Real deployments require the Flyte backend (control plane, data plane, storage), not just the Python SDK.
- Type/container discipline is strict: tasks must be packaged reproducibly for remote execution.

## Security and trust
- Registered workflows execute arbitrary code on your cluster; gate registration through reviewed CI like any deployment.
- Scope Kubernetes service accounts and object-store credentials per project/domain; never share admin credentials with task code.

## Version notes
- Backend and flytekit release on GitHub/PyPI; pin flytekit with the backend version it was tested against.
- Registration/CLI tooling (`flytectl`, `pyflyte`) evolves — re-register workflows deliberately on upgrade, not implicitly.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The flyteorg/flyte repository is Apache-2.0 licensed and | https://github.com/flyteorg/flyte | 2026-12-11 |
| `ev-002` | Flyte documentation | https://docs.flyte.org | 2026-12-11 |

**Unknowns:** Backend components, flytekit APIs, and registration tooling evolve across releases; pin flytekit with the Flyte backend/container versions together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
