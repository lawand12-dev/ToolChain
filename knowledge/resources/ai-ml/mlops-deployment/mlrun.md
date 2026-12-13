---
schema_version: "2.0.0"
id: "tech:mlrun"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"PyPI registry confirms mlrun latest stable version 1.13.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mlrun/json","source_tier":"tier2_registry_advisory","version_scope":"1.13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mlrun: versions.tracked_majors (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: urllib3~=2.6 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:gitpython for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: GitPython>=3.1.41,~=3.1 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: aiohttp~=3.11 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:aiohttp-retry for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: aiohttp-retry~=2.9 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:click for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: click~=8.1 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:nest-asyncio for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: nest-asyncio~=1.0 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: ipython~=8.10 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: numpy<1.27.0,>=1.26.4 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: pandas<2.2,>=1.2 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: pyarrow<24,>=10.0 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: pyyaml<7,>=6.0.2 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: requests~=2.32 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: tabulate~=0.8.6 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: pydantic>=1.10.15 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: fsspec<=2025.7.0,>=2025.5.1 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: python-dotenv~=1.0 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: setuptools>=75.2 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:deprecated for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: deprecated~=1.2 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: jinja2>=3.1.6,~=3.1 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: orjson<4,>=3.9.15 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:docstring-parser for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: docstring_parser~=0.16 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:deepdiff for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: deepdiff<9.0.0,>=8.6.1 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: pyjwt~=2.10 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:jsonpath-ng for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: jsonpath-ng~=1.7 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:mlrun: PyPI requires_dist of mlrun@1.13.1: cachetools~=6.2 (source: https://pypi.org/pypi/mlrun/json).'
    source_url: https://pypi.org/pypi/mlrun/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
