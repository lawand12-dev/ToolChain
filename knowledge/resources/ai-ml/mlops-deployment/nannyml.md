---
schema_version: "2.0.0"
id: "tech:nannyml"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"PyPI registry confirms nannyml latest stable version 0.13.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/nannyml/json","source_tier":"tier2_registry_advisory","version_scope":"0.13.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/nannyml/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:flaml for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: FLAML[automl]<3.0.0,>=2.3.3 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: Jinja2>=3.1 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: PyYAML<7.0,>=6.0 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:click for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: click<9.0,>=8.1 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: joblib<2.0,>=1.1 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:lightgbm for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: lightgbm<4.6,>=3.3 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: matplotlib<4.0,>=3.7 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: numpy>=1.23 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: pandas>=1.4 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:plotly for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: plotly<6.0,>=5.6 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:psycopg2-binary for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: psycopg2-binary<3.0,>=2.9; extra == "db" (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: pyarrow>=13.0 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: pydantic>=2.7 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pyfiglet for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: pyfiglet<0.9,>=0.8.post1 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: python-dateutil<3.0,>=2.8 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: python-dotenv<2.0,>=1.0 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: rich>=12.5 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: s3fs>=2022.8 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: scikit-learn>=1.3 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: scipy>=1.9.2 (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:sqlmodel for tech:nannyml: PyPI requires_dist of nannyml@0.13.1: sqlmodel<0.1,>=0.0; extra == "db" (source: https://pypi.org/pypi/nannyml/json).'
    source_url: https://pypi.org/pypi/nannyml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
