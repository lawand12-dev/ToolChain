---
schema_version: "2.0.0"
id: "tech:mlrun"
record_revision: 2
kind: "developer_tool"
name: "MLRun"
aliases: ["MLRun (Iguazio)"]
summary: "Apache-2.0 MLOps orchestration tool for building, tracking, and deploying ML pipelines and functions on Kubernetes."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "self-hosted", "python", "workflows", "kubernetes", "ci-cd"]
maintainer:
  name: "MLRun Community"
  type: "community"
  url: "https://github.com/mlrun"
external_ids:
  github_repo: "mlrun/mlrun"
  pypi_package: "mlrun"
  purl: "pkg:pypi/mlrun"
links:
  official_site: "https://www.mlrun.org"
  documentation: "https://docs.mlrun.org/en/latest/"
  repository: "https://github.com/mlrun/mlrun"
  changelog: "https://github.com/mlrun/mlrun/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project free to self-host; managed MLRun offerings and Kubernetes costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kubernetes-native MLOps pipelines from Python functions to serving (projects, artifacts, pipelines, feature store)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.13.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-08-28"
    - major: '1'
      status: current
      released_at: "2022-04-22"
fit:
  use_when:
    - {"statement": "You need Kubernetes-native MLOps pipelines transitioning from notebooks to deployed functions/models.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want project/artifact tracking and pipeline orchestration self-hosted on your cluster.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need experiment logging; lighter trackers suffice without a K8s platform.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot operate/pin an MLRun platform installation on Kubernetes.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Integrated pipeline/platform on Kubernetes trades against operating MLRun services and version coupling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kubernetes MLOps alternative with different platform/pipeline abstractions.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "MLOps tracking alternative; MLRun adds K8s pipeline/function orchestration.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:aiohttp-retry
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:deprecated
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:docstring-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:deepdiff
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:jsonpath-ng
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "mixed"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "filesystem_read_write"]
  trust_notes: "Scope MLRun platform credentials per project, scrub secrets from tracked artifacts, and restrict cluster access."
evidence:
  - {"id": "ev-001", "claim": "The mlrun/mlrun repository is Apache-2.0 licensed and presents MLRun MLOps orchestration.", "source_url": "https://github.com/mlrun/mlrun", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MLRun documentation covers projects, pipelines, functions, and deployment on Kubernetes.", "source_url": "https://docs.mlrun.org/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official mlrun/mlrun release v1.13.0 confirms version 1.13.0.", source_url: "https://github.com/mlrun/mlrun/releases/tag/v1.13.0", source_tier: "tier1_official_primary", version_scope: "1.13.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mlrun/mlrun releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/mlrun/mlrun/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares urllib3 for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares GitPython for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares aiohttp for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares aiohttp-retry for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares click for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares nest-asyncio for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares ipython for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares numpy for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares pandas for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares pyarrow for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares pyyaml for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares requests for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares tabulate for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares pydantic for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares fsspec for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares python-dotenv for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares setuptools for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares deprecated for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares jinja2 for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares orjson for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares docstring_parser for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares deepdiff for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares pyjwt for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares jsonpath-ng for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official mlrun/mlrun requirements.txt at v1.13.0 declares cachetools for mlrun@1.13.1."
    source_url: "https://github.com/mlrun/mlrun/blob/v1.13.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Platform topology, server components, and SDK APIs evolve across releases; verify deployment requirements at install."
  - "Latest stable version is not asserted here; pin the version from the official releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip install mlrun", "container images"]
  primary_workflows: ["build and run MLOps pipelines from Python functions", "track projects/artifacts and deploy functions/models on Kubernetes"]
  config_files: ["mlrun.yaml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# MLRun

## Overview
MLRun is an Apache-2.0, Kubernetes-native MLOps orchestration project: Python functions become tracked projects, pipelines, and deployable functions/models on Kubernetes, with artifacts and a feature store. Teams self-host the MLRun platform to move workloads from notebooks into reproducible pipelines and serving.

## When to use
- You need Kubernetes-native MLOps pipelines transitioning from notebooks to deployed functions/models.
- You want project/artifact tracking and pipeline orchestration self-hosted on your cluster.

## When to avoid
- You only need experiment logging; lighter trackers suffice without a K8s platform.
- You cannot operate/pin an MLRun platform installation on Kubernetes.

## Installation and setup
Install the MLRun SDK package (platform install follows the pinned release docs):
```bash
pip install mlrun
```

## Configuration and usage
Create a pinned MLRun project for a pipeline run (API per pinned release):
```python
import mlrun  # pin the MLRun release/SDK API from the docs

print("mlrun", mlrun.__version__)
print("Create a pinned project/pipeline and run your function steps on Kubernetes")
```

## Limitations and trade-offs
- Full value requires operating MLRun platform services on Kubernetes, not just the pip SDK.
- SDK, platform, and Kubernetes versions must be pinned and tested as one deployment.

## Security and trust
- Scope platform/API credentials per project and redact secrets from tracked parameters and artifacts.
- Restrict MLRun/Kubernetes access like any internal platform; review functions before running untrusted code.

## Version notes
- Releases are versioned on GitHub/PyPI; pin mlrun SDK and platform versions together on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MLRun repository | https://github.com/mlrun/mlrun | 2026-12-11 |
| `ev-002` | MLRun documentation | https://docs.mlrun.org/en/latest/ | 2026-12-11 |

**Unknowns:** Platform topology, server components, and SDK APIs evolve across releases; verify deployment requirements at install. Latest stable version is not asserted here; pin the version from the official releases page at adoption time.
