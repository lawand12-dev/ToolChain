---
schema_version: "2.0.0"
id: "tech:dspy"
record_revision: 2
kind: "library"
name: "DSPy"
aliases:
  - "dspy"
  - "DSPy (Stanford)"
summary: "Stanford Python framework programming LLMs with typed signatures and optimizers that compile prompts/weights against metrics."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags:
  - "open-source"
  - "python"
  - "llm-sdk"
  - "agent-framework"
  - "evaluation"
maintainer:
  name: "Stanford NLP Future Data Systems"
  type: "community"
  url: "https://dspy.ai"
external_ids:
  github_repo: "stanfordnlp/dspy"
  pypi_package: "dspy"
  purl: "pkg:pypi/dspy"
  context7_id: "/stanfordnlp/dspy"
links:
  official_site: "https://dspy.ai"
  documentation: "https://dspy.ai/learn"
  repository: "https://github.com/stanfordnlp/dspy"
  changelog: "https://github.com/stanfordnlp/dspy/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed PyPI library; underlying model inference is billed by your chosen provider or self-hosted."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "3.x line current (3.5.0 on PyPI); signatures/modules/optimizers evolve with research releases."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.5.0"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want to declare typed signatures and let optimizers tune prompts or weights against a metric."
      evidence_ids:
        - "ev-002"
    - statement: "You need model/provider portability behind one Python API with LM adapters for hosted and local models."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need durable multi-agent graph execution with checkpointing (use LangGraph) or TS-native agents."
      evidence_ids:
        - "ev-002"
    - statement: "Your team will not write evaluation metrics; DSPy optimizers need a measurable target."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Optimizer runs spend model calls upfront to buy inference quality; budget tuning like training."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:llama-index"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "DSPy modules can sit atop LlamaIndex retrievers for RAG signatures."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:langgraph"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "LangGraph models stateful agent graphs; DSPy models programs as signatures plus optimizers."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:transformers"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Local HF models can back DSPy LMs for fine-tuned/compiled programs."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
security:
  execution_model: "mixed"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "llm_provider_api_keys"
    - "outbound_https"
  trust_notes: "Optimizer datasets become prompts sent to providers; scrub PII and cap optimization budgets/keys."
evidence:
  - id: "ev-001"
    claim: "PyPI dspy package carries the full MIT license text (Stanford Future Data Systems)."
    source_url: "https://pypi.org/project/dspy/"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official DSPy docs describe signatures, modules, LM adapters, and optimizers for compiling programs."
    source_url: "https://dspy.ai"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "GitHub repository stanfordnlp/dspy is the official DSPy source tree."
    source_url: "https://github.com/stanfordnlp/dspy"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page lists the DSPy release train including the current 3.x line."
    source_url: "https://github.com/stanfordnlp/dspy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official dspy package manifest lists regex>=2023.10.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dspy package manifest lists orjson>=3.9.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dspy package manifest lists tqdm>=4.66.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official dspy package manifest lists requests>=2.31.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official dspy package manifest lists pydantic>=2.11.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official dspy package manifest lists pyyaml>=6.0.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official dspy package manifest lists jsonschema>=4.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official dspy package manifest lists anyio as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official dspy package manifest lists cachetools>=5.5.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official dspy package manifest lists cloudpickle>=3.1.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official dspy package manifest lists openai>=1.66.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official dspy package manifest lists anthropic>=0.18.0,<1.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official dspy package manifest lists mcp as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official dspy package manifest lists numpy>=1.26.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official dspy package manifest lists tenacity>=8.2.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official dspy package manifest lists pytest>=6.2.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official dspy package manifest lists pytest-mock>=3.12.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official dspy package manifest lists pytest-asyncio>=0.26.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official dspy package manifest lists pytest-xdist>=3.5.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official dspy package manifest lists ruff>=0.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official dspy package manifest lists virtualenv>=21.14.12 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official dspy package manifest lists pillow>=10.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official dspy package manifest lists build>=1.0.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official dspy package manifest lists datasets>=2.14.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/stanfordnlp/dspy/3.5.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Optimizer quality is metric-sensitive; hold out a dev set that matches production traffic before trusting gains."
spec:
  package_ecosystem: "pypi"
  package_name: "dspy"
  install_command: "pip install \"dspy==3.5.0\""
  module_formats:
    - "wheel"
    - "sdist"
  runtime_requirements: "Python >=3.10 (see package metadata); provider SDKs installed per LM adapter"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# DSPy

## Overview
DSPy is Stanford's Python framework for programming LLM systems by declaration: write typed `Signature`s (inputs/outputs) and compose them into modules, then let optimizers (prompt/demo search, potentially weight fine-tuning) compile the program against a metric. It abstracts providers through LM adapters (hosted APIs and local models), making the same program portable across backends.

## When to use
- Quality-critical pipelines (QA, extraction, classification) where you can define an eval metric and let optimizers search.
- Research-grade prompt engineering that must survive model swaps.

## When to avoid
- Durable multi-agent orchestration with checkpointed graphs (LangGraph) or pure TypeScript stacks.
- Tasks with no measurable metric: there is nothing for optimizers to climb.

## Installation and setup
```bash
pip install "dspy==3.5.0"
```

## Configuration and usage
```python
import dspy

lm = dspy.LM(model="openai/gpt-4o-mini", max_tokens=1000)
dspy.configure(lm=lm)


class QA(dspy.Signature):
    """Answer questions concisely."""

    question: str
    answer: str


qa = dspy.Predict(QA)
result = qa(question="What is the capital of France?")
print(result.answer)
```

Wrap `Predict` modules in a `dspy.Module`, supply train/dev sets, and run an optimizer (for example BootstrapFewShot) to compile better prompts.

## Limitations and trade-offs
- Optimization spends real model calls; treat tuning runs as training jobs with budgets.
- Signature field names leak into prompts, so naming is API design.
- Weight-tuning paths add fine-tuning infrastructure complexity for most teams.

## Security and trust
- Datasets used by optimizers are sent to model providers; scrub secrets/PII first.
- Scope provider keys to optimization jobs and rotate after tuning campaigns.

## Version notes
- `3.5.0` is the latest verified stable release (verified 2026-12-11 via PyPI).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license, version 3.5.0 | PyPI project page | 2026-12-11 |
| `ev-002` | Signatures, modules, optimizers | dspy.ai docs | 2026-12-11 |
| `ev-003` | Official source repository | GitHub stanfordnlp/dspy | 2026-12-11 |
| `ev-004` | 3.x release train | GitHub releases | 2026-12-11 |

**Unknowns:** Optimizer quality is metric-sensitive; hold out a dev set that matches production traffic before trusting gains.
