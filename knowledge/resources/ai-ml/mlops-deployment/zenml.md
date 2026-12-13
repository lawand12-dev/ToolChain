---
schema_version: "2.0.0"
id: "tech:zenml"
record_revision: 1
kind: "developer_tool"
name: "ZenML"
aliases: ["zenml"]
summary: "Apache-2.0 ML workflow framework for building portable, reproducible pipelines as @step/@pipeline code across local and cloud stacks."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "workflows", "ci-cd", "self-hosted", "api-first"]
maintainer:
  name: "ZenML"
  type: "company"
  url: "https://zenml.io"
external_ids:
  github_repo: "zenml-io/zenml"
  pypi_package: "zenml"
  purl: "pkg:pypi/zenml"
links:
  official_site: "https://zenml.io"
  documentation: "https://docs.zenml.io"
  repository: "https://github.com/zenml-io/zenml"
  changelog: "https://github.com/zenml-io/zenml/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; cloud stack components and ZenML Pro offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pipeline-as-code layer (@step/@pipeline + stacks for orchestrators, artifact stores, experiment trackers) over your existing infra."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.99.0"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2020-12-21"}]
fit:
  use_when:
    - {"statement": "You want portable ML pipelines defined in Python that can move between local and cloud stacks without rewrites.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need reproducible pipeline runs with tracked artifacts, parameters, and stack components (orchestrator/tracker/store).", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a full Kubernetes ML platform with notebooks/tuning UI; Kubeflow covers that broader surface.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your workflows are general data-job DAGs, not ML pipelines; Airflow/Prefect/Dagster are more direct fits.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Portable pipeline-as-code trades against stack-configuration complexity and ZenML version/artifact-store coupling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Full Kubernetes ML platform alternative to ZenML's pipeline-as-code layer over chosen stacks.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ZenML stacks can use MLflow as the experiment tracker component for pipeline runs.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:asgiref
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:distro
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jsonref
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:structlog
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:marshmallow
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "kubernetes_admin"]
  trust_notes: "Stack credentials (cloud/object-store/tracker) live in your ZenML/secrets configuration; scope them per environment and pin zenml with stack integrations."
