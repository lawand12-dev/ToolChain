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
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:toolz
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:ujson
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:waitress
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:statsmodels
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:prophet
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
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
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: numpy<3,>=1.16; python_version < "3.12" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pandas<3,>=1.4 (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pydantic<3,>=1.7 (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:toolz for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: toolz~=0.10 (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: tqdm~=4.23 (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pyarrow; extra == "arrow" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:click for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: click; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: docutils~=0.19.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: flask~=3.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: ipython; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: lxml~=5.1.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: matplotlib~=3.6; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: orjson; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pytest-cov<5.0,>4.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pytest-timeout<3.0,>2.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pytest-xdist<4.0,>3.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: pytest>7.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: requests; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: s3fs~=0.6; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: setuptools<71; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: sphinx~=5.0; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:ujson for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: ujson; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:waitress for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: waitress~=3.0.1; extra == "dev" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:statsmodels for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: statsmodels~=0.11; extra == "m-competitions" (source: https://pypi.org/pypi/gluonts/json).'
    source_url: https://pypi.org/pypi/gluonts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:prophet for tech:gluonts: PyPI requires_dist of gluonts@0.17.0: prophet~=1.0; extra == "prophet" (source: https://pypi.org/pypi/gluonts/json).'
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
