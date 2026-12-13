---
schema_version: "2.0.0"
id: "tech:guardrails"
record_revision: 1
kind: "library"
name: "Guardrails AI"
aliases: ["Guardrails", "guardrails-ai"]
summary: "Python library for adding structured validation and guardrails to LLM outputs, with reusable validators for format, PII, and content checks."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "python", "llm", "security", "llm-sdk"]
maintainer:
  name: "Guardrails AI"
  type: "company"
  url: "https://www.guardrailsai.com"
external_ids:
  github_repo: "guardrails-ai/guardrails"
  pypi_package: "guardrails-ai"
  purl: "pkg:pypi/guardrails-ai"
links:
  official_site: "https://www.guardrailsai.com"
  documentation: "https://www.guardrailsai.com/docs"
  repository: "https://github.com/guardrails-ai/guardrails"
  changelog: "https://github.com/guardrails-ai/guardrails/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library; validators/Hub offerings and LLM API costs are separate where applicable."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runtime output-validation library (Guard with validators, re-ask/correct flows) for Python LLM applications."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.11.0"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-03-13"}]
fit:
  use_when:
    - {"statement": "You need programmatic validation of LLM outputs (schema shape, PII, banned content) inside your Python service.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want guardrail checks that can correct, reject, or re-ask the model instead of only logging failures.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your gates are purely offline evaluation/scoring of datasets, where an eval tool fits better.", "evidence_ids": ["ev-001"]}
    - {"statement": "You are building a multi-turn dialog-policy guardrail system (compare NeMo Guardrails-style runtimes).", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "In-process validation and correction flows trade against validator coverage and API churn across major versions.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:promptfoo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Guardrails enforces checks at runtime in Python; Promptfoo focuses on offline/CI evaluation and red-teaming.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langchain", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Guardrails validators can wrap outputs produced by LangChain chains used in Python apps.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:faiss
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:faker
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:jsonref
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:litellm
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:llama-index
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:mlflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pypdfium2
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:sqlglot
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Validators may call external services/models for checks; review each validator's data flow, pin the guardrails version, and never let validator errors silently pass sensitive output."
evidence:
  - {"id": "ev-001", "claim": "Guardrails AI repository is MIT-licensed and describes adding guardrails and validation to LLM outputs in Python.", "source_url": "https://github.com/guardrails-ai/guardrails", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Guardrails AI documentation describes Guards, validators, and correction/re-ask flows for LLM outputs.", "source_url": "https://www.guardrailsai.com/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms guardrails-ai latest stable version 0.11.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/guardrails-ai/json","source_tier":"tier2_registry_advisory","version_scope":"0.11.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/guardrails-ai/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: anthropic<1.0.0,>=0.7.2; extra == "anthropic" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: click<9.0.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:faiss for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: faiss-cpu<2.0.0,>=1.7.4; extra == "vectordb" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:faker for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: faker<38.0.0,>=25.2.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:jsonref for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: jsonref<2.0.0,>=1.0.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: jsonschema[format-nongpl]<5.0.0,>=4.18.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:litellm for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: litellm<2.0.0,>=1.82.5 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:llama-index for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: llama-index<1.0.0,>=0.14.22; extra == "llama" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: lxml<7.0.0,>=5.0.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:mlflow for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: mlflow<4.0.0,>=3.0.0; extra == "databricks" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: numpy<3.0,>=1.25; extra == "vectordb" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: openai<3.0.0,>=2.0.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pydantic<3.0,>=2.4.2 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pyjwt<3.0.0,>=2.4.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pypdfium2 for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pypdfium2>=4.23.1; extra == "dev" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pytest>=7.4.3; extra == "dev" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pytest-asyncio>=1.4.0; extra == "dev" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pytest-cov>=7.1.0; extra == "dev" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: pytest-mock>=3.12.0; extra == "dev" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: python-dateutil<3.0.0,>=2.8.2 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: requests<3.0.0,>=2.31.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: rich<15.0.0,>=13.6.0 (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: ruff>=0.15.17; extra == "dev" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: sqlalchemy<3.0.0,>=2.0.0; extra == "sql" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:sqlglot for tech:guardrails: PyPI requires_dist of guardrails-ai@0.11.0: sqlglot<20.0.0,>=19.0.3; extra == "sql" (source: https://pypi.org/pypi/guardrails-ai/json).'
    source_url: https://pypi.org/pypi/guardrails-ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Guard API and validator names changed across major versions; pin the release and confirm the current Guard construction API."
  - "Third-party Hub validators have their own licences and maintenance status and were not asserted here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "guardrails-ai"
  install_command: "pip install guardrails-ai"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python application calling your LLM providers; validator extras may add network/model dependencies"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Guardrails AI

## Overview
Guardrails AI is a Python library for validating structured LLM output at runtime. You compose a Guard from validators (format/shape checks, PII detection, content restrictions, and more), parse model output through it, and configure whether failures trigger re-asking, correction, or rejection.

## When to use
- Enforcing output contracts (JSON schema shape, required fields, banned content) before data reaches users or downstream systems.
- Adding PII/content checks as reusable validators inside a Python LLM service.

## When to avoid
- Offline benchmark/eval reporting, which belongs in an evaluation harness rather than a runtime guard.
- Non-Python stacks or dialog-policy guardrails better matched by a dedicated runtime.

## Installation and setup
Install the Python package and add validators your deployment needs:
```bash
pip install guardrails-ai
```

## Configuration and usage
Validate model output with a Guard (confirm the current construction API for your pinned major version):
```python
from guardrails import Guard

# Placeholder spec: use the pinned version's documented API to attach validators.
guard = Guard()
result = guard.parse('{"status": "ok", "count": 3}')
print(result.validation_passed)
```

## Limitations and trade-offs
- Guardrails are only as strong as your validators; novel failure modes need new checks and evals.
- Major-version API churn (Guard construction, validator imports) requires pinning and migration testing.

## Security and trust
- Audit every validator for external calls; some checks send output text to third-party services or models.
- Fail closed for regulated content: route validation errors to rejection/logging instead of passing raw output through.

## Version notes
- Releases are versioned on GitHub/PyPI; pin guardrails-ai and re-check the Guard/validator API for that major version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Guardrails AI GitHub repository | https://github.com/guardrails-ai/guardrails | 2026-12-11 |
| `ev-002` | Guardrails AI documentation | https://www.guardrailsai.com/docs | 2026-12-11 |

**Unknowns:** Guard API and validator names changed across major versions; pin the release and confirm the current Guard construction API. Third-party Hub validators have their own licences and maintenance status and were not asserted here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
