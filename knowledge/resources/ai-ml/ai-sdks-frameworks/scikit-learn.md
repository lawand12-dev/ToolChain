---
schema_version: "2.0.0"
id: "tech:scikit-learn"
record_revision: 1
kind: "library"
name: "scikit-learn"
aliases: ["sklearn"]
summary: "BSD-licensed Python library for classical machine learning — classification, regression, clustering, pipelines, and model evaluation on NumPy/SciPy."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "embeddings", "evaluation", "analytics"]
maintainer:
  name: "scikit-learn Developers"
  type: "community"
  url: "https://scikit-learn.org"
external_ids:
  github_repo: "scikit-learn/scikit-learn"
  pypi_package: "scikit-learn"
  purl: "pkg:pypi/scikit-learn"
  context7_id: "/scikit-learn/scikit-learn"
links:
  official_site: "https://scikit-learn.org/stable/"
  documentation: "https://scikit-learn.org/stable/modules/index.html"
  repository: "https://github.com/scikit-learn/scikit-learn"
  changelog: "https://github.com/scikit-learn/scikit-learn/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library; compute is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference implementation for classical ML in Python; the 1.x line is the current stable series."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2021-09-24"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need classification, regression, clustering, dimensionality reduction, or pipelines on tabular/numeric data in Python.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are training deep neural networks or LLMs; use PyTorch/JAX/HF instead.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Optimised for CPU tabular workloads; large-scale GPU/deep-learning training belongs to tensor frameworks.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:mlflow", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "MLflow logs and registers scikit-learn models via its scikit-learn flavor.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:narwhals
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:threadpoolctl
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access"]
  trust_notes: "Pickle-based model persistence executes code on load — load joblib artifacts only from trusted sources and validate untrusted data at ingest."
evidence:
  - {"id": "ev-001", "claim": "scikit-learn is distributed under the 3-Clause BSD licence per its GitHub repository and COPYING file.", "source_url": "https://github.com/scikit-learn/scikit-learn/blob/main/COPYING", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official scikit-learn documentation covers supervised/unsupervised learning, pipelines, and model selection utilities.", "source_url": "https://scikit-learn.org/stable/modules/index.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms scikit-learn latest stable version 1.10.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/scikit-learn/json","source_tier":"tier2_registry_advisory","version_scope":"1.10.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/scikit-learn/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/scikit-learn/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:scikit-learn: PyPI requires_dist of scikit-learn@1.10.0: numpy>=1.26.3 (source: https://pypi.org/pypi/scikit-learn/json).'
    source_url: https://pypi.org/pypi/scikit-learn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:scikit-learn: PyPI requires_dist of scikit-learn@1.10.0: scipy>=1.12.0 (source: https://pypi.org/pypi/scikit-learn/json).'
    source_url: https://pypi.org/pypi/scikit-learn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:joblib for tech:scikit-learn: PyPI requires_dist of scikit-learn@1.10.0: joblib>=1.4.0 (source: https://pypi.org/pypi/scikit-learn/json).'
    source_url: https://pypi.org/pypi/scikit-learn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:narwhals for tech:scikit-learn: PyPI requires_dist of scikit-learn@1.10.0: narwhals>=2.0.1 (source: https://pypi.org/pypi/scikit-learn/json).'
    source_url: https://pypi.org/pypi/scikit-learn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:threadpoolctl for tech:scikit-learn: PyPI requires_dist of scikit-learn@1.10.0: threadpoolctl>=3.5.0 (source: https://pypi.org/pypi/scikit-learn/json).'
    source_url: https://pypi.org/pypi/scikit-learn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; pin the scikit-learn wheel matched to your NumPy/SciPy/Python versions.", "Serialized pipelines are pickle-based; cross-version loading is not guaranteed — retrain or version artifacts explicitly."]
spec:
  package_ecosystem: "PyPI"
  package_name: "scikit-learn"
  install_command: "pip install scikit-learn"
  module_formats: ["wheel"]
  runtime_requirements: "Python with NumPy and SciPy"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# scikit-learn

## Overview
scikit-learn is the reference Python library for classical machine learning, providing consistent estimator APIs for classification, regression, clustering, decomposition, and preprocessing, plus pipelines, cross-validation, and metrics. It builds on NumPy/SciPy and is the default choice for tabular ML, embeddings post-processing, and ML baselines before reaching for deep-learning frameworks.

## When to use
- Tabular prediction, churn/risk scoring, clustering, and feature engineering in Python services and notebooks.
- Strong classical baselines and evaluation harnesses (cross-validation, metrics) for any ML project.

## When to avoid
- Neural-network training, LLM fine-tuning, or GPU-scale unstructured-data modelling (use PyTorch/JAX).
- Streaming/online learning at very large scale without additional infrastructure.

## Installation and setup
```bash
pip install scikit-learn
```

## Configuration and usage
```python
from sklearn.datasets import load_iris
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
pipe = make_pipeline(StandardScaler(), HistGradientBoostingClassifier())
scores = cross_val_score(pipe, X, y, cv=5)
print(f"accuracy: {scores.mean():.3f} ± {scores.std():.3f}")
```

## Limitations and trade-offs
- CPU-oriented classical algorithms; no autograd, neural training loops, or GPU kernels.
- Pickle/joblib artifacts are version-sensitive and unsafe for untrusted files.

## Security and trust
- Load joblib/pickle models only from trusted sources; version artifacts alongside data and code.
- Split/select data before fitting to avoid leakage; keep raw PII out of persisted pipelines.

## Version notes
- No exact latest-stable version is asserted here. BSD-3-Clause licence per the official COPYING file; pin wheels from PyPI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | COPYING file | https://github.com/scikit-learn/scikit-learn/blob/main/COPYING | 2026-12-11 |
| `ev-002` | Official documentation | https://scikit-learn.org/stable/modules/index.html | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the scikit-learn wheel matched to your NumPy/SciPy/Python versions. Serialized pipelines are pickle-based; cross-version loading is not guaranteed — retrain or version artifacts explicitly.