evidence:
  - {"id": "ev-001", "claim": "The zenml-io/zenml repository is Apache-2.0 licensed and presents ZenML for building portable, reproducible ML pipelines.", "source_url": "https://github.com/zenml-io/zenml", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ZenML documentation covers @step/@pipeline workflows, stacks, orchestrators, artifact stores, and experiment trackers.", "source_url": "https://docs.zenml.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms zenml latest stable version 0.99.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/zenml/json","source_tier":"tier2_registry_advisory","version_scope":"0.99.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/zenml/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:asgiref for tech:zenml: PyPI requires_dist of zenml@0.99.0: asgiref~=3.10.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:zenml: PyPI requires_dist of zenml@0.99.0: click<=8.5.0,>=8.3.3 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:zenml: PyPI requires_dist of zenml@0.99.0: cloudpickle>=2.0.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:distro for tech:zenml: PyPI requires_dist of zenml@0.99.0: distro<2.0.0,>=1.6.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:gitpython for tech:zenml: PyPI requires_dist of zenml@0.99.0: gitpython<4.0.0,>=3.1.18 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jsonref for tech:zenml: PyPI requires_dist of zenml@0.99.0: jsonref (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:zenml: PyPI requires_dist of zenml@0.99.0: packaging>=24.1 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:zenml: PyPI requires_dist of zenml@0.99.0: psutil>=5.0.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:zenml: PyPI requires_dist of zenml@0.99.0: pydantic<=2.12.5,>=2.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:zenml: PyPI requires_dist of zenml@0.99.0: pydantic-settings<3.0.0,>=2.0.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:zenml: PyPI requires_dist of zenml@0.99.0: python-dateutil<3.0.0,>=2.8.1 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:zenml: PyPI requires_dist of zenml@0.99.0: pyyaml>=6.0.1 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:zenml: PyPI requires_dist of zenml@0.99.0: rich>=12.0.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:zenml: PyPI requires_dist of zenml@0.99.0: setuptools>=70.0.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:structlog for tech:zenml: PyPI requires_dist of zenml@0.99.0: structlog>=25.5.0 (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:zenml: PyPI requires_dist of zenml@0.99.0: boto3>=1.16.0; extra == "aws-rds-iam" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:zenml: PyPI requires_dist of zenml@0.99.0: requests<3.0.0,>=2.27.11; extra == "connectors-azure" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:marshmallow for tech:zenml: PyPI requires_dist of zenml@0.99.0: marshmallow<4.0.0; extra == "connectors-azure" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:zenml: PyPI requires_dist of zenml@0.99.0: ruff>=0.1.7; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:zenml: PyPI requires_dist of zenml@0.99.0: coverage[toml]<8.0.0,>=7.6.1; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:zenml: PyPI requires_dist of zenml@0.99.0: pytest<10.0.0,>=9.0.3; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:zenml: PyPI requires_dist of zenml@0.99.0: httpx<1.0.0,>=0.23.0; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:zenml: PyPI requires_dist of zenml@0.99.0: beautifulsoup4<5.0.0,>=4.12.0; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:zenml: PyPI requires_dist of zenml@0.99.0: mypy==1.18.2; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:tox for tech:zenml: PyPI requires_dist of zenml@0.99.0: tox>=3.24.3; extra == "dev" (source: https://pypi.org/pypi/zenml/json).'
    source_url: https://pypi.org/pypi/zenml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Stack components, orchestrator integrations, and step/pipeline APIs evolve across majors; pin zenml with your stack configuration and test portability."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip install zenml"]
  primary_workflows: ["define ML pipelines with @step and @pipeline", "run and track pipelines across stacks", "deploy pipelines to cloud orchestrators"]
  ci_integration: true
  offline_capable: null
---

# ZenML

## Overview
ZenML is an Apache-2.0 framework for ML workflows as Python code: `@step` functions compose into `@pipeline`s, and a configurable "stack" (orchestrator, artifact store, experiment tracker, secrets backend) decides where and how runs execute. The same pipeline definition can run locally for development and on cloud/Kubernetes stacks in production, with artifacts and parameters tracked per run.

## When to use
- You want portable ML pipelines defined in Python that can move between local and cloud stacks without rewrites.
- You need reproducible pipeline runs with tracked artifacts, parameters, and stack components (orchestrator/tracker/store).

## When to avoid
- You need a full Kubernetes ML platform with notebooks/tuning UI; Kubeflow covers that broader surface.
- Your workflows are general data-job DAGs, not ML pipelines; Airflow/Prefect/Dagster are more direct fits.

## Installation and setup
Install ZenML and initialise a local stack for development:
```bash
pip install zenml
zenml init
```

## Configuration and usage
Define a minimal step/pipeline and run it:
```python
from zenml import pipeline, step

@step
def greet(name: str) -> str:
    return f"Hello {name}"

@pipeline
def hello(name: str = "world") -> str:
    return greet(name)

hello()
```

## Limitations and trade-offs
- Portability is earned through stack discipline: steps must stay containerisable and stack components version-pinned.
- Serious deployments need real stack engineering (remote orchestrator, object store, tracker) beyond the local defaults.

## Security and trust
- Keep stack/cloud credentials in ZenML secrets management or your vault — never hard-code them in steps.
- Pipeline code runs arbitrary Python in your environments; review steps like production services.

## Version notes
- Releases are versioned on GitHub/PyPI; pin zenml with stack integration packages (MLflow, orchestrators).
- Step caching/artifact semantics change across majors — re-run baseline pipelines on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The zenml-io/zenml repository is Apache-2.0 licensed and | https://github.com/zenml-io/zenml | 2026-12-11 |
| `ev-002` | ZenML documentation | https://docs.zenml.io | 2026-12-11 |

**Unknowns:** Stack components, orchestrator integrations, and step/pipeline APIs evolve across majors; pin zenml with your stack configuration and test portability. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
