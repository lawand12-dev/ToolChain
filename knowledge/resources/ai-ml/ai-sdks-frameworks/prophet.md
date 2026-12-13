---
schema_version: "2.0.0"
id: "tech:prophet"
record_revision: 1
kind: "library"
name: "Prophet (Meta)"
aliases: ["Prophet", "prophet"]
summary: "MIT-licensed Meta library for forecasting time series with additive trend, seasonality, holidays, and changepoints from a pandas frame."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics", "cross-platform"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://www.meta.com"
external_ids:
  context7_id: "/facebook/prophet"
  github_repo: "facebook/prophet"
  pypi_package: "prophet"
  purl: "pkg:pypi/prophet"
links:
  official_site: "https://facebook.github.io/prophet/"
  documentation: "https://facebook.github.io/prophet/docs/quick_start.html"
  repository: "https://github.com/facebook/prophet"
  changelog: "https://github.com/facebook/prophet/releases"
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
  note: "Pragmatic business-forecasting default (ds/y DataFrame in, forecast with uncertainty intervals out); Stan-backed via CmdStan."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2021-03-26"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need a business time-series forecast with trend, weekly/yearly seasonality, holidays, and uncertainty bands from a simple ds/y frame.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want decomposable forecasts (trend/seasonality/holiday components) that non-modellers can read.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need many-series/global forecasting at scale or probabilistic deep-learning models; dedicated forecasting stacks fit better.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your series has strong exogenous regressors you must model carefully; validate Prophet regressor support for your release first.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Zero-modelling-effort additive forecasts trade against limited control for complex dynamics and a Stan toolchain dependency.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pandas", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Prophet fits and predicts on a pandas DataFrame with ds/y columns.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scipy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Prophet sits in the NumPy/SciPy/pandas scientific stack for downstream analysis.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin prophet with its CmdStan toolchain, keep series data local, and validate holiday/regressor inputs before fitting."
evidence:
  - {"id": "ev-001", "claim": "The facebook/prophet repository is MIT licensed and presents Prophet as a procedure for forecasting time-series data.", "source_url": "https://github.com/facebook/prophet", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Prophet documentation covers fitting on ds/y data, seasonality and holiday effects, and generating future forecasts.", "source_url": "https://facebook.github.io/prophet/docs/quick_start.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms prophet latest stable version 1.6.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/prophet/json","source_tier":"tier2_registry_advisory","version_scope":"1.6.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/prophet/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/prophet/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:prophet: PyPI requires_dist of prophet@1.6.0: numpy>=1.21.6 (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:prophet: PyPI requires_dist of prophet@1.6.0: matplotlib>=3.5.3 (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:prophet: PyPI requires_dist of prophet@1.6.0: tqdm>=4.63.2 (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:prophet: PyPI requires_dist of prophet@1.6.0: setuptools>=64; extra == "dev" (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:prophet: PyPI requires_dist of prophet@1.6.0: wheel; extra == "dev" (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:prophet: PyPI requires_dist of prophet@1.6.0: pytest; extra == "dev" (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:plotly for tech:prophet: PyPI requires_dist of prophet@1.6.0: plotly; extra == "dev" (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:prophet: PyPI requires_dist of prophet@1.6.0: dask[dataframe]; extra == "parallel" (source: https://pypi.org/pypi/prophet/json).'
    source_url: https://pypi.org/pypi/prophet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "CmdStan installation and regressor/holiday behaviour vary by release and platform; verify the toolchain works in your image before adopting."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "prophet"
  install_command: "pip install prophet"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with pandas and a working CmdStan backend (cmdstanpy) for the Stan model; pin the toolchain"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Prophet (Meta)

## Overview
Prophet is Meta's MIT-licensed time-series forecasting library: an additive model decomposing a series into trend (with changepoints), seasonality (daily/weekly/yearly), holiday effects, and optional regressors, fit by Bayesian inference (Stan). Input is a pandas DataFrame with `ds`/`y` columns; output is a forecast with uncertainty intervals and interpretable components.

## When to use
- You need a business time-series forecast with trend, weekly/yearly seasonality, holidays, and uncertainty bands from a simple ds/y frame.
- You want decomposable forecasts (trend/seasonality/holiday components) that non-modellers can read.

## When to avoid
- You need many-series/global forecasting at scale or probabilistic deep-learning models; dedicated forecasting stacks fit better.
- Your series has strong exogenous regressors you must model carefully; validate Prophet regressor support for your release first.

## Installation and setup
Install Prophet (and verify its CmdStan backend installs in your environment):
```bash
pip install prophet
```

## Configuration and usage
Fit a daily series and forecast a year ahead:
```python
from prophet import Prophet

model = Prophet(yearly_seasonality=True, weekly_seasonality=True)
model.fit(df)  # df needs columns: ds (datetime), y (numeric)
future = model.make_future_dataframe(periods=365)
forecast = model.predict(future)
print(forecast[["ds", "yhat", "yhat_lower", "yhat_upper"]].tail())
```

## Limitations and trade-offs
- Additive, mostly univariate assumptions fit business seasonality well but miss sharp regime changes and complex cross-series structure.
- The Stan/CmdStan toolchain adds install weight and platform-specific failure modes versus pure-Python forecasters.

## Security and trust
- Series data stays local; holiday calendars and regressor files are inputs to validate like any other dataset.
- Pin prophet and CmdStan versions together and test fits in CI images before rollout.

## Version notes
- Releases are versioned on GitHub/PyPI; pin prophet with pandas and the CmdStan build as one tested set.
- Fitting parameters (changepoint prior, seasonality modes) interact strongly — re-tune by backtest, not by defaults, on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The facebook/prophet repository is MIT licensed and | https://github.com/facebook/prophet | 2026-12-11 |
| `ev-002` | Prophet documentation | https://facebook.github.io/prophet/docs/quick_start.html | 2026-12-11 |

**Unknowns:** CmdStan installation and regressor/holiday behaviour vary by release and platform; verify the toolchain works in your image before adopting. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
