---
schema_version: "2.0.0"
id: "tech:statsmodels"
record_revision: 1
kind: "library"
name: "statsmodels"
aliases: ["statsmodels"]
summary: "BSD-3-Clause Python library for statistical models and econometrics (OLS, GLM, ARIMA and more) with detailed estimation diagnostics."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics", "evaluation"]
maintainer:
  name: "statsmodels Developers"
  type: "community"
  url: "https://www.statsmodels.org"
external_ids:
  github_repo: "statsmodels/statsmodels"
  pypi_package: "statsmodels"
  purl: "pkg:pypi/statsmodels"
links:
  official_site: "https://www.statsmodels.org"
  documentation: "https://www.statsmodels.org/stable/"
  repository: "https://github.com/statsmodels/statsmodels"
  changelog: "https://github.com/statsmodels/statsmodels/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library free to use; compute is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "The inference/diagnostics layer of the Python stats stack (formula API, rich result objects) on top of NumPy/SciPy/pandas."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.15.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2012-06-19"
fit:
  use_when:
    - {"statement": "You need publishable statistical estimates with standard errors, tests, and diagnostics (OLS, GLM, time-series models).", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want interpretable econometric/statistical modelling in Python rather than black-box predictive ML.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need high-throughput predictive ML on tabular data; scikit-learn/XGBoost target that job.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need dataframe wrangling or generic numerics; use pandas/NumPy/SciPy directly.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Rigorous inference and diagnostics trade against a formula/result API whose conventions must be learned and pinned.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:numpy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "statsmodels estimators operate on NumPy arrays and pandas objects across the Python stats stack.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scipy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "statsmodels builds on SciPy distributions, optimisation, and special functions.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Formula API and result summaries consume and index pandas DataFrames.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:setuptools-scm
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read"]
  trust_notes: "Pin statsmodels with NumPy/SciPy/pandas wheels; data stays local, but treat CSV/pickle inputs as untrusted parser input."
evidence:
  - {"id": "ev-001", "claim": "The statsmodels/statsmodels repository is BSD-3-Clause licensed and presents statsmodels for statistical modelling in Python.", "source_url": "https://github.com/statsmodels/statsmodels", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "statsmodels documentation covers regression, GLM, time-series models, diagnostics, and the formula API.", "source_url": "https://www.statsmodels.org/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms statsmodels latest stable version 0.15.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/statsmodels/json","source_tier":"tier2_registry_advisory","version_scope":"0.15.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:statsmodels: versions.tracked_majors (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: numpy<3,>=1.23.5 (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: scipy!=1.9.2,>=1.8 (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: pandas!=2.1.0,>=1.4 (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: packaging>=21.3 (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: pytest<10,>=8.4.1; extra == "test" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: pytest-xdist; extra == "test" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: pytest-cov; extra == "test" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: coverage[toml]; extra == "test" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: sphinx; extra == "doc" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: pyyaml; extra == "doc" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: jinja2; extra == "doc" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: cython<4,>=3.0.10; extra == "dev" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:setuptools-scm for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: setuptools_scm~=9.0; extra == "dev" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: matplotlib>=3; extra == "dev" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: colorama; extra == "dev" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: joblib; extra == "dev" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: ruff; extra == "dev" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:statsmodels: PyPI requires_dist of statsmodels@0.15.0: polars>=1.0.0; extra == "polars" (source: https://pypi.org/pypi/statsmodels/json).'
    source_url: https://pypi.org/pypi/statsmodels/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Model classes and result APIs evolve across majors; pin statsmodels with NumPy/SciPy/pandas and snapshot expected summary outputs."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "statsmodels"
  install_command: "pip install statsmodels"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with NumPy, SciPy, and pandas from matching wheels; pin the four together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# statsmodels

## Overview
statsmodels is the statistical-inference library of the Python ecosystem: linear/time-series/GLM models (OLS, Logit, ARIMA, mixed effects), a formula interface over DataFrames, and exceptionally detailed result objects with tests, confidence intervals, and diagnostics. Where scikit-learn optimises prediction, statsmodels is built for estimating effects and reporting uncertainty defensibly.

## When to use
- You need publishable statistical estimates with standard errors, tests, and diagnostics (OLS, GLM, time-series models).
- You want interpretable econometric/statistical modelling in Python rather than black-box predictive ML.

## When to avoid
- You need high-throughput predictive ML on tabular data; scikit-learn/XGBoost target that job.
- You only need dataframe wrangling or generic numerics; use pandas/NumPy/SciPy directly.

## Installation and setup
Install the PyPI wheel with its scientific-stack companions:
```bash
pip install statsmodels
```

## Configuration and usage
Fit OLS through the formula API and inspect the full diagnostic summary:
```python
import statsmodels.formula.api as smf

model = smf.ols("price ~ mileage + age", data=df).fit()
print(model.summary())
print(model.params, model.pvalues)
```

## Limitations and trade-offs
- Optimised for correctness and reporting, not raw fitting speed on very large datasets.
- Result objects and formula conventions differ from scikit-learn estimators; mixing both stacks needs explicit conversion discipline.

## Security and trust
- Runs locally in-process; keep datasets inside your boundary and load untrusted files with the same care as pandas.
- Pin statsmodels with NumPy/SciPy/pandas versions to avoid ABI/API drift in compiled extensions.

## Version notes
- Releases are versioned on GitHub/PyPI; pin statsmodels jointly with NumPy, SciPy, and pandas.
- Deprecated model aliases and result attributes appear across majors — re-run your diagnostic snapshots on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The statsmodels/statsmodels repository is BSD-3-Clause licensed and | https://github.com/statsmodels/statsmodels | 2026-12-11 |
| `ev-002` | statsmodels documentation | https://www.statsmodels.org/stable/ | 2026-12-11 |

**Unknowns:** Model classes and result APIs evolve across majors; pin statsmodels with NumPy/SciPy/pandas and snapshot expected summary outputs. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
