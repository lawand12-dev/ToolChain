---
schema_version: "2.0.0"
id: "tech:catboost"
record_revision: 1
kind: "library"
name: "CatBoost"
aliases: ["CatBoost (Yandex)"]
summary: "Apache-2.0 gradient-boosting library from Yandex for tabular ML with strong native categorical-feature handling, CPU/GPU."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "self-hosted", "analytics", "gpu-inference"]
maintainer:
  name: "Yandex"
  type: "company"
  url: "https://yandex.com"
external_ids:
  github_repo: "catboost/catboost"
  pypi_package: "catboost"
  purl: "pkg:pypi/catboost"
links:
  official_site: "https://catboost.ai"
  documentation: "https://catboost.ai/en/docs/"
  repository: "https://github.com/catboost/catboost"
  changelog: "https://github.com/catboost/catboost/releases"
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
  note: "Oblique-tree gradient boosting with ordered boosting/categorical processing for tabular data."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.2.10"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2017-07-17"
    - major: '1'
      status: current
      released_at: "2021-10-01"
fit:
  use_when:
    - {"statement": "You need tabular boosting where categorical features are central and should need minimal manual encoding.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want strong default behaviour with CPU/GPU training and scikit-learn-style APIs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are training neural networks on images/text; deep-learning frameworks fit perception/sequence data.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need the lightest possible inference runtime or exact tree structures from another booster.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Excellent categorical handling trades against training cost, model size, and boosting-family limits.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Tabular booster alternative exposing sklearn-compatible estimators and Pool datasets.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "CatBoost consumes pandas DataFrames with declared categorical feature columns.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:traitlets
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pin catboost with numpy/pandas versions and verify model files before loading external artefacts."
evidence:
  - {"id": "ev-001", "claim": "The catboost/catboost repository is Apache-2.0 licensed and presents the CatBoost boosting library.", "source_url": "https://github.com/catboost/catboost", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "CatBoost documentation covers training, categorical features, and GPU usage.", "source_url": "https://catboost.ai/en/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms catboost latest stable version 1.2.10 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/catboost/json","source_tier":"tier2_registry_advisory","version_scope":"1.2.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:catboost: versions.tracked_majors (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:catboost: PyPI requires_dist of catboost@1.2.10: matplotlib (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:catboost: PyPI requires_dist of catboost@1.2.10: numpy<3.0,>=1.16.0 (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:catboost: PyPI requires_dist of catboost@1.2.10: pandas<4.0,>=0.24 (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:catboost: PyPI requires_dist of catboost@1.2.10: scipy (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:plotly for tech:catboost: PyPI requires_dist of catboost@1.2.10: plotly (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:traitlets for tech:catboost: PyPI requires_dist of catboost@1.2.10: traitlets; extra == "widget" (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:catboost: PyPI requires_dist of catboost@1.2.10: ipython; extra == "widget" (source: https://pypi.org/pypi/catboost/json).'
    source_url: https://pypi.org/pypi/catboost/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "GPU training support and losses vary by build/platform; pin catboost, driver, and task type together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "catboost"
  install_command: "pip install catboost"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with numpy/pandas (and matching CUDA build only if training on GPU)"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# CatBoost

## Overview
CatBoost is Yandex's Apache-2.0 gradient-boosting library for tabular data, known for native categorical-feature processing (ordered target statistics) in CPU and GPU training. It provides scikit-learn-compatible estimators and model export, so teams with categorical-heavy tables can train strong models with less manual encoding.

## When to use
- You need tabular boosting where categorical features are central and should need minimal manual encoding.
- You want strong default behaviour with CPU/GPU training and scikit-learn-style APIs.

## When to avoid
- You are training neural networks on images/text; deep-learning frameworks fit perception/sequence data.
- You need the lightest possible inference runtime or exact tree structures from another booster.

## Installation and setup
Install the PyPI wheel:
```bash
pip install catboost
```

## Configuration and usage
Train a classifier declaring categorical columns explicitly:
```python
from catboost import CatBoostClassifier

model = CatBoostClassifier(iterations=500, learning_rate=0.05, depth=6, verbose=False)
model.fit(X_train, y_train, cat_features=cat_idx, eval_set=(X_valid, y_valid))
print(model.get_best_iteration())
```

## Limitations and trade-offs
- Training can be slower/heavier than leaner boosters; large GPU jobs need matching driver/toolkit builds.
- Categorical target statistics still need leakage discipline in validation design.

## Security and trust
- Train locally on your data; pin catboost with numpy/pandas and verify any third-party model files before loading.
- Keep training frames in your boundary; exported models can retain feature names and category vocabularies.

## Version notes
- Releases are versioned on GitHub/PyPI; pin catboost with data libraries and re-tune after major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CatBoost repository | https://github.com/catboost/catboost | 2026-12-11 |
| `ev-002` | CatBoost documentation | https://catboost.ai/en/docs/ | 2026-12-11 |

**Unknowns:** GPU training support and losses vary by build/platform; pin catboost, driver, and task type together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
