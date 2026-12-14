---
schema_version: "2.0.0"
id: "tech:flaml"
record_revision: 1
kind: "library"
name: "FLAML"
aliases: ["FLAML (Microsoft)"]
summary: "MIT-licensed Microsoft AutoML library for cost-effective model and hyperparameter search across tabular and other ML tasks."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics", "evaluation"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://www.microsoft.com"
external_ids:
  github_repo: "microsoft/FLAML"
  pypi_package: "flaml"
  purl: "pkg:pypi/flaml"
links:
  official_site: "https://microsoft.github.io/FLAML/"
  documentation: "https://microsoft.github.io/FLAML/docs/Introduction"
  repository: "https://github.com/microsoft/FLAML"
  changelog: "https://github.com/microsoft/FLAML/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library free to self-host; compute for your search budget is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Lightweight cost-aware AutoML (AutoMLTask/AutoML search over sklearn/XGBoost/LightGBM etc.) from Microsoft Research."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.8.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-12-04'
    - major: '1'
      status: unknown
      released_at: '2022-03-31'
    - major: '2'
      status: current
      released_at: '2023-08-15'
fit:
  use_when:
    - {"statement": "You need cost-effective AutoML/hyperparameter search with a time budget over sklearn/XGBoost/LightGBM-style models.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a lightweight AutoML library you can embed and constrain (estimators, metric, time_budget) rather than a huge suite.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need broad multimodal AutoGluon-style predictors out of the box; FLAML centres on tabular/search tasks.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your model choice is already fixed and you only tune one custom loop; use the tuner directly.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Light footprint and cost-aware search trade against a narrower task/model zoo than full AutoML suites.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "FLAML searches and fits scikit-learn estimators as part of its model zoo.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:xgboost", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "FLAML AutoML can select and tune XGBoost models within a time budget.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lightgbm
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:xgboost
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:catboost
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:statsmodels
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:dill
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:ray
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:prophet
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Data stays local; pin flaml with sklearn/XGBoost/LightGBM versions and cap search time/budget before running on shared machines."
evidence:
  - {"id": "ev-001", "claim": "The microsoft/FLAML repository is MIT licensed and presents FLAML as a lightweight AutoML library for cost-effective model tuning.", "source_url": "https://github.com/microsoft/FLAML", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "FLAML documentation covers AutoMLTask/AutoML usage, estimator lists, metrics, and time-budgeted search.", "source_url": "https://microsoft.github.io/FLAML/docs/Introduction", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms flaml latest stable version 2.8.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/flaml/json","source_tier":"tier2_registry_advisory","version_scope":"2.8.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flaml: versions.tracked_majors (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:flaml: PyPI requires_dist of flaml@2.8.0: NumPy>=1.17 (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lightgbm for tech:flaml: PyPI requires_dist of flaml@2.8.0: lightgbm>=2.3.1; extra == "automl" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:xgboost for tech:flaml: PyPI requires_dist of flaml@2.8.0: xgboost<3.0.0,>=0.90; extra == "automl" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:flaml: PyPI requires_dist of flaml@2.8.0: scipy>=1.4.1; extra == "automl" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:flaml: PyPI requires_dist of flaml@2.8.0: pandas>=1.1.4; extra == "automl" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:flaml: PyPI requires_dist of flaml@2.8.0: scikit-learn>=1.0.0; extra == "automl" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:flaml: PyPI requires_dist of flaml@2.8.0: joblib<=1.3.2; extra == "spark" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:flaml: PyPI requires_dist of flaml: pyarrow<26 (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:flaml: PyPI requires_dist of flaml@2.8.0: pytest>=6.1.1; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:flaml: PyPI requires_dist of flaml@2.8.0: pytest-asyncio; (sys_platform == "win32" and platform_machine == "ARM64") and extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:flaml: PyPI requires_dist of flaml@2.8.0: coverage>=5.3; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:flaml: PyPI requires_dist of flaml@2.8.0: torch; (sys_platform != "win32" or platform_machine != "ARM64") and extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:catboost for tech:flaml: PyPI requires_dist of flaml@2.8.0: catboost>=0.26; (sys_platform != "win32" or platform_machine != "ARM64") and extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:statsmodels for tech:flaml: PyPI requires_dist of flaml@2.8.0: statsmodels>=0.12.2; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:flaml: PyPI requires_dist of flaml@2.8.0: psutil; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:flaml: PyPI requires_dist of flaml@2.8.0: transformers[torch]; (sys_platform != "win32" or platform_machine != "ARM64") and extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:flaml: PyPI requires_dist of flaml@2.8.0: datasets; (sys_platform != "win32" or platform_machine != "ARM64") and extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:nltk for tech:flaml: PyPI requires_dist of flaml@2.8.0: nltk!=3.8.2; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:flaml: PyPI requires_dist of flaml@2.8.0: cryptography==46.0.3; (sys_platform == "win32" and platform_machine == "ARM64") and extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:flaml: PyPI requires_dist of flaml@2.8.0: requests; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:flaml: PyPI requires_dist of flaml@2.8.0: packaging; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:dill for tech:flaml: PyPI requires_dist of flaml@2.8.0: dill; extra == "test" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:ray for tech:flaml: PyPI requires_dist of flaml@2.8.0: ray[tune]<2.5.0,>=1.13; extra == "ray" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:prophet for tech:flaml: PyPI requires_dist of flaml@2.8.0: prophet>=1.1.5; extra == "ts-forecast" (source: https://pypi.org/pypi/flaml/json).'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/flaml/json). pypi releases: major 0 last published 2022-03-03; major 2 first published 2023-06-09; zero publishes since'
    source_url: https://pypi.org/pypi/flaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Supported estimators, tasks, and optional extras vary by release; pin flaml with backend libraries and confirm the estimator zoo for your task."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "flaml"
  install_command: "pip install flaml"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with scikit-learn (and XGBoost/LightGBM if those estimators are enabled); pin backends together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# FLAML

## Overview
FLAML is Microsoft's MIT-licensed, lightweight AutoML library built around cost-aware search: `AutoML`/`AutoMLTask` finds good model and hyperparameter configurations under a time budget, blending random/local search with learned model selection. It supports tabular classification/regression and several other task families over scikit-learn, XGBoost, LightGBM, and related backends.

## When to use
- You need cost-effective AutoML/hyperparameter search with a time budget over sklearn/XGBoost/LightGBM-style models.
- You want a lightweight AutoML library you can embed and constrain (estimators, metric, time_budget) rather than a huge suite.

## When to avoid
- You need broad multimodal AutoGluon-style predictors out of the box; FLAML centres on tabular/search tasks.
- Your model choice is already fixed and you only tune one custom loop; use the tuner directly.

## Installation and setup
Install the PyPI wheel (add backend extras such as XGBoost/LightGBM as needed):
```bash
pip install flaml
```

## Configuration and usage
Run a time-budgeted AutoML fit and inspect the winner:
```python
from flaml import AutoML

automl = AutoML()
automl.fit(dataframe=train_df, label="target", time_budget=60)
print(automl.best_estimator, automl.model)
```

## Limitations and trade-offs
- Search quality depends on the estimators/extras you enable; the default zoo is intentionally small.
- Time-budgeted search is stochastic — fix seeds and budget when comparing experiments.

## Security and trust
- Everything runs locally in-process; datasets and fitted models stay under your control.
- Pin flaml with its backend libraries and treat loaded training files as untrusted inputs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin flaml jointly with scikit-learn/XGBoost/LightGBM.
- Estimator zoo and default search settings evolve — re-baseline leaderboard expectations on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The microsoft/FLAML repository is MIT licensed and | https://github.com/microsoft/FLAML | 2026-12-11 |
| `ev-002` | FLAML documentation | https://microsoft.github.io/FLAML/docs/Introduction | 2026-12-11 |

**Unknowns:** Supported estimators, tasks, and optional extras vary by release; pin flaml with backend libraries and confirm the estimator zoo for your task. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
