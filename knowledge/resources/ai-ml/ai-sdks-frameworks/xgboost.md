---
schema_version: "2.0.0"
id: "tech:xgboost"
record_revision: 1
kind: "library"
name: "XGBoost"
aliases: ["XGBoost (Extreme Gradient Boosting)"]
summary: "Apache-2.0 gradient-boosted decision-tree library for fast tabular ML training and prediction on CPU/GPU, with scikit-learn API."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "self-hosted", "analytics", "gpu-inference"]
maintainer:
  name: "XGBoost Contributors"
  type: "community"
  url: "https://github.com/dmlc/xgboost"
external_ids:
  context7_id: "/dmlc/xgboost"
  github_repo: "dmlc/xgboost"
  pypi_package: "xgboost"
  purl: "pkg:pypi/xgboost"
links:
  official_site: "https://xgboost.ai"
  documentation: "https://xgboost.readthedocs.io"
  repository: "https://github.com/dmlc/xgboost"
  changelog: "https://github.com/dmlc/xgboost/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to run locally; your compute costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Gradient-boosted trees for tabular data (CPU/GPU histograms, DMatrix, sklearn-compatible API)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.4.1"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2025-03-15"}]
fit:
  use_when:
    - {"statement": "You need strong tabular classification/regression with fast histogram training on CPU or GPU.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a scikit-learn-compatible booster you can tune, early-stop, and ship as a model file.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are training neural networks on images/text; PyTorch-style frameworks fit sequence/perception data.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need sparse linear models or interpretability-first GLMs as the primary model.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "High-performing boosted trees trade against feature-engineering, tuning, and non-tabular data limits.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "XGBoost exposes a scikit-learn-compatible estimator API used after sklearn preprocessing.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "DataFrame inputs feed XGBoost DMatrix/training directly from pandas frames.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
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
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin xgboost with numpy/pandas versions and treat downloaded model files as untrusted artefacts until verified."
evidence:
  - {"id": "ev-001", "claim": "The dmlc/xgboost repository is Apache-2.0 licensed and presents XGBoost gradient boosting.", "source_url": "https://github.com/dmlc/xgboost", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "XGBoost documentation covers training, prediction, and the scikit-learn API.", "source_url": "https://xgboost.readthedocs.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms xgboost latest stable version 3.4.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/xgboost/json","source_tier":"tier2_registry_advisory","version_scope":"3.4.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/xgboost/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: numpy (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: scipy (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: pandas>=1.2; extra == "pandas" (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: scikit-learn; extra == "scikit-learn" (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: dask; extra == "dask" (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: matplotlib; extra == "plotting" (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:xgboost: PyPI requires_dist of xgboost@3.4.1: cloudpickle; extra == "pyspark" (source: https://pypi.org/pypi/xgboost/json).'
    source_url: https://pypi.org/pypi/xgboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "GPU histogram/device support and optional interfaces vary by build; pin wheel, CUDA build, and driver together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "xgboost"
  install_command: "pip install xgboost"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with numpy/pandas (and matching CUDA build only if using GPU histograms)"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# XGBoost

## Overview
XGBoost is an Apache-2.0 library for gradient-boosted decision trees over tabular data, using optimized histogram building on CPU/GPU and a scikit-learn-compatible API. Teams train classifiers/regressors with early stopping, feature importances, and portable model files without hand-writing boosting routines.

## When to use
- You need strong tabular classification/regression with fast histogram training on CPU or GPU.
- You want a scikit-learn-compatible booster you can tune, early-stop, and ship as a model file.

## When to avoid
- You are training neural networks on images/text; PyTorch-style frameworks fit sequence/perception data.
- You need sparse linear models or interpretability-first GLMs as the primary model.

## Installation and setup
Install the PyPI wheel:
```bash
pip install xgboost
```

## Configuration and usage
Train a classifier with the scikit-learn API:
```python
from xgboost import XGBClassifier

clf = XGBClassifier(n_estimators=300, max_depth=6, learning_rate=0.05, subsample=0.9, colsample_bytree=0.9)
clf.fit(X_train, y_train)
print(clf.score(X_test, y_test))
```

## Limitations and trade-offs
- Boosted trees need careful handling of categoricals, leakage, and class imbalance; defaults rarely win untuned.
- Model files are version-coupled to the xgboost build; pin library and artefact together for serving.

## Security and trust
- Train locally on your data; pin xgboost/numpy/pandas and verify any third-party model files before loading.
- GPU builds add driver/toolkit coupling; test the exact wheel on target hardware before production.

## Version notes
- Releases are versioned on GitHub/PyPI; pin xgboost with data libraries and re-tune after major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | XGBoost repository | https://github.com/dmlc/xgboost | 2026-12-11 |
| `ev-002` | XGBoost documentation | https://xgboost.readthedocs.io | 2026-12-11 |

**Unknowns:** GPU histogram/device support and optional interfaces vary by build; pin wheel, CUDA build, and driver together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
