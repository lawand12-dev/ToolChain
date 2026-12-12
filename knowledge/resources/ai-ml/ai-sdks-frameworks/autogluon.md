---
schema_version: "2.0.0"
id: "tech:autogluon"
record_revision: 1
kind: "library"
name: "AutoGluon"
aliases: ["AutoGluon (AWS)"]
summary: "Apache-2.0 AWS AutoML toolkit for tabular, text, image, and time-series prediction with automated model selection and ensembling."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "analytics", "evaluation"]
maintainer:
  name: "AWS"
  type: "company"
  url: "https://aws.amazon.com"
external_ids:
  github_repo: "awslabs/autogluon"
  pypi_package: "autogluon"
  purl: "pkg:pypi/autogluon"
links:
  official_site: "https://auto.gluon.ai"
  documentation: "https://auto.gluon.ai/stable/"
  repository: "https://github.com/awslabs/autogluon"
  changelog: "https://github.com/awslabs/autogluon/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to self-host; AWS/cloud compute you run it on is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Broad AutoML suite (tabular/text/image/time-series predictors) from AWS; install only the sub-package your task needs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.3"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2023-11-30"}]
fit:
  use_when:
    - {"statement": "You need a strong tabular/text/image/time-series baseline fast, with automated model selection and ensembling.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want leaderboard-style AutoML predictors (fit/predict/leaderboard) without hand-tuning each model family.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need full control over modelling choices or a tiny dependency footprint; hand-rolled scikit-learn/XGBoost fits better.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need one specialised model family tuned; FLAML/a targeted library is lighter.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Plug-and-play AutoML quality trades against heavyweight installs, long fits, and less transparent model selection.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "AutoGluon tabular predictors automate the model selection you would hand-roll with scikit-learn.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:xgboost", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "XGBoost is among the model families AutoGluon tabular ensembles can train and blend.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lightgbm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LightGBM is among the model families AutoGluon tabular ensembles can train and blend.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Train data stays local unless you choose cloud backends; pin autogluon sub-package versions and review fitted artefacts before sharing."
evidence:
  - {"id": "ev-001", "claim": "The awslabs/autogluon repository is Apache-2.0 licensed and presents AutoGluon for automated machine learning across modalities.", "source_url": "https://github.com/awslabs/autogluon", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "AutoGluon documentation covers tabular/text/image/time-series predictors, fitting, prediction, and leaderboards.", "source_url": "https://auto.gluon.ai/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms autogluon latest stable version 1.6.3 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/autogluon/json","source_tier":"tier2_registry_advisory","version_scope":"1.6.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/autogluon/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Sub-package installs (tabular/text/timeseries/multimodal) and available model families vary by release; pin the exact autogluon sub-package set."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "autogluon"
  install_command: "pip install autogluon"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with the sub-package backends for your modality (e.g. autogluon.tabular); pin sub-packages together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# AutoGluon

## Overview
AutoGluon is AWS's Apache-2.0 AutoML toolkit: modality-specific predictors (tabular, text, image, time-series, multimodal) that automate preprocessing, model selection, hyperparameter tuning, and ensembling behind a simple fit/predict API. It is typically the fastest route to a strong baseline, at the cost of a large install and compute-heavy fits.

## When to use
- You need a strong tabular/text/image/time-series baseline fast, with automated model selection and ensembling.
- You want leaderboard-style AutoML predictors (fit/predict/leaderboard) without hand-tuning each model family.

## When to avoid
- You need full control over modelling choices or a tiny dependency footprint; hand-rolled scikit-learn/XGBoost fits better.
- You only need one specialised model family tuned; FLAML/a targeted library is lighter.

## Installation and setup
Install AutoGluon (prefer the sub-package for your modality in production images):
```bash
pip install autogluon
```

## Configuration and usage
Fit a tabular predictor and inspect its leaderboard:
```python
from autogluon.tabular import TabularPredictor

predictor = TabularPredictor(label="target", path="model/")
predictor.fit(train_data=train_df)
print(predictor.leaderboard())
preds = predictor.predict(test_df)
```

## Limitations and trade-offs
- Fits can be long and resource-hungry; multi-model ensembling trades wall-clock and memory for accuracy.
- The meta-package pulls many heavy dependencies — production images should install only the needed sub-package.

## Security and trust
- Data stays local with the library; fitted model folders can be large archives — review contents before sharing them.
- Pin autogluon and backend library versions (XGBoost/LightGBM/torch) as one tested set.

## Version notes
- Releases are versioned on GitHub/PyPI; sub-packages release together but may need separate pins in lockfiles.
- Predictor defaults and model zoos change per release — snapshot leaderboards and re-baseline on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The awslabs/autogluon repository is Apache-2.0 licensed and | https://github.com/awslabs/autogluon | 2026-12-11 |
| `ev-002` | AutoGluon documentation | https://auto.gluon.ai/stable/ | 2026-12-11 |

**Unknowns:** Sub-package installs (tabular/text/timeseries/multimodal) and available model families vary by release; pin the exact autogluon sub-package set. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
