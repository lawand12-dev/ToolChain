---
schema_version: "2.0.0"
id: "tech:ragas"
record_revision: 1
kind: "library"
name: "Ragas"
aliases: ["ragas"]
summary: "Apache-2.0 Python library for evaluating RAG pipelines with metrics such as faithfulness, answer relevancy, and context recall precision."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "python", "evaluation", "rag", "llm", "testing"]
maintainer:
  name: "Ragas Contributors (Vibrant Labs)"
  type: "community"
  url: "https://github.com/vibrantlabsai/ragas"
external_ids:
  context7_id: "/vibrantlabsai/ragas"
  github_repo: "vibrantlabsai/ragas"
  pypi_package: "ragas"
  purl: "pkg:pypi/ragas"
links:
  official_site: null
  documentation: "https://vibrantlabsai.github.io/ragas/"
  repository: "https://github.com/vibrantlabsai/ragas"
  changelog: "https://github.com/vibrantlabsai/ragas/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; any judge/embedder LLM API calls are billed by that provider."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Metric library for RAG/agent evaluation, typically scoring datasets with an LLM judge and embeddings."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.4.4"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-05-14"}]
fit:
  use_when:
    - {"statement": "You need standard RAG quality metrics (faithfulness, answer/context relevancy and recall) over a labelled evaluation dataset.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a hosted tracing/observability platform rather than an offline evaluation library (use Langfuse/Braintrust).", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "LLM-judge metrics cost tokens and carry judge variance; pin judge model/settings and calibrate against human labels.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:promptfoo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Promptfoo evaluates prompts/models from config files rather than RAG-dataset metrics.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langchain", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ragas commonly evaluates LangChain-built RAG pipelines and callback traces.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Langfuse is a hosted/self-hosted tracing+evals platform alternative to a metric library.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:instructor
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:langchain
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:sentence-transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:rapidfuzz
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:llama-index
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:langfuse
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:mlflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:google-api-python-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "filesystem_read"]
  trust_notes: "Evaluation datasets and judge prompts may contain sensitive text; keep judge API keys in env vars and scrub corpora before scoring."
evidence:
  - {"id": "ev-001", "claim": "Ragas is licensed Apache-2.0 in its GitHub repository as a library for LLM/RAG evaluation metrics.", "source_url": "https://github.com/vibrantlabsai/ragas/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Ragas documentation covers metrics such as faithfulness, answer relevancy, and context precision/recall for RAG evaluation.", "source_url": "https://vibrantlabsai.github.io/ragas/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim": "Official vibrantlabsai/ragas pyproject.toml at tag v0.4.4 declares name \"ragas\" with dynamic version (no literal version or Latest marker; latest-stable not asserted).","source_url": "https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml","source_tier":"tier1_official_primary","version_scope":"0.4.4","observed_at": "2026-12-13"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/ragas/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires numpy>=1.21.0,<3.0.0."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires datasets>=4.0.0."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires tiktoken."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires pydantic>=2.0.0."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires nest-asyncio."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires typer."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires rich."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires openai>=1.0.0."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires tqdm."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires instructor."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires pillow>=10.4.0."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires networkx."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires requests."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires tenacity."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) requires langchain."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares sentence-transformers under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares transformers under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares nltk under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares rapidfuzz under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares pandas under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares llama_index under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares GitPython under extra \"all\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares langfuse>=3.2.4 under extra \"tracing\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares mlflow>=3.1.4 under extra \"tracing\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: "ragas@0.4.4 (official vibrantlabsai/ragas pyproject.toml at tag v0.4.4) declares google-api-python-client>=2.178.0 under extra \"gdrive\"."
    source_url: https://github.com/vibrantlabsai/ragas/blob/v0.4.4/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; pin the ragas wheel and judge-model settings in your eval harness.", "Metric implementations and judge prompts evolve between releases; re-baseline scores after upgrades."]
spec:
  package_ecosystem: "PyPI"
  package_name: "ragas"
  install_command: "pip install ragas"
  module_formats: ["wheel"]
  runtime_requirements: "Python; a configured judge LLM and embeddings model for most metrics"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Ragas

## Overview
Ragas is an Apache-2.0 Python library for evaluating retrieval-augmented generation systems. Given a dataset of questions with contexts, ground-truth answers, and generated answers, it computes metrics such as faithfulness, answer relevancy, context precision, and context recall — typically using an LLM judge plus embeddings — and can also evaluate agents/tool-calling traces in newer versions.

## When to use
- Offline RAG quality gates in CI over golden datasets before shipping retriever/prompt changes.
- Diagnosing whether failures come from retrieval (context recall) or generation (faithfulness).

## When to avoid
- Production tracing/observability dashboards (Langfuse/Braintrust) or config-file prompt red-teaming (Promptfoo) as the primary need.
- Evaluations with no labelled contexts/answers, where metrics have nothing to score against.

## Installation and setup
```bash
pip install ragas
```

## Configuration and usage
```python
from datasets import Dataset
from ragas import evaluate
from ragas.metrics import faithfulness, answer_relevancy

ds = Dataset.from_dict({
    "question": ["What is the rollback command?"],
    "answer": ["kubectl rollout undo deployment/api"],
    "contexts": [["Runbook: roll back with kubectl rollout undo deployment/api."]],
    "ground_truth": ["kubectl rollout undo deployment/api"],
})
result = evaluate(ds, metrics=[faithfulness, answer_relevancy])
print(result)
```

## Limitations and trade-offs
- Judge-based metrics are stochastic and model-dependent; fix judge model, prompts, and seeds for comparability.
- Metrics measure dataset representativeness as much as system quality — curate the eval set carefully.

## Security and trust
- Keep judge-provider API keys in environment variables; datasets sent to the judge leave your machine.
- Scrub secrets/PII from evaluation corpora before scoring with hosted judges.

## Version notes
- No exact latest-stable version is asserted here. Apache-2.0 licence per the official LICENSE file; pin metric/judge settings with results.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/vibrantlabsai/ragas/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation | https://vibrantlabsai.github.io/ragas/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the ragas wheel and judge-model settings in your eval harness. Metric implementations and judge prompts evolve between releases; re-baseline scores after upgrades.
