---
schema_version: "2.0.0"
id: "tech:nannyml"
record_revision: 2
kind: "library"
name: "NannyML"
aliases: []
summary: "Apache-2.0 Python library for post-deployment ML monitoring: performance estimation, drift detection, and data-quality checks."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "evaluation", "observability"]
maintainer:
  name: "NannyML"
  type: "company"
  url: "https://www.nannyml.com"
external_ids:
  context7_id: "/NannyML/nannyml"
  github_repo: "NannyML/nannyml"
  pypi_package: "nannyml"
  purl: "pkg:pypi/nannyml"
links:
  official_site: "https://www.nannyml.com"
  documentation: "https://docs.nannyml.com"
  repository: "https://github.com/NannyML/nannyml"
  changelog: "https://github.com/NannyML/nannyml/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to run locally; NannyML Cloud/hosted monitoring is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Post-deployment monitoring library (CBPE performance estimation, drift, univariate/multivariate checks) for tabular models."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.13.1"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-04-11"}]
fit:
  use_when:
    - {"statement": "You need post-deployment monitoring with label-free performance estimation (CBPE) and drift alerts data.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want reusable monitoring calculations (chunks, drift, data quality) inside your own Python jobs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only evaluate LLM outputs; use an LLM-evaluation/observability platform instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a fully hosted monitoring product with operations/alerting handled by the vendor.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Focused post-deployment estimators trade against building scheduling, storage, and alerting around the library.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:evidently", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "ML monitoring/drift-library alternative with a different estimation and chunking model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NannyML monitoring complements MLflow-tracked models in production pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:flaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:lightgbm
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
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
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pyfiglet
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:sqlmodel
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Monitoring inputs are production data: keep reference/current datasets inside your boundary and pin nannyml versions."
evidence:
  - {"id": "ev-001", "claim": "The NannyML/nannyml repository is Apache-2.0 licensed and presents NannyML for post-deployment ML monitoring.", "source_url": "https://github.com/NannyML/nannyml", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "NannyML documentation covers drift detection, performance estimation, and data-quality monitoring workflows.", "source_url": "https://docs.nannyml.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official NannyML/nannyml release v0.13.1 confirms version 0.13.1.", source_url: "https://github.com/NannyML/nannyml/releases/tag/v0.13.1", source_tier: "tier1_official_primary", version_scope: "0.13.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official NannyML/nannyml releases page publishes the 0.x release history used for tracked majors.", source_url: "https://github.com/NannyML/nannyml/releases", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official nannyml package manifest lists FLAML = {extras = [ as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nannyml package manifest lists Jinja2 = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official nannyml package manifest lists PyYAML = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official nannyml package manifest lists click = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official nannyml package manifest lists joblib = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official nannyml package manifest lists lightgbm = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official nannyml package manifest lists matplotlib = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official nannyml package manifest lists numpy = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official nannyml package manifest lists pandas = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official nannyml package manifest lists plotly = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official nannyml package manifest lists psycopg2-binary = {version = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official nannyml package manifest lists pyarrow = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official nannyml package manifest lists pydantic = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official nannyml package manifest lists pyfiglet = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official nannyml package manifest lists python-dateutil = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official nannyml package manifest lists python-dotenv = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official nannyml package manifest lists rich = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official nannyml package manifest lists s3fs = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official nannyml package manifest lists scikit-learn = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official nannyml package manifest lists scipy = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official nannyml package manifest lists sqlmodel = {version = as a dependency."
    source_url: "https://raw.githubusercontent.com/NannyML/nannyml/v0.13.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.1"
    observed_at: "2026-12-15"
unknowns:
  - "Calculator/chunk APIs and estimator assumptions evolve across releases; pin nannyml and validate estimates against labelled samples."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "nannyml"
  install_command: "pip install nannyml"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with pandas/scikit-learn-class dependencies from the wheel; pin with your ML stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# NannyML

## Overview
NannyML is an open-source Python library for post-deployment ML monitoring: it estimates live model performance without labels (CBPE), detects covariate/concept drift and data-quality issues over time-windowed chunks, and surfaces univariate/multivariate analyses. Teams run it in scheduled Python jobs over logged predictions and reference data.

## When to use
- You need post-deployment monitoring with label-free performance estimation (CBPE) and drift alerts data.
- You want reusable monitoring calculations (chunks, drift, data quality) inside your own Python jobs.

## When to avoid
- You only evaluate LLM outputs; use an LLM-evaluation/observability platform instead.
- You need a fully hosted monitoring product with operations/alerting handled by the vendor.

## Installation and setup
Install the PyPI wheel:
```bash
pip install nannyml
```

## Configuration and usage
Run a drift calculation over chunked reference/current data (pin your column mapping):
```python
import nannyml as nml

calculator = nml.drift.CovariateCalculator(column_names=["feature_a"], chunk_key="chunk")
result = calculator.calculate(reference_data, current_data, chunker)
print(result.data.shape)
```

## Limitations and trade-offs
- Label-free performance estimates are approximations; validate CBPE against periodic labelled samples.
- The library computes signals; scheduling, storage, and paging on alerts are your infrastructure.

## Security and trust
- Monitoring consumes production feature/prediction data: keep datasets in-boundary and encrypt stored outputs.
- Pin nannyml with pandas/scikit-learn versions and protect job credentials for data access.

## Version notes
- Releases are versioned on GitHub/PyPI; pin nannyml and re-baseline drift thresholds/estimates on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NannyML repository | https://github.com/NannyML/nannyml | 2026-12-11 |
| `ev-002` | NannyML documentation | https://docs.nannyml.com | 2026-12-11 |

**Unknowns:** Calculator/chunk APIs and estimator assumptions evolve across releases; pin nannyml and validate estimates against labelled samples. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
