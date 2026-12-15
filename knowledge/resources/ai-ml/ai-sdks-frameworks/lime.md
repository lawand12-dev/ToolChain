---
schema_version: "2.0.0"
id: "tech:lime"
record_revision: 2
kind: "library"
name: "LIME"
aliases: ["lime-xai"]
summary: "Python library producing local interpretable explanations by fitting simple surrogate models around single predictions."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "evaluation", "analytics"]
maintainer:
  name: "LIME Contributors"
  type: "community"
  url: "https://github.com/marcotcr/lime"
external_ids:
  github_repo: "marcotcr/lime"
  pypi_package: "lime"
  purl: "pkg:pypi/lime"
links:
  official_site: null
  documentation: "https://marcotcr.github.io/lime/tutorials/Lime%20-%20basic%20usage%2C%20two%20class%20case.html"
  repository: "https://github.com/marcotcr/lime"
  changelog: "https://github.com/marcotcr/lime/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source Python library free to run locally via PyPI; licence terms were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Local Interpretable Model-agnostic Explanations: tabular, text, and image explainers fitting local surrogates per instance."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.2.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-03-24"
fit:
  use_when:
    - {"statement": "You need a local explanation for one prediction from any classifier or regressor, regardless of model type.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want tabular, text, or image explanations from interpretable surrogate models fitted per instance.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need globally consistent Shapley attributions across a dataset; SHAP is the more principled fit.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need an interpretable-by-design model rather than post-hoc explanation of a black box.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Model-agnostic local surrogates trade against sampling variance, perturbation design, and stability across runs.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LIME tabular explanations commonly wrap scikit-learn classifiers and regressors via predict/predict_proba.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LIME tabular explainers are typically initialised with training data held in NumPy/pandas-style tables.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:shap", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both explain machine learning predictions; LIME fits local surrogate models per instance while SHAP computes Shapley-based attributions.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Licence terms were not pinned here, so verify them before redistribution; explanations can expose feature values, so keep training data local."
evidence:
  - {"id": "ev-001", "claim": "The marcotcr/lime repository presents LIME for local interpretable model-agnostic explanations of ML predictions.", "source_url": "https://github.com/marcotcr/lime", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The LIME README documents installing lime and applying tabular, text, and image explainers.", "source_url": "https://github.com/marcotcr/lime#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official marcotcr/lime setup.py at HEAD records lime version 0.2.0.1.","source_url":"https://github.com/marcotcr/lime/blob/HEAD/setup.py","source_tier":"tier1_official_primary","version_scope":"0.2.0.1","observed_at":"2026-12-15"}
  - {"id":"ev-004","claim":"Official marcotcr/lime LICENSE file at HEAD states BSD redistribution terms for LIME.","source_url":"https://github.com/marcotcr/lime/blob/HEAD/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - id: ev-005
    claim: 'Official marcotcr/lime releases page publishes the release history used for tracked majors.'
    source_url: https://github.com/marcotcr/lime/releases
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Licence terms are not pinned in this record; verify the licence in the repository before redistribution."
  - "Explanation stability depends on sampling, discretisation, and kernel width; pin lime and seed/snapshot explanations in tests."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "lime"
  install_command: "pip install lime"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with the dependencies pinned in your ML environment"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# LIME

## Overview
LIME (Local Interpretable Model-agnostic Explanations) is a Python library that explains individual predictions of any classifier or regressor. For each instance it perturbs the input, fits a simple interpretable surrogate model locally, and reports the features driving that prediction, with tabular, text, and image explainers.

## When to use
- You need a local explanation for one prediction from any classifier or regressor, regardless of model type.
- You want tabular, text, or image explanations from interpretable surrogate models fitted per instance.

## When to avoid
- You need globally consistent Shapley attributions across a dataset; SHAP is the more principled fit.
- You need an interpretable-by-design model rather than post-hoc explanation of a black box.

## Installation and setup
Install the PyPI wheel:
```bash
pip install lime
```

## Configuration and usage
Explain one tabular prediction with a surrogate explainer (pass your training matrix and a predict_proba callable):
```python
import numpy as np
from lime.lime_tabular import LimeTabularExplainer

explainer = LimeTabularExplainer(training_data=np.asarray(X_train), feature_names=list(X_train.columns), class_names=["no","yes"], mode="classification")
explanation = explainer.explain_instance(np.asarray(X_test[0]), model.predict_proba, num_features=5)
explanation.show_in_notebook()
```

## Limitations and trade-offs
- Local surrogates are sampling-sensitive: perturbation schemes and kernel width change weights between runs.
- Explanations are local only; aggregating them into global claims needs extra validation.

## Security and trust
- Verify LIME licence terms at adoption; this record does not pin an SPDX identifier.
- Explanations expose feature values from training data; generate and store them inside your boundary.

## Version notes
- Releases are versioned on GitHub/PyPI; pin lime with numpy/scikit-learn and snapshot explanations used in audits.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LIME repository | https://github.com/marcotcr/lime | 2026-12-11 |
| `ev-002` | LIME README | https://github.com/marcotcr/lime#readme | 2026-12-11 |

**Unknowns:** Licence terms are not pinned in this record; verify the licence in the repository before redistribution. Explanation stability depends on sampling, discretisation, and kernel width; pin lime and seed/snapshot explanations in tests. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
