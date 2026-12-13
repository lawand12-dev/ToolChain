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
      status: unknown
      released_at: "2020-12-04"
    - major: '1'
      status: unknown
      released_at: "2022-03-31"
    - major: '2'
      status: current
      released_at: "2023-08-15"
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
