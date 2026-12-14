---
schema_version: "2.0.0"
id: "tech:cleanlab"
record_revision: 1
kind: "library"
name: "Cleanlab"
aliases: ["cleanlab (Data-Centric AI)"]
summary: "Apache-2.0 Python library for data-centric AI: finding label errors, outliers, and duplicates to improve datasets/models."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "python", "evaluation", "analytics"]
maintainer:
  name: "Cleanlab"
  type: "company"
  url: "https://www.cleanlab.ai"
external_ids:
  github_repo: "cleanlab/cleanlab"
  pypi_package: "cleanlab"
  purl: "pkg:pypi/cleanlab"
links:
  official_site: "https://www.cleanlab.ai"
  documentation: "https://docs.cleanlab.ai"
  repository: "https://github.com/cleanlab/cleanlab"
  changelog: "https://github.com/cleanlab/cleanlab/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to run locally; Cleanlab hosted platform offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Data-centric AI toolkit (confident learning, dataset health) for classification data quality before training."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-11-22'
    - major: '1'
      status: unknown
      released_at: '2021-04-18'
    - major: '2'
      status: current
      released_at: '2022-04-20'
fit:
  use_when:
    - {"statement": "You suspect label errors/outliers in training data and want confident-learning diagnostics.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want dataset-health reports (issues, duplicates, near-duplicates) before model training.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need post-deployment drift monitoring; Evidently/NannyML target production data instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only evaluate LLM prompts; use an LLM-evaluation platform rather than label-error tooling.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Dataset-quality diagnostics trade against needing out-of-sample predictions and human review of flagged rows.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:evidently", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Pre-training data-quality alternative to post-deployment monitoring reports.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cleanlab consumes scikit-learn-style predicted probabilities for confident learning.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:termcolor
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Treat datasets as sensitive local inputs, review flagged-row exports before sharing, and pin cleanlab with your ML stack."
evidence:
  - {"id": "ev-001", "claim": "The cleanlab/cleanlab repository is Apache-2.0 licensed and presents Cleanlab for data-centric AI.", "source_url": "https://github.com/cleanlab/cleanlab", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Cleanlab documentation covers finding label errors and assessing dataset health.", "source_url": "https://docs.cleanlab.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms cleanlab latest stable version 2.9.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cleanlab/json","source_tier":"tier2_registry_advisory","version_scope":"2.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cleanlab: versions.tracked_majors (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: numpy>=1.22 (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: scikit-learn>=1.1 (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: tqdm>=4.53.0 (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: pandas>=1.4.0 (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:termcolor for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: termcolor>=2.4.0 (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: datasets>=2.7.0; extra == "all" (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:cleanlab: PyPI requires_dist of cleanlab@2.9.0: matplotlib>=3.5.1; extra == "all" (source: https://pypi.org/pypi/cleanlab/json).'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cleanlab/json). pypi releases: major 0 last published 2020-02-17; major 1 first published 2021-04-18; zero publishes since'
    source_url: https://pypi.org/pypi/cleanlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Issue-detection APIs and supported task types evolve across majors; pin cleanlab and snapshot expected issue formats."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "cleanlab"
  install_command: "pip install cleanlab"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with scikit-learn-class dependencies from the wheel; pin with your ML stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Cleanlab

## Overview
Cleanlab is an Apache-2.0 Python library for data-centric AI: it finds likely label errors, outliers, and duplicates in classification datasets (confident learning) and reports dataset-health issues before training. Teams feed in labels plus out-of-sample predicted probabilities, review the flagged rows, and fix data rather than blindly tuning models.

## When to use
- You suspect label errors/outliers in training data and want confident-learning diagnostics.
- You want dataset-health reports (issues, duplicates, near-duplicates) before model training.

## When to avoid
- You need post-deployment drift monitoring; Evidently/NannyML target production data instead.
- You only evaluate LLM prompts; use an LLM-evaluation platform rather than label-error tooling.

## Installation and setup
Install the PyPI wheel:
```bash
pip install cleanlab
```

## Configuration and usage
Find likely label errors from cross-validated predicted probabilities:
```python
import numpy as np
from cleanlab.dataset import identify_label_issues

issues = identify_label_issues(labels=np.array(y), pred_probs=np.array(p))
print(issues.head())
```

## Limitations and trade-offs
- Diagnostics are only as good as the out-of-sample predictions; weak models flag the wrong rows.
- Flagged issues still need human judgement — auto-deleting them can remove hard-but-valid examples.

## Security and trust
- Datasets stay local with the library; review any issue exports before sharing them outside your boundary.
- Pin cleanlab and treat labels/features from production systems as sensitive inputs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin cleanlab with scikit-learn/numpy and re-baseline issue expectations.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cleanlab repository | https://github.com/cleanlab/cleanlab | 2026-12-11 |
| `ev-002` | Cleanlab documentation | https://docs.cleanlab.ai | 2026-12-11 |

**Unknowns:** Issue-detection APIs and supported task types evolve across majors; pin cleanlab and snapshot expected issue formats. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
