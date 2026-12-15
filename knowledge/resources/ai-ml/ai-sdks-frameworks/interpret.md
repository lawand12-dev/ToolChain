---
schema_version: "2.0.0"
id: "tech:interpret"
record_revision: 2
kind: "library"
name: "InterpretML"
aliases: ["InterpretML", "EBM"]
summary: "MIT Python library for interpretable glass-box models (EBM) and black-box explanations with interactive visualisations."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "evaluation", "analytics"]
maintainer:
  name: "InterpretML Contributors"
  type: "community"
  url: "https://github.com/interpretml/interpret"
external_ids:
  github_repo: "interpretml/interpret"
  pypi_package: "interpret"
  purl: "pkg:pypi/interpret"
links:
  official_site: "https://interpret.ml"
  documentation: "https://interpret.ml/docs/"
  repository: "https://github.com/interpretml/interpret"
  changelog: "https://github.com/interpretml/interpret/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to run locally; interpret-core is the glass-box model package."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Explainable Boosting Machines (glass-box) plus black-box explainers and interactive dashboards for performance and feature effects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.7.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-05-04"
fit:
  use_when:
    - {"statement": "You need inherently interpretable glass-box models such as Explainable Boosting Machines instead of post-hoc explanations alone.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want global/local explanations, what-if analysis, and interactive visualisations for tabular models.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need post-hoc feature attribution for an existing black-box model; SHAP or LIME may fit more directly.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need production model serving or drift monitoring; InterpretML explains models, it does not operate them.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Glass-box accuracy with built-in explanations trades against tabular-model focus and dashboard/API surface that must be pinned.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "InterpretML glass-box models and explainers consume scikit-learn-style estimators and tabular data.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tabular training and explanation workflows operate on pandas-style frames in notebooks and dashboards.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:shap"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "InterpretML documentation lists a SHAP Kernel Explainer as a blackbox explainer available in InterpretML."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Interpretability dashboards can expose feature values and model behaviour; review visualisations before sharing and pin interpret with your ML stack."
evidence:
  - {"id": "ev-001", "claim": "The interpretml/interpret repository is MIT licensed and presents InterpretML for interpretable and explained models.", "source_url": "https://github.com/interpretml/interpret", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "InterpretML documentation covers glass-box EBM models, black-box explainers, and interactive explanations.", "source_url": "https://interpret.ml/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official interpretml/interpret release v0.7.8 confirms latest stable version 0.7.8.", source_url: "https://github.com/interpretml/interpret/releases/tag/v0.7.8", source_tier: "tier1_official_primary", version_scope: "0.7.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official interpretml/interpret releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/interpretml/interpret/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official InterpretML documentation provides a SHAP explainer page for the SHAP blackbox explainer in InterpretML."
    source_url: "https://interpret.ml/docs/shap.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Explainer APIs, dashboard formats, and EBM hyperparameters evolve across releases; pin interpret and snapshot explanation outputs in tests."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "interpret"
  install_command: "pip install interpret"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with the dependencies pinned in your ML environment"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# InterpretML

## Overview
InterpretML is an open-source Python library (MIT) for understanding machine-learning models. It provides glass-box models such as Explainable Boosting Machines that are interpretable by structure, plus black-box explainers, global and local explanations, what-if analysis, and interactive visualisations for debugging, auditing, and compliance reviews.

## When to use
- You need inherently interpretable glass-box models such as Explainable Boosting Machines instead of post-hoc explanations alone.
- You want global/local explanations, what-if analysis, and interactive visualisations for tabular models.

## When to avoid
- You only need post-hoc feature attribution for an existing black-box model; SHAP or LIME may fit more directly.
- You need production model serving or drift monitoring; InterpretML explains models, it does not operate them.

## Installation and setup
Install the PyPI package (interpret-core provides the glass-box models):
```bash
pip install interpret
```

## Configuration and usage
Fit a glass-box Explainable Boosting classifier and inspect a score:
```python
from interpret.glassbox import ExplainableBoostingClassifier

ebm = ExplainableBoostingClassifier(random_state=0)
ebm.fit(X_train, y_train)
print(ebm.score(X_test, y_test))
```

## Limitations and trade-offs
- Glass-box models are strongest on tabular data; image/text pipelines need black-box explainers or other tooling.
- Dashboards and explanation objects differ across releases, so saved visualisations are not a stable API.

## Security and trust
- Explanations can reveal feature distributions and decision logic; publish dashboards only inside approved boundaries.
- Pin interpret with its compiled dependencies and treat training data as a sensitive local input.

## Version notes
- Releases are versioned on GitHub/PyPI; pin interpret and re-baseline explanation outputs after upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | InterpretML repository | https://github.com/interpretml/interpret | 2026-12-11 |
| `ev-002` | InterpretML documentation | https://interpret.ml/docs/ | 2026-12-11 |

**Unknowns:** Explainer APIs, dashboard formats, and EBM hyperparameters evolve across releases; pin interpret and snapshot explanation outputs in tests. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
