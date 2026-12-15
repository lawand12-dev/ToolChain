---
schema_version: "2.0.0"
id: "tech:evidently"
record_revision: 2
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.7.23"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-11-22"}]
  lts: null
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
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:deprecation
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:statsmodels
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:ujson
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:watchdog
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Reports may embed data samples: review HTML outputs before sharing, and treat production datasets as sensitive inputs."
evidence:
  - {"id": "ev-001", "claim": "The evidentlyai/evidently repository is MIT licensed and presents Evidently for ML evaluation and monitoring.", "source_url": "https://github.com/evidentlyai/evidently", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Evidently documentation covers building reports and test suites for model/data quality and drift.", "source_url": "https://docs.evidentlyai.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official evidentlyai/evidently release v0.7.23 confirms version 0.7.23.", source_url: "https://github.com/evidentlyai/evidently/releases/tag/v0.7.23", source_tier: "tier1_official_primary", version_scope: "0.7.23", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official evidentlyai/evidently releases page publishes the 0.x release history used for tracked majors.", source_url: "https://github.com/evidentlyai/evidently/releases", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official evidentlyai/evidently releases page publishes the 0.x release history used for tracked majors.", source_url: "https://github.com/evidentlyai/evidently/releases", source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares cryptography for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares deprecation for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares fsspec for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares nltk for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares numpy for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pandas[parquet] for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares plotly for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pydantic for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pyyaml for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares requests for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares rich for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares scikit-learn for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares scipy for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares statsmodels for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares typer for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares ujson for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares urllib3 for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares uvicorn[standard] for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares watchdog for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares httpx for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares mypy for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pillow for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pytest-asyncio for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pytest-mock for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official evidentlyai/evidently pyproject.toml at v0.7.23 declares pytest for evidently@0.7.23."
    source_url: "https://github.com/evidentlyai/evidently/blob/v0.7.23/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
