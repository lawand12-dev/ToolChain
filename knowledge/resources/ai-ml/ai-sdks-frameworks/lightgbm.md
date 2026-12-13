---
schema_version: "2.0.0"
id: "tech:lightgbm"
record_revision: 1
kind: "library"
name: "LightGBM"
aliases: ["LightGBM (Microsoft)"]
summary: "MIT fast gradient-boosting framework from Microsoft for tabular ML, leaf-wise trees and scikit-learn API on CPU/GPU data."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "self-hosted", "analytics", "gpu-inference"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://github.com/microsoft/LightGBM"
external_ids:
  context7_id: "/microsoft/LightGBM"
  github_repo: "microsoft/LightGBM"
  pypi_package: "lightgbm"
  purl: "pkg:pypi/lightgbm"
links:
  official_site: null
  documentation: "https://lightgbm.readthedocs.io/en/latest/"
  repository: "https://github.com/microsoft/LightGBM"
  changelog: "https://github.com/microsoft/LightGBM/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source framework free to run locally; your compute costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Leaf-wise gradient boosting for tabular data (native categorical handling, sklearn/LGBMRanker APIs)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.7.0"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2023-07-13"}]
fit:
  use_when:
    - {"statement": "You need fast tabular boosting with native categorical support and leaf-wise trees on large data.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a scikit-learn-compatible booster with early stopping and validation callbacks.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are training neural networks on images/text; deep-learning frameworks fit perception/sequence data.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need exact reproducibility across different LightGBM builds without pinning seeds/threads.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Fast leaf-wise boosting trades against overfitting risk, parameter tuning, and version-coupled model files.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Tabular booster alternative exposing a scikit-learn-compatible estimator API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:numpy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LightGBM consumes numpy arrays/DataFrames prepared in the sklearn/numpy stack.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:narwhals
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin lightgbm with numpy/pandas and OpenMP runtime, and treat downloaded model files as untrusted until verified."
evidence:
  - {"id": "ev-001", "claim": "The microsoft/LightGBM repository is MIT licensed and presents the LightGBM boosting framework.", "source_url": "https://github.com/microsoft/LightGBM", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LightGBM documentation covers training parameters, categorical features, and validation.", "source_url": "https://lightgbm.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms lightgbm latest stable version 4.7.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/lightgbm/json","source_tier":"tier2_registry_advisory","version_scope":"4.7.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/lightgbm/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:narwhals for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: narwhals>=1.15 (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: numpy>=1.21.3 (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: scipy (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: pyarrow>=16.0.0; extra == "arrow" (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: dask[array,dataframe,distributed]>=2.0.0; extra == "dask" (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: pandas>=1.3.4; extra == "dask" (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: matplotlib; extra == "plotting" (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: polars>=1.0.0; extra == "polars" (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:lightgbm: PyPI requires_dist of lightgbm@4.7.0: scikit-learn>=1.0.2; extra == "scikit-learn" (source: https://pypi.org/pypi/lightgbm/json).'
    source_url: https://pypi.org/pypi/lightgbm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "GPU/device builds and distributed training modes vary by wheel; pin lightgbm, driver, and data-loading settings together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "lightgbm"
  install_command: "pip install lightgbm"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with numpy/pandas and an OpenMP runtime from the wheel; pin thread counts for reproducibility"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# LightGBM

## Overview
LightGBM is Microsoft's MIT gradient-boosting framework for tabular machine learning, built around leaf-wise tree growth, histogram optimization, and native categorical-feature handling. It exposes scikit-learn-compatible estimators plus ranking/regression APIs, so teams can train strong tabular models quickly on CPU (or supported GPU builds).

## When to use
- You need fast tabular boosting with native categorical support and leaf-wise trees on large data.
- You want a scikit-learn-compatible booster with early stopping and validation callbacks.

## When to avoid
- You are training neural networks on images/text; deep-learning frameworks fit perception/sequence data.
- You need exact reproducibility across different LightGBM builds without pinning seeds/threads.

## Installation and setup
Install the PyPI wheel:
```bash
pip install lightgbm
```

## Configuration and usage
Train a classifier with early-stopped validation:
```python
from lightgbm import LGBMClassifier

clf = LGBMClassifier(n_estimators=300, learning_rate=0.05, num_leaves=63)
clf.fit(X_train, y_train, eval_set=[(X_valid, y_valid)])
print(clf.best_iteration_)
```

## Limitations and trade-offs
- Leaf-wise growth can overfit small/noisy sets; use validation, regularization, and early stopping.
- Results vary with thread count and build; pin settings for reproducible training runs.

## Security and trust
- Train locally on your data; pin lightgbm with numpy/pandas/OpenMP and verify third-party model files before loading.
- Restrict dataset exports; feature names/values in model files can leak sensitive column information.

## Version notes
- Releases are versioned on GitHub/PyPI; pin lightgbm with data libraries and re-tune after major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LightGBM repository | https://github.com/microsoft/LightGBM | 2026-12-11 |
| `ev-002` | LightGBM documentation | https://lightgbm.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** GPU/device builds and distributed training modes vary by wheel; pin lightgbm, driver, and data-loading settings together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
