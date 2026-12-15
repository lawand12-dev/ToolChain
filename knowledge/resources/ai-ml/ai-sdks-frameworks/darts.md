---
schema_version: "2.0.0"
id: "tech:darts"
record_revision: 2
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
  documentation: "https://github.com/unit8co/darts/blob/HEAD/README.md"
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
  last_verified_at: '2026-12-15'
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
  - {id: "ev-003", claim: "Official unit8co/darts release 0.48.1 confirms Darts (Unit8) latest stable version 0.48.1.", source_url: "https://github.com/unit8co/darts/releases/tag/0.48.1", source_tier: "tier1_official_primary", version_scope: "0.48.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official unit8co/darts releases page publishes the 0.x release history used for tracked majors of Darts (Unit8)."
    source_url: "https://github.com/unit8co/darts/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists joblib as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists matplotlib as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists narwhals as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists numpy as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists pandas as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists requests as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists scikit-learn as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists scipy as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists shap as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists statsmodels as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists tqdm as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists xarray as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists numba as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists llvmlite as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists torch as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists huggingface-hub as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists safetensors as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists catboost as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists lightgbm as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists prophet as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official pyproject.toml manifest in the unit8co/darts repository lists xgboost as a Darts (Unit8) dependency."
    source_url: "https://github.com/unit8co/darts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
