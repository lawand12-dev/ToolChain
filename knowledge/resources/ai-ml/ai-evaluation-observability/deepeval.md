---
schema_version: "2.0.0"
id: "tech:deepeval"
record_revision: 1
kind: "library"
name: "DeepEval"
aliases: []
summary: "Apache-2.0 Python LLM evaluation framework providing pytest-style tests, metrics, and synthetic data generation for LLM apps."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "python", "evaluation", "testing", "llm", "observability"]
maintainer:
  name: "Confident AI"
  type: "company"
  url: "https://www.confident-ai.com"
external_ids:
  context7_id: "/confident-ai/deepeval"
  github_repo: "confident-ai/deepeval"
  pypi_package: "deepeval"
  purl: "pkg:pypi/deepeval"
links:
  official_site: "https://www.confident-ai.com"
  documentation: "https://deepeval.com/docs"
  repository: "https://github.com/confident-ai/deepeval"
  changelog: "https://github.com/confident-ai/deepeval/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to run locally; the Confident AI hosted platform is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pytest-style LLM/unit evaluation framework from the Confident AI team; optional hosted dashboard via Confident AI."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.3.7"
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2026-05-08"}]
  lts: null
fit:
  use_when:
    - {"statement": "You want LLM app quality checks as pytest-style tests in CI (faithfulness, relevancy, hallucination metrics).", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need synthetic test-data generation and metric-based regression gates for RAG/chat features.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need tracing/observability of production runs; use a tracing platform instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your policy forbids sending evaluation data/prompts to external judge-model APIs without controls.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Rich LLM-specific metrics in CI trade against judge-LLM cost/variance and careful threshold calibration.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:confident-ai", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "DeepEval results can be sent to the Confident AI hosted evaluation platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ragas", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "RAG-focused evaluation alternative to DeepEval's broader pytest-style metrics.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:codex
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pyfiglet
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyperclip
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:questionary
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:textual
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_outbound", "filesystem_read"]
  trust_notes: "Judge-model API keys stay in your environment; review what test-case content is sent to external judges or the hosted platform."
evidence:
  - {"id": "ev-001", "claim": "The confident-ai/deepeval repository is Apache-2.0 licensed and presents DeepEval for LLM evaluation.", "source_url": "https://github.com/confident-ai/deepeval", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "DeepEval documentation covers LLMTestCase, metrics, and running evaluations with pytest.", "source_url": "https://deepeval.com/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms deepeval latest stable version 4.3.7 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/deepeval/json","source_tier":"tier2_registry_advisory","version_scope":"4.3.7","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/deepeval/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/deepeval/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: aiohttp (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:click for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: click<8.4.0,>=8.0.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: grpcio<2.0.0,>=1.67.1 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: jinja2 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:nest-asyncio for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: nest_asyncio (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: openai (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:codex for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: openai-codex; extra == "codex" or extra == "red-team-harnesses" (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pydantic<3.0.0,>=2.11.7 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pydantic-settings<3.0.0,>=2.10.1 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pyfiglet for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pyfiglet (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyperclip for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pyperclip<2.0,>=1.8; extra == "inspect" (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pytest (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pytest-asyncio (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pytest-xdist (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: python-dotenv<2.0.0,>=1.1.1 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: pyyaml>=6.0.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:questionary for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: questionary<3.0.0,>=2.0.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: requests<3.0.0,>=2.31.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: rich<15.0.0,>=13.6.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: setuptools (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: tabulate<0.10.0,>=0.9.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: tenacity<=10.0.0,>=8.0.0 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:textual for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: textual<2.0,>=0.80; extra == "inspect" (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: tqdm<5.0.0,>=4.66.1 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:deepeval: PyPI requires_dist of deepeval@4.3.7: typer<1.0.0,>=0.9 (source: https://pypi.org/pypi/deepeval/json).'
    source_url: https://pypi.org/pypi/deepeval/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Metric implementations and judge-model defaults change across releases; pin deepeval and re-baseline thresholds on upgrade."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "deepeval"
  install_command: "pip install deepeval"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with an LLM judge provider configured (API key) for metric evaluation"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# DeepEval

## Overview
DeepEval is an open-source LLM evaluation framework that treats LLM outputs like unit tests: LLMTestCase objects carry input/reference/actual output, metrics score faithfulness, answer relevancy, hallucination and more, and pytest runs the suite in CI. It also generates synthetic test cases, and results can optionally stream to the companion Confident AI platform.

## When to use
- You want LLM app quality checks as pytest-style tests in CI (faithfulness, relevancy, hallucination metrics).
- You need synthetic test-data generation and metric-based regression gates for RAG/chat features.

## When to avoid
- You only need tracing/observability of production runs; use a tracing platform instead.
- Your policy forbids sending evaluation data/prompts to external judge-model APIs without controls.

## Installation and setup
Install the PyPI wheel and configure a judge model via environment variables:
```bash
pip install deepeval
```

## Configuration and usage
Score one RAG test case with a metric:
```python
from deepeval.test_case import LLMTestCase
from deepeval.metrics import FaithfulnessMetric

case = LLMTestCase(input="What does the refund policy say?", actual_output="Refunds within 30 days.", retrieval_context=["Refunds are accepted within 30 days."])
metric = FaithfulnessMetric(threshold=0.7)
metric.measure(case)
print(metric.score)
```

## Limitations and trade-offs
- LLM-as-judge metrics cost tokens and vary by judge model; calibrate thresholds on your own golden set.
- Synthetic-data and hosted-dashboard features add accounts/keys beyond the local library.

## Security and trust
- Keep judge API keys in CI secrets; test cases may contain prompts/documents — review before sending to external judges.
- Pin deepeval and judge-model versions so scores stay comparable across runs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin deepeval with judge model and thresholds, and re-baseline on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DeepEval repository | https://github.com/confident-ai/deepeval | 2026-12-11 |
| `ev-002` | DeepEval documentation | https://deepeval.com/docs | 2026-12-11 |

**Unknowns:** Metric implementations and judge-model defaults change across releases; pin deepeval and re-baseline thresholds on upgrade. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
