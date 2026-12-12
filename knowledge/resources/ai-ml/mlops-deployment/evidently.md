---
schema_version: "2.0.0"
id: "tech:evidently"
record_revision: 1
kind: "library"
name: "Evidently"
aliases: ["Evidently AI"]
summary: "MIT Python library for ML model evaluation and data-drift monitoring producing interactive reports and test suites."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "evaluation", "observability"]
maintainer:
  name: "Evidently"
  type: "company"
  url: "https://www.evidentlyai.com"
external_ids:
  context7_id: "/evidentlyai/evidently"
  github_repo: "evidentlyai/evidently"
  pypi_package: "evidently"
  purl: "pkg:pypi/evidently"
links:
  official_site: "https://www.evidentlyai.com"
  documentation: "https://docs.evidentlyai.com"
  repository: "https://github.com/evidentlyai/evidently"
  changelog: "https://github.com/evidentlyai/evidently/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to run locally; Evidently Cloud/hosted monitoring is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Model/data quality reports and test suites (drift, quality, performance) for tabular/text/image ML pipelines."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.7.23"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-11-22"}]
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-11-22"}]
fit:
  use_when:
    - {"statement": "You need drift/data-quality/model-performance reports comparing reference vs current production data.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want ML quality checks as runnable test suites/reports in notebooks or scheduled jobs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only evaluate LLM prompts/responses; use an LLM-evaluation platform instead of tabular drift tooling.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a fully hosted monitoring service with alerting operations handled for you.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Rich local evaluation reports trade against building your own scheduling, storage, and alerting around them.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:nannyml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Post-deployment monitoring/drift alternative with a different report and alerting surface.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Evidently reports can complement MLflow-tracked models in monitoring pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Reports may embed data samples: review HTML outputs before sharing, and treat production datasets as sensitive inputs."
evidence:
  - {"id": "ev-001", "claim": "The evidentlyai/evidently repository is MIT licensed and presents Evidently for ML evaluation and monitoring.", "source_url": "https://github.com/evidentlyai/evidently", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Evidently documentation covers building reports and test suites for model/data quality and drift.", "source_url": "https://docs.evidentlyai.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms evidently latest stable version 0.7.23 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/evidently/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.23","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/evidently/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/evidently/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Report/test APIs evolve across majors; pin evidently and snapshot expected report structures in tests."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "evidently"
  install_command: "pip install evidently"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with pandas/numpy-class dependencies from the wheel; pin with your ML stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Evidently

## Overview
Evidently is an open-source Python library for evaluating ML models and monitoring data/model quality after deployment. It compares reference and current datasets to produce interactive HTML/JSON reports and runnable test suites covering data drift, data quality, and model performance across tabular, text, and image pipelines.

## When to use
- You need drift/data-quality/model-performance reports comparing reference vs current production data.
- You want ML quality checks as runnable test suites/reports in notebooks or scheduled jobs.

## When to avoid
- You only evaluate LLM prompts/responses; use an LLM-evaluation platform instead of tabular drift tooling.
- You need a fully hosted monitoring service with alerting operations handled for you.

## Installation and setup
Install the PyPI wheel:
```bash
pip install evidently
```

## Configuration and usage
Build a drift report between a reference and current dataset:
```python
from evidently import Report
from evidently.metrics import DataDriftTable

report = Report(metrics=[DataDriftTable()])
report.run(reference_data=reference_df, current_data=current_df)
print(report.as_dict()["summary"])
```

## Limitations and trade-offs
- The library produces reports/tests; scheduling, storage, and alerting delivery are yours to wire.
- Report contents can embed data samples, so outputs need the same handling as the datasets behind them.

## Security and trust
- Review generated reports before sharing them outside your boundary; they may contain production samples.
- Pin evidently and treat reference/current datasets as sensitive untrusted inputs to jobs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin evidently and re-baseline report/test expectations on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Evidently repository | https://github.com/evidentlyai/evidently | 2026-12-11 |
| `ev-002` | Evidently documentation | https://docs.evidentlyai.com | 2026-12-11 |

**Unknowns:** Report/test APIs evolve across majors; pin evidently and snapshot expected report structures in tests. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
