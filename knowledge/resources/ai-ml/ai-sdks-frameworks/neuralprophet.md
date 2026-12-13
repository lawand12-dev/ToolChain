---
schema_version: "2.0.0"
id: "tech:neuralprophet"
record_revision: 1
kind: "library"
name: "NeuralProphet"
aliases: ["neuralprophet"]
summary: "MIT-licensed PyTorch time-series forecasting library (Stanford) combining Prophet-style decomposable components with neural autoregression and regressors."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics"]
maintainer:
  name: "NeuralProphet Contributors"
  type: "community"
  url: "https://github.com/ourownstory/neural_prophet"
external_ids:
  github_repo: "ourownstory/neural_prophet"
  pypi_package: "neuralprophet"
  purl: "pkg:pypi/neuralprophet"
links:
  official_site: "https://neuralprophet.com"
  documentation: null
  repository: "https://github.com/ourownstory/neural_prophet"
  changelog: "https://github.com/ourownstory/neural_prophet/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library free to self-host; compute is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Explainable forecasting at scale: Prophet-inspired trend/seasonality/events plus AR-Net autoregression on PyTorch."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-12-04"
fit:
  use_when:
    - {"statement": "You need interpretable, decomposable forecasts with neural autoregression and lagged/future regressors on pandas frames.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want Prophet-style components (trend, seasonality, events) with global or glocal modelling across many series.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need the simplest possible ds/y business forecast with minimal tuning; Prophet fits that job directly.", "evidence_ids": ["ev-002"]}
    - {"statement": "You need out-of-the-box maximum accuracy without human-in-the-loop component tuning and backtests.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Interpretable neural components trade against a beta-phase API and accuracy that depends on iterative tuning.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "NeuralProphet is built on PyTorch for its neural autoregression components.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NeuralProphet fits and predicts on pandas DataFrames with ds/y columns.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:prophet", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "PyTorch explainable forecasting inspired by Prophet versus Meta Prophet's Stan-backed additive model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin neuralprophet with PyTorch wheels, keep series data local, and treat regressor/event inputs as validated datasets."
evidence:
  - {"id": "ev-001", "claim": "The ourownstory/neural_prophet repository is MIT licensed and presents NeuralProphet as an interpretable PyTorch forecasting package.", "source_url": "https://github.com/ourownstory/neural_prophet", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The NeuralProphet site presents explainable forecasting at scale, pip installation, and a fit/predict pandas example.", "source_url": "https://neuralprophet.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms neuralprophet latest stable version 0.9.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/neuralprophet/json","source_tier":"tier2_registry_advisory","version_scope":"0.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:neuralprophet: versions.tracked_majors (source: https://pypi.org/pypi/neuralprophet/json).'
    source_url: https://pypi.org/pypi/neuralprophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:neuralprophet: PyPI requires_dist of neuralprophet@0.9.0: numpy<2.0.0,>=1.25.0 (source: https://pypi.org/pypi/neuralprophet/json).'
    source_url: https://pypi.org/pypi/neuralprophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:neuralprophet: PyPI requires_dist of neuralprophet@0.9.0: pandas>=2.0.0 (source: https://pypi.org/pypi/neuralprophet/json).'
    source_url: https://pypi.org/pypi/neuralprophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:neuralprophet: PyPI requires_dist of neuralprophet@0.9.0: matplotlib>=3.5.3 (source: https://pypi.org/pypi/neuralprophet/json).'
    source_url: https://pypi.org/pypi/neuralprophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:plotly for tech:neuralprophet: PyPI requires_dist of neuralprophet@0.9.0: plotly>=5.13.1 (source: https://pypi.org/pypi/neuralprophet/json).'
    source_url: https://pypi.org/pypi/neuralprophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The project notes a beta phase and evolving docs; verify component, regressor, and global-modelling APIs in the pinned release."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "neuralprophet"
  install_command: "pip install neuralprophet"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch and pandas from matching wheels; pin neuralprophet and torch together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# NeuralProphet

## Overview
NeuralProphet (Stanford, MIT) bridges traditional time-series models and deep learning: Prophet-style piecewise trend, Fourier seasonality, and holiday/event components are combined with AR-Net neural autoregression and lagged/future regressors, all on PyTorch. Components can be local, global, or glocal across many series, and forecasts decompose into interpretable parts you can plot and tune iteratively.

## When to use
- You need interpretable, decomposable forecasts with neural autoregression and lagged/future regressors on pandas frames.
- You want Prophet-style components (trend, seasonality, events) with global or glocal modelling across many series.

## When to avoid
- You need the simplest possible ds/y business forecast with minimal tuning; Prophet fits that job directly.
- You need out-of-the-box maximum accuracy without human-in-the-loop component tuning and backtests.

## Installation and setup
Install the PyPI wheel (the `[live]` extra adds live training-loss plots in notebooks):
```bash
pip install neuralprophet
```

## Configuration and usage
Fit the default model on a ds/y frame and predict, plotting components for interpretation:
```python
from neuralprophet import NeuralProphet

model = NeuralProphet()
metrics = model.fit(df, freq="D")  # df needs columns: ds (datetime), y (numeric)
forecast = model.predict(df)
print(forecast.head())
```

## Limitations and trade-offs
- The project describes itself as still in beta with docs that may lag docstrings; pin APIs per release and rely on docstrings.
- Interpretability-first defaults may not be the most accurate out of the box; accuracy comes from component tuning and backtests.

## Security and trust
- Series data stays local; holiday/event calendars and regressor frames are inputs to validate like any other dataset.
- Pin neuralprophet with PyTorch versions and test fits in your training images before rollout.

## Version notes
- Releases are versioned on GitHub/PyPI; pin neuralprophet with torch and pandas as one tested set.
- Component and regressor APIs evolve across releases — re-run backtests and component plots on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ourownstory/neural_prophet repository is MIT licensed and | https://github.com/ourownstory/neural_prophet | 2026-12-11 |
| `ev-002` | The NeuralProphet site presents explainable forecasting at scale, pip | https://neuralprophet.com | 2026-12-11 |

**Unknowns:** The project notes a beta phase and evolving docs; verify component, regressor, and global-modelling APIs in the pinned release. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
