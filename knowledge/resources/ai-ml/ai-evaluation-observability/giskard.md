---
schema_version: "2.0.0"
id: "tech:giskard"
record_revision: 2
kind: "library"
name: "Giskard"
aliases: []
summary: "Apache-2.0 Python testing framework for ML and LLM systems to scan, evaluate, and inspect models for quality issues."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "python", "testing", "evaluation", "security", "llm"]
maintainer:
  name: "Giskard"
  type: "company"
  url: "https://www.giskard.ai"
external_ids:
  github_repo: "Giskard-AI/giskard"
  pypi_package: "giskard"
  purl: "pkg:pypi/giskard"
links:
  official_site: "https://www.giskard.ai"
  documentation: "https://docs.giskard.ai"
  repository: "https://github.com/Giskard-AI/giskard"
  changelog: "https://github.com/Giskard-AI/giskard/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; Giskard's hosted offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "ML/LLM model-testing framework (scans and LLM evaluation suites); pin the major version, APIs changed across majors."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-04-11'
    - major: '1'
      status: eol
      released_at: '2022-06-09'
      snapshot_path: "knowledge/versions/tech-giskard/1.md"
      migration_url: "https://pypi.org/pypi/giskard/json"
    - major: '2'
      status: unknown
      released_at: '2023-11-06'
    - major: '3'
      status: current
      released_at: '2026-08-26'
fit:
  use_when:
    - {"statement": "You need systematic ML model testing (bias, robustness, data issues) beyond accuracy metrics.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want LLM scanning/evaluation suites to probe prompt injection, hallucination, and output quality.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need lightweight RAG metric scores in pytest; DeepEval/Ragas are narrower fits.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot pin and re-test against a scan-heavy framework whose APIs evolve between majors.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Broad ML+LLM vulnerability scanning trades against heavier test runs and major-version API churn.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:promptfoo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LLM evaluation/red-teaming alternative with a CLI-first workflow.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Classic ML models under Giskard scans are often scikit-learn estimators.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Giskard README states Giskard requires Python 3.12+."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Scans execute your model and data locally; pin giskard and review any generated test data before production use."
evidence:
  - {"id": "ev-001", "claim": "The Giskard-AI/giskard repository is Apache-2.0 licensed and presents Giskard for ML/LLM testing.", "source_url": "https://github.com/Giskard-AI/giskard", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Giskard documentation covers scanning ML models and evaluating LLM systems with tests.", "source_url": "https://docs.giskard.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official Giskard-AI/giskard-oss release v3.0.1 confirms version 3.0.1 exists as a published GitHub release; giskard-oss is the canonical repository reached from Giskard-AI/giskard.", source_url: "https://github.com/Giskard-AI/giskard-oss/releases/tag/v3.0.1", source_tier: "tier1_official_primary", version_scope: "3.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Giskard-AI/giskard-oss releases page publishes the 3.x release history used for tracked majors; giskard-oss is the canonical repository reached from Giskard-AI/giskard."
    source_url: "https://github.com/Giskard-AI/giskard-oss/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Giskard-AI/giskard-oss releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/Giskard-AI/giskard-oss/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Giskard README install section states Giskard requires Python 3.12+."
    source_url: "https://raw.githubusercontent.com/Giskard-AI/giskard/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Scan/evaluate APIs differ across major versions; pin the exact major and follow its docs rather than mixing versions."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "giskard"
  install_command: "pip install giskard"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with ML/LLM dependencies for the models under test; pin per major version"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Giskard

## Overview
Giskard is an open-source testing framework for ML and LLM systems: it scans tabular ML models for issues such as bias and robustness problems, and provides LLM evaluation suites probing quality and failure modes. Teams use it as the model-QA layer before deployment, complementing narrower LLM metric libraries.

## When to use
- You need systematic ML model testing (bias, robustness, data issues) beyond accuracy metrics.
- You want LLM scanning/evaluation suites to probe prompt injection, hallucination, and output quality.

## When to avoid
- You only need lightweight RAG metric scores in pytest; DeepEval/Ragas are narrower fits.
- You cannot pin and re-test against a scan-heavy framework whose APIs evolve between majors.

## Installation and setup
Install the PyPI wheel for the major version you intend to standardize on:
```bash
pip install giskard
```

## Configuration and usage
Classic scan workflow (pin to your major version's documented API):
```python
import giskard

# v1-style API; follow the pinned major version docs for current calls
results = giskard.scan(model, dataset)
print(results)
```

## Limitations and trade-offs
- Scan suites can be compute-heavy; scope them to release gates rather than every commit if needed.
- APIs shifted across majors (tabular scan vs LLM suites), so upgrades require re-testing your harness.

## Security and trust
- Run scans in your own environment; test data and prompts stay local unless you configure otherwise.
- Pin giskard and model artifacts together; a scan of one artifact certifies nothing about another.

## Version notes
- Releases are versioned on GitHub/PyPI; pin the exact giskard major and rebuild test harnesses against its docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Giskard repository | https://github.com/Giskard-AI/giskard | 2026-12-11 |
| `ev-002` | Giskard documentation | https://docs.giskard.ai | 2026-12-11 |

**Unknowns:** Scan/evaluate APIs differ across major versions; pin the exact major and follow its docs rather than mixing versions. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
