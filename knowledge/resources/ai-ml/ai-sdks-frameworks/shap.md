---
schema_version: "2.0.0"
id: "tech:shap"
record_revision: 2
kind: "library"
name: "SHAP"
aliases: ["SHapley Additive exPlanations"]
summary: "MIT Python library computing SHapley Additive exPlanations for tabular, text, and image model outputs."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "evaluation", "analytics"]
maintainer:
  name: "SHAP Contributors"
  type: "community"
  url: "https://github.com/shap/shap"
external_ids:
  github_repo: "shap/shap"
  pypi_package: "shap"
  purl: "pkg:pypi/shap"
links:
  official_site: "https://shap.readthedocs.io/en/latest/"
  documentation: "https://github.com/shap/shap/blob/HEAD/README.md"
  repository: "https://github.com/shap/shap"
  changelog: "https://github.com/shap/shap/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to run locally with your existing ML frameworks."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Game-theoretic Shapley explanations via Explainer dispatch (Tree, Kernel, Deep, text and image explainers) with plotting utilities."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.54.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-12-01"
fit:
  use_when:
    - {"statement": "You need per-prediction feature attributions for a trained model across tabular, text, or image inputs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want one Explainer API dispatching to Tree, Kernel, Deep, or other SHAP explainers per model type.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need an inherently interpretable glass-box model rather than post-hoc attribution; use InterpretML EBMs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your model or framework has no supported SHAP explainer path and sampling budgets do not fit latency limits.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Model-agnostic Shapley attributions with strong visualisations trade against compute cost, background-data choices, and explainer-specific assumptions.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SHAP documents a text example explaining a Hugging Face transformers sentiment pipeline with shap.Explainer.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SHAP TreeExplainer and Explainer paths explain scikit-learn tree and other supported estimators.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:packaging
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
  trust_notes: "Explanation plots can expose training-data values; keep explainer inputs local where needed and pin shap with each model framework it wraps."
evidence:
  - {"id": "ev-001", "claim": "The shap/shap repository is MIT licensed and presents SHAP for explaining ML model outputs, installable from PyPI.", "source_url": "https://github.com/shap/shap", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "SHAP documentation shows shap.Explainer applied to a transformers sentiment pipeline and other model types.", "source_url": "https://shap.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official shap/shap release v0.54.1 publishes version 0.54.1 of the project.", source_url: "https://github.com/shap/shap/releases/tag/v0.54.1", source_tier: "tier1_official_primary", version_scope: "0.54.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official shap/shap releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/shap/shap/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists numpy in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists scipy in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists scikit-learn in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists pandas in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists tqdm in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists packaging in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official shap/shap pyproject.toml manifest at HEAD lists cloudpickle in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/shap/shap/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Explainer support, background datasets, and plot APIs vary by framework and release; pin shap with each wrapped framework and validate attributions."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "shap"
  install_command: "pip install shap"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with the dependencies pinned in your ML environment"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# SHAP

## Overview
SHAP (SHapley Additive exPlanations) is an open-source Python library (MIT) that explains the output of any machine-learning model using Shapley values from game theory. A single Explainer API dispatches to Tree, Kernel, Deep, and modality-specific explainers, with plots for tabular, text, and image attributions.

## When to use
- You need per-prediction feature attributions for a trained model across tabular, text, or image inputs.
- You want one Explainer API dispatching to Tree, Kernel, Deep, or other SHAP explainers per model type.

## When to avoid
- You need an inherently interpretable glass-box model rather than post-hoc attribution; use InterpretML EBMs.
- Your model or framework has no supported SHAP explainer path and sampling budgets do not fit latency limits.

## Installation and setup
Install the PyPI wheel (or conda-forge build) with your model frameworks:
```bash
pip install shap
```

## Configuration and usage
Explain a transformers sentiment pipeline for the POSITIVE class (documented text example):
```python
import transformers
import shap

model = transformers.pipeline("sentiment-analysis", top_k=None)
explainer = shap.Explainer(model)
shap_values = explainer(["What a great movie! ...if you have no taste."])
shap.plots.text(shap_values[0, :, "POSITIVE"])
```

## Limitations and trade-offs
- Kernel and sampling explainers can be expensive; background-data choice materially changes attributions.
- SHAP values explain a model, not causality in the world; correlated features split credit in ways stakeholders may misread.

## Security and trust
- Background datasets passed to explainers may contain production samples; keep them inside your trust boundary.
- Pin shap and wrapped frameworks together; explainer code loads model artefacts locally.

## Version notes
- Releases are versioned on GitHub/PyPI; pin shap with transformers/scikit-learn versions and re-check explainer dispatch on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SHAP repository | https://github.com/shap/shap | 2026-12-11 |
| `ev-002` | SHAP documentation | https://shap.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Explainer support, background datasets, and plot APIs vary by framework and release; pin shap with each wrapped framework and validate attributions. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
