---
schema_version: "2.0.0"
id: "tech:kedro"
record_revision: 2
kind: "framework"
name: "Kedro"
aliases: ["kedro"]
summary: "Apache-2.0 Python framework for structuring data-science and ML work as reproducible pipelines of nodes wired through a data catalog."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "workflows", "self-hosted"]
maintainer:
  name: "Kedro Team"
  type: "community"
  url: "https://kedro.org"
external_ids:
  github_repo: "kedro-org/kedro"
  pypi_package: "kedro"
  purl: "pkg:pypi/kedro"
links:
  official_site: "https://kedro.org"
  documentation: "https://docs.kedro.org/"
  repository: "https://github.com/kedro-org/kedro"
  changelog: "https://github.com/kedro-org/kedro/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; cloud run time and integrations are your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Project scaffolding plus pipeline execution: nodes, a data catalog, and sessions separate logic from I/O configuration."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-05-16"
    - major: '1'
      status: current
      released_at: "2025-07-22"
fit:
  use_when:
    - {"statement": "You need reproducible ML/data pipelines with explicit nodes, inputs/outputs, and a data catalog decoupled from code.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want standard project structure (src, conf, catalog) so pipeline logic is testable and portable across environments.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You need scheduled, server-side orchestration with retries and a UI; Airflow/ZenML-style runners fit that layer.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need experiment tracking or a model registry; MLflow covers that surface without a pipeline framework.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Explicit catalog/pipeline discipline trades against project-scaffolding conventions your team must adopt consistently.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:zenml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kedro's project/pipeline/catalog structure versus ZenML's portable @step/@pipeline stacks.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:airflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "In-repo pipeline execution framework versus Airflow's scheduled DAG orchestration service.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:more-itertools
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:behave
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:markdownify
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Catalog credentials and dataset locations live in conf/; keep secrets out of catalog files and scope them per environment."
evidence:
  - {"id": "ev-001", "claim": "The kedro-org/kedro repository is Apache-2.0 licensed and presents Kedro as a framework for data science pipelines.", "source_url": "https://github.com/kedro-org/kedro", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Kedro documentation covers projects, pipelines and nodes, the data catalog, and running pipelines with sessions.", "source_url": "https://docs.kedro.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official kedro-org/kedro release 1.9.0 confirms version 1.9.0.", source_url: "https://github.com/kedro-org/kedro/releases/tag/1.9.0", source_tier: "tier1_official_primary", version_scope: "1.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kedro-org/kedro releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/kedro-org/kedro/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares attrs for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares build for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares click for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares fsspec for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares gitpython for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares more_itertools for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares omegaconf for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares PyYAML for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares rich for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares tomli-w for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares beautifulsoup4 for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares behave for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares coverage[toml] for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares fastapi for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares ipython for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares markdownify for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares mypy for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares pandas for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares pydantic for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares pytest-cov for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares pytest-mock for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares pytest-xdist[psutil] for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares pytest for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares s3fs for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official kedro-org/kedro pyproject.toml at 1.9.0 declares uvicorn for kedro@1.9.0."
    source_url: "https://github.com/kedro-org/kedro/blob/1.9.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Catalog/dataset integrations and session APIs evolve across majors; pin kedro with the dataset plugins your project uses."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  domain: "mlops_pipeline_framework"
  primary_languages: ["Python"]
  rendering_or_execution_model: "pipeline execution: nodes wired into a pipeline and run through a Kedro session"
  install_command: "pip install kedro"
  routing_model: null
  deployment_targets: ["local", "cloud"]
  built_in_capabilities: ["pipeline_nodes", "data_catalog", "project_scaffolding"]
  starter_cli: "kedro new"
---

# Kedro

## Overview
Kedro is an Apache-2.0 Python framework that structures data-science and ML projects as pipelines of nodes connected by named datasets in a data catalog. Project scaffolding (`kedro new`), configuration under `conf/`, and session-based runs separate transformation logic from where data actually lives, so the same pipeline runs against local files in development and remote stores in production.

## When to use
- You need reproducible ML/data pipelines with explicit nodes, inputs/outputs, and a data catalog decoupled from code.
- You want standard project structure (src, conf, catalog) so pipeline logic is testable and portable across environments.

## When to avoid
- You need scheduled, server-side orchestration with retries and a UI; Airflow/ZenML-style runners fit that layer.
- You only need experiment tracking or a model registry; MLflow covers that surface without a pipeline framework.

## Installation and setup
Install Kedro and scaffold or attach it to a project with the pinned release's starter:
```bash
pip install kedro
kedro new
```

## Configuration and usage
Wire functions into a pipeline by their catalog dataset names:
```python
from kedro.pipeline import Pipeline, node

pipe = Pipeline([
    node(func=clean, inputs="raw", outputs="clean"),
    node(func=train, inputs="clean", outputs="model"),
])
print(pipe.nodes)
```

## Limitations and trade-offs
- Value comes from adopting Kedro's project layout and catalog conventions; lightly-structured notebook workflows gain little.
- Scheduling, remote execution, and serving are not built in — pair Kedro with your scheduler/deployment layer.

## Security and trust
- Keep catalog credentials in environment/config layers, never hard-coded in node code or committed YAML.
- Pipeline code runs arbitrary Python with your filesystem/network permissions; review nodes like production services.

## Version notes
- Releases are versioned on GitHub/PyPI; pin kedro with your dataset/catalog plugins as one tested set.
- Session and catalog APIs shift across majors — re-run your pipeline end-to-end on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The kedro-org/kedro repository is Apache-2.0 licensed and | https://github.com/kedro-org/kedro | 2026-12-11 |
| `ev-002` | Kedro documentation | https://docs.kedro.org/ | 2026-12-11 |

**Unknowns:** Catalog/dataset integrations and session APIs evolve across majors; pin kedro with the dataset plugins your project uses. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
