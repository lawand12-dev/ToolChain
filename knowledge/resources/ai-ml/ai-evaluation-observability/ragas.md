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
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "filesystem_read"]
  trust_notes: "Evaluation datasets and judge prompts may contain sensitive text; keep judge API keys in env vars and scrub corpora before scoring."
evidence:
  - {"id": "ev-001", "claim": "Ragas is licensed Apache-2.0 in its GitHub repository as a library for LLM/RAG evaluation metrics.", "source_url": "https://github.com/vibrantlabsai/ragas/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Ragas documentation covers metrics such as faithfulness, answer relevancy, and context precision/recall for RAG evaluation.", "source_url": "https://vibrantlabsai.github.io/ragas/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms ragas latest stable version 0.4.4 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ragas/json","source_tier":"tier2_registry_advisory","version_scope":"0.4.4","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/ragas/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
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
