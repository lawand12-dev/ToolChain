---
schema_version: "2.0.0"
id: "tech:gluonts"
record_revision: 1
kind: "library"
name: "GluonTS"
aliases: ["gluonts"]
summary: "Apache-2.0 probabilistic time-series forecasting library from AWS Labs with datasets, predictors, and a model zoo for many-series forecasting."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics"]
maintainer:
  name: "Amazon Web Services (AWS Labs)"
  type: "company"
  url: "https://aws.amazon.com"
external_ids:
  github_repo: "awslabs/gluon-ts"
  pypi_package: "gluonts"
  purl: "pkg:pypi/gluonts"
links:
  official_site: "https://ts.gluon.ai/"
  documentation: "https://gluon-ts.readthedocs.io/en/stable/"
  repository: "https://github.com/awslabs/gluon-ts"
  changelog: "https://github.com/awslabs/gluon-ts/releases"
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
  state: "maintenance"
  replaced_by: null
  note: "Maintenance-mode library: the original MXNet backend is legacy; verify supported estimator backends per release before new adoption."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.17.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-06-03"
fit:
  use_when:
    - {"statement": "You need probabilistic forecasts (quantiles/distributions) for many series with a reusable dataset and estimator API.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a maintained model-zoo interface over PyTorch forecasting estimators rather than hand-rolled training loops.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You only need a simple ds/y business forecast with decomposable components; Prophet covers that job directly.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your stack depends on the legacy MXNet backend; check current backend support before committing new code.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Rich probabilistic model zoo trades against estimator/back-end churn and a maintenance-mode upstream.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "GluonTS PyTorch estimators train GluonTS forecasting models on PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pandas-shaped series are converted into GluonTS datasets for training and prediction.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:prophet", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Probabilistic many-series forecasting library versus Prophet's additive ds/y business forecasting.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin gluonts with its estimator backend wheels, keep series data local, and treat dataset-loading inputs as untrusted parser input."
evidence:
  - {"id": "ev-001", "claim": "The awslabs/gluon-ts repository is Apache-2.0 licensed and presents GluonTS as a probabilistic time-series modelling library.", "source_url": "https://github.com/awslabs/gluon-ts", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GluonTS documentation covers datasets, estimators/predictors, and forecasting model usage.", "source_url": "https://gluon-ts.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms gluonts latest stable version 0.17.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/gluonts/json","source_tier":"tier2_registry_advisory","version_scope":"0.17.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:gluonts: versions.tracked_majors (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Estimator backends (PyTorch-first, MXNet legacy) and extras vary by release; verify supported backends and maintenance status at install."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "gluonts"
  install_command: "pip install gluonts[torch]"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with the estimator backend extras for your release (for example gluonts[torch]); pin gluonts and backend together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# GluonTS

## Overview
GluonTS is AWS Labs' Apache-2.0 library for probabilistic time-series forecasting: datasets of many series, estimator/predictor abstractions, and a model zoo (including PyTorch estimators) that output predictive distributions rather than point forecasts. It was built for large collections of series where a shared interface across models matters more than a single hand-tuned model.

## When to use
- You need probabilistic forecasts (quantiles/distributions) for many series with a reusable dataset and estimator API.
- You want a maintained model-zoo interface over PyTorch forecasting estimators rather than hand-rolled training loops.

## When to avoid
- You only need a simple ds/y business forecast with decomposable components; Prophet covers that job directly.
- Your stack depends on the legacy MXNet backend; check current backend support before committing new code.

## Installation and setup
Install GluonTS with the PyTorch backend extra for your estimator choice:
```bash
pip install gluonts[torch]
```

## Configuration and usage
Load training series into a GluonTS dataset (pin the dataset/estimator API for your release):
```python
from gluonts.dataset.common import ListDataset

train_ds = ListDataset([{"target": series, "start": start}], freq="D")
print(len(train_ds))
print("Attach a pinned estimator from the current GluonTS docs to train and predict")
```

## Limitations and trade-offs
- Upstream is in maintenance mode and the original MXNet backend is legacy; new feature velocity and backend support must be checked per release.
- Estimator extras and dataset APIs vary across releases, so pin gluonts with its backend as one tested bundle.

## Security and trust
- Series data stays local; dataset files and pickles are inputs to validate like any other data-loading path.
- Pin gluonts and backend versions together and review custom estimator code before running it on shared infrastructure.

## Version notes
- Releases are versioned on GitHub/PyPI; pin gluonts with the backend extra and re-run forecast baselines on upgrade.
- Deprecated MXNet-era estimators may not carry forward — confirm your estimator exists in the pinned release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The awslabs/gluon-ts repository is Apache-2.0 licensed and | https://github.com/awslabs/gluon-ts | 2026-12-11 |
| `ev-002` | GluonTS documentation | https://gluon-ts.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Estimator backends (PyTorch-first, MXNet legacy) and extras vary by release; verify supported backends and maintenance status at install. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
