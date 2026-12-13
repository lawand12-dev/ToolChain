---
schema_version: "2.0.0"
id: "tech:darts"
record_revision: 1
kind: "library"
name: "Darts (Unit8)"
aliases: ["Darts"]
summary: "Apache-2.0 Python time-series forecasting library from Unit8 with a unified API for classical, machine-learning, and deep-learning forecasters."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics"]
maintainer:
  name: "Unit8"
  type: "company"
  url: "https://unit8.com"
external_ids:
  github_repo: "unit8co/darts"
  pypi_package: "darts"
  purl: "pkg:pypi/darts"
links:
  official_site: "https://unit8co.github.io/darts/"
  documentation: null
  repository: "https://github.com/unit8co/darts"
  changelog: "https://github.com/unit8co/darts/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to self-host; compute is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Unified TimeSeries API across statistical, ML, and deep-learning forecasters (deep models need optional extras)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.48.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-06-15"
fit:
  use_when:
    - {"statement": "You want one TimeSeries API to compare classical, ML, and deep-learning forecasters on the same series.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need backtesting, reconciliation, or probabilistic forecasting utilities alongside model fitting in Python.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You need publishable statistical inference with standard errors and diagnostics; statsmodels targets that job.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need a decomposable ds/y business forecast; Prophet is the more direct fit.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "One API across many forecaster families trades against optional-extra dependencies and per-model tuning surface.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Darts TimeSeries objects are built from and convert back to pandas DataFrames.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Darts deep-learning forecasters run on PyTorch when the torch extra is installed.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:prophet", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Broad forecasting library with many model families versus Prophet's single additive ds/y model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:narwhals
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:shap
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:statsmodels
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:llvmlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:catboost
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:lightgbm
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:prophet
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:xgboost
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin darts with the optional extras for the model families you use; keep series data local and validate file inputs."
evidence:
  - {"id": "ev-001", "claim": "The unit8co/darts repository is Apache-2.0 licensed and presents Darts for time-series forecasting in Python.", "source_url": "https://github.com/unit8co/darts", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Darts documentation covers the TimeSeries API, forecasting models, backtesting, and utilities.", "source_url": "https://unit8co.github.io/darts/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms darts latest stable version 0.48.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/darts/json","source_tier":"tier2_registry_advisory","version_scope":"0.48.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:darts: versions.tracked_majors (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:darts: PyPI requires_dist of darts@0.48.1: joblib>=0.16.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:darts: PyPI requires_dist of darts@0.48.1: matplotlib>=3.3.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:narwhals for tech:darts: PyPI requires_dist of darts@0.48.1: narwhals>=1.25.1 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:darts: PyPI requires_dist of darts@0.48.1: numpy>=1.26.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:darts: PyPI requires_dist of darts@0.48.1: pandas>=2.2.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:darts: PyPI requires_dist of darts@0.48.1: requests>=2.22.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:darts: PyPI requires_dist of darts@0.48.1: scikit-learn>=1.6.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:darts: PyPI requires_dist of darts@0.48.1: scipy>=1.3.2 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:shap for tech:darts: PyPI requires_dist of darts@0.48.1: shap>=0.40.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:statsmodels for tech:darts: PyPI requires_dist of darts@0.48.1: statsmodels>=0.14.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:darts: PyPI requires_dist of darts@0.48.1: tqdm>=4.60.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:xarray for tech:darts: PyPI requires_dist of darts@0.48.1: xarray>=0.17.0 (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:darts: PyPI requires_dist of darts@0.48.1: numba<0.63; sys_platform == "darwin" and platform_machine == "x86_64" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:llvmlite for tech:darts: PyPI requires_dist of darts@0.48.1: llvmlite<0.46; sys_platform == "darwin" and platform_machine == "x86_64" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:darts: PyPI requires_dist of darts@0.48.1: torch>=2.6.0; extra == "torch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:darts: PyPI requires_dist of darts@0.48.1: huggingface-hub>=0.35.3; extra == "torch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:darts: PyPI requires_dist of darts@0.48.1: safetensors>=0.6.2; extra == "torch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:catboost for tech:darts: PyPI requires_dist of darts@0.48.1: catboost>=1.0.6; extra == "notorch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:lightgbm for tech:darts: PyPI requires_dist of darts@0.48.1: lightgbm>=3.2.0; extra == "notorch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:prophet for tech:darts: PyPI requires_dist of darts@0.48.1: prophet>=1.1.1; extra == "notorch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:xgboost for tech:darts: PyPI requires_dist of darts@0.48.1: xgboost>=2.1.4; extra == "notorch" (source: https://pypi.org/pypi/darts/json).'
    source_url: https://pypi.org/pypi/darts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Optional model extras (for example torch) and model APIs vary by release; pin darts with the extras for your chosen forecasters."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "darts"
  install_command: "pip install darts"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python; deep-learning forecasters need optional extras such as darts[torch] from the pinned release"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Darts (Unit8)

## Overview
Darts is Unit8's Apache-2.0 forecasting library built around a single `TimeSeries` type: statistical models, gradient-boosted ML models, and PyTorch deep-learning forecasters share fit/predict/backtest interfaces. That uniformity makes it practical to benchmark many model families on the same series and swap the winner without rewriting data plumbing.

## When to use
- You want one TimeSeries API to compare classical, ML, and deep-learning forecasters on the same series.
- You need backtesting, reconciliation, or probabilistic forecasting utilities alongside model fitting in Python.

## When to avoid
- You need publishable statistical inference with standard errors and diagnostics; statsmodels targets that job.
- You only need a decomposable ds/y business forecast; Prophet is the more direct fit.

## Installation and setup
Install the base package, adding extras for the model families you plan to use:
```bash
pip install darts
```

## Configuration and usage
Fit a seasonal baseline through the unified API and forecast ahead:
```python
from darts import TimeSeries
from darts.models import NaiveSeasonal

series = TimeSeries.from_dataframe(df, value_col="y")
model = NaiveSeasonal(season_length=12)
forecast = model.fit_predict(series, n=30)
print(forecast.slice(series.end_time(), series.end_time()))
```

## Limitations and trade-offs
- Deep-learning and some ML forecasters live behind optional extras; the base install does not include every model in the docs.
- A uniform API hides very different tuning needs per family — backtests per model are still your responsibility.

## Security and trust
- Runs locally in-process; keep series data inside your boundary and load untrusted files with the same care as pandas.
- Pin darts with its optional extras and model dependencies as one tested bundle.

## Version notes
- Releases are versioned on GitHub/PyPI; pin darts with the extras you use (for example torch) and re-run backtests on upgrade.
- Model constructor parameters and defaults shift across majors — snapshot baseline forecasts before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The unit8co/darts repository is Apache-2.0 licensed and | https://github.com/unit8co/darts | 2026-12-11 |
| `ev-002` | Darts documentation | https://unit8co.github.io/darts/ | 2026-12-11 |

**Unknowns:** Optional model extras (for example torch) and model APIs vary by release; pin darts with the extras for your chosen forecasters. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
