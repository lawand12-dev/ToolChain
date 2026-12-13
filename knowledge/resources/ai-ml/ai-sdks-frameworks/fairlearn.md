---
schema_version: "2.0.0"
id: "tech:fairlearn"
record_revision: 1
kind: "library"
name: "Fairlearn"
aliases: ["Fairlearn"]
summary: "BSD-3-Clause Python library for assessing and mitigating unfairness in scikit-learn models across sensitive groups."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "evaluation", "metrics"]
maintainer:
  name: "Fairlearn Contributors"
  type: "community"
  url: "https://github.com/fairlearn/fairlearn"
external_ids:
  github_repo: "fairlearn/fairlearn"
  pypi_package: "fairlearn"
  purl: "pkg:pypi/fairlearn"
links:
  official_site: "https://fairlearn.org"
  documentation: "https://fairlearn.org/main/user_guide/"
  repository: "https://github.com/fairlearn/fairlearn"
  changelog: "https://github.com/fairlearn/fairlearn/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library free to run locally with your scikit-learn stack."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Assessment (MetricFrame, demographic parity/equalized odds) and mitigation (reductions, threshold optimizers) for tabular ML models."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.15.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-06-21"
fit:
  use_when:
    - {"statement": "You need to measure group fairness gaps (for example demographic parity difference) for a classifier across sensitive attributes.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want mitigation algorithms such as reductions or post-processing threshold optimizers layered on scikit-learn estimators.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need per-prediction feature explanations; use an explainability library such as SHAP or LIME instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need production drift monitoring and alerting; Fairlearn assesses models offline, pair it with a monitoring tool.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Reusable fairness assessment and mitigation for scikit-learn models trades against sensitivity to group definitions, sample sizes, and metric choices that must be documented.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Fairlearn estimators and mitigation wrappers build on scikit-learn models and data formats.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:evidently", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Offline fairness auditing in Fairlearn versus Evidently report/monitoring workflows for deployed models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:narwhals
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
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Fairness metrics are only as representative as your sensitive-attribute data; treat group labels and predictions as sensitive inputs and pin fairlearn with scikit-learn."
evidence:
  - {"id": "ev-001", "claim": "The fairlearn/fairlearn repository is BSD-3-Clause licensed and presents Fairlearn for assessing and improving fairness in ML.", "source_url": "https://github.com/fairlearn/fairlearn", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Fairlearn documentation covers fairness metrics, MetricFrame assessment, and mitigation algorithms.", "source_url": "https://fairlearn.org/main/user_guide/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms fairlearn latest stable version 0.15.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fairlearn/json","source_tier":"tier2_registry_advisory","version_scope":"0.15.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fairlearn: versions.tracked_majors (source: https://pypi.org/pypi/fairlearn/json).'
    source_url: https://pypi.org/pypi/fairlearn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:narwhals for tech:fairlearn: PyPI requires_dist of fairlearn@0.15.0: narwhals>=1.14.0 (source: https://pypi.org/pypi/fairlearn/json).'
    source_url: https://pypi.org/pypi/fairlearn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:fairlearn: PyPI requires_dist of fairlearn@0.15.0: numpy>=1.24.4 (source: https://pypi.org/pypi/fairlearn/json).'
    source_url: https://pypi.org/pypi/fairlearn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:fairlearn: PyPI requires_dist of fairlearn@0.15.0: pandas>=2.0.3 (source: https://pypi.org/pypi/fairlearn/json).'
    source_url: https://pypi.org/pypi/fairlearn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:fairlearn: PyPI requires_dist of fairlearn@0.15.0: scikit-learn>=1.6.0 (source: https://pypi.org/pypi/fairlearn/json).'
    source_url: https://pypi.org/pypi/fairlearn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:fairlearn: PyPI requires_dist of fairlearn@0.15.0: scipy>=1.9.3 (source: https://pypi.org/pypi/fairlearn/json).'
    source_url: https://pypi.org/pypi/fairlearn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Fairness metric definitions, mitigation constraints, and estimator wrappers evolve across releases; pin fairlearn with scikit-learn and record the chosen fairness definitions."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "fairlearn"
  install_command: "pip install fairlearn"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with the dependencies pinned in your ML environment"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Fairlearn

## Overview
Fairlearn is an open-source Python library (BSD-3-Clause) for assessing and improving the fairness of scikit-learn models. Its assessment APIs such as MetricFrame compute group metrics like demographic parity difference and equalized odds, while mitigation algorithms including reductions and threshold optimizers adjust models to meet fairness constraints.

## When to use
- You need to measure group fairness gaps (for example demographic parity difference) for a classifier across sensitive attributes.
- You want mitigation algorithms such as reductions or post-processing threshold optimizers layered on scikit-learn estimators.

## When to avoid
- You only need per-prediction feature explanations; use an explainability library such as SHAP or LIME instead.
- You need production drift monitoring and alerting; Fairlearn assesses models offline, pair it with a monitoring tool.

## Installation and setup
Install the PyPI wheel alongside scikit-learn:
```bash
pip install fairlearn
```

## Configuration and usage
Measure a group fairness gap with MetricFrame (pin the sensitive attribute and metric definitions for your use case):
```python
import pandas as pd
from fairlearn.metrics import MetricFrame, demographic_parity_difference

frame = MetricFrame(metrics=demographic_parity_difference, y_true=y_test, y_pred=y_pred, sensitive_features=df["group"])
print(frame.overall, frame.by_group)
```

## Limitations and trade-offs
- Fairness results depend on sensitive attributes, group sizes, and thresholds; small groups produce noisy estimates.
- Mitigation usually trades predictive accuracy against a fairness constraint, so the operating point needs explicit sign-off.

## Security and trust
- Treat sensitive attributes and labels as regulated personal data; keep assessment datasets inside your boundary.
- Pin fairlearn and scikit-learn together and re-run fairness assessments after data or model changes.

## Version notes
- Releases are versioned on GitHub/PyPI; pin fairlearn with scikit-learn, and re-validate metric and mitigation behaviour on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Fairlearn repository | https://github.com/fairlearn/fairlearn | 2026-12-11 |
| `ev-002` | Fairlearn documentation | https://fairlearn.org/main/user_guide/ | 2026-12-11 |

**Unknowns:** Fairness metric definitions, mitigation constraints, and estimator wrappers evolve across releases; pin fairlearn with scikit-learn and record the chosen fairness definitions. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
