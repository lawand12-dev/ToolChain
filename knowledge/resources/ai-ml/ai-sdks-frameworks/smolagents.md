---
schema_version: 2.0.0
id: tech:smolagents
record_revision: 1
kind: library
name: smolagents
aliases:
- smolagents (Hugging Face)
summary: Hugging Face's minimal Python agent framework where agents act by writing and executing code with tools, built-in or remote sandboxes, and traceable steps.
primary_category: ai-ml
subcategory: ai-sdks-frameworks
tags:
- open-source
- llm-sdk
- python
- agent-framework
- coding-agent
maintainer:
  name: Hugging Face
  type: company
  url: https://huggingface.co
external_ids:
  pypi_package: smolagents
  purl: pkg:pypi/smolagents
  github_repo: huggingface/smolagents
  context7_id: /huggingface/smolagents
links:
  official_site: https://huggingface.co/docs/smolagents
  documentation: https://huggingface.co/docs/smolagents/index
  repository: https://github.com/huggingface/smolagents
  changelog: https://github.com/huggingface/smolagents/releases
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source library; model inference providers are billed separately.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Hugging Face; v1.26.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.26.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: '2026-05-29'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want agents whose actions are Python code snippets executed step by step, with tools as plain functions.
    evidence_ids:
    - ev-002
  - statement: You need quick experiments with managed execution, remote sandboxes, or Hugging Face model hosting.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need durable multi-agent orchestration and checkpointing; LangGraph-style graphs fit better.
    evidence_ids:
    - ev-002
  - statement: You cannot let model-generated code execute anywhere near production credentials without a hardened sandbox.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Radically small API and inspectable code actions, traded against the security burden of executing model-written code.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=1.26'
  target_version_range: null
  conditions: smolagents is a Python library installed from PyPI.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:transformers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: smolagents integrates with the Hugging Face ecosystem for models served through Inference endpoints or Transformers locally.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:ollama
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Local or OpenAI-compatible endpoints (including Ollama's OpenAI-compatible API shape via a model backend) can serve smolagents models.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: 'smolagents agents execute model-generated Python: never run the local executor with production secrets, prefer remote/sandboxed executors for untrusted tasks, and review every tool function exposed to the agent.'
evidence:
- id: ev-001
  claim: smolagents v1.26.0 is published on GitHub by Hugging Face under the Apache-2.0 License.
  source_url: https://github.com/huggingface/smolagents/releases/tag/v1.26.0
  source_tier: tier1_official_primary
  version_scope: 1.26.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Hugging Face smolagents documentation describes minimal agents that write and execute Python code as actions.
  source_url: https://huggingface.co/docs/smolagents
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the huggingface/smolagents repository is the Apache License 2.0 text.
  source_url: https://github.com/huggingface/smolagents/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 1.26.0
  observed_at: '2026-12-11'
unknowns:
- Which languages beyond Python the code-agent sandboxes support in 1.26.0 should be confirmed in the release notes before relying on non-Python tool execution.
spec:
  package_ecosystem: PyPI
  package_name: smolagents
  install_command: pip install smolagents==1.26.0
  module_formats:
  - sdist
  - wheel
  runtime_requirements: Python 3.10+; a model backend such as InferenceClientModel, OpenAIServerModel, or LiteLLMModel
  tree_shakeable: false
  typescript_types: none
  zero_dependencies: false
---


# smolagents

## Overview
smolagents is Hugging Face's Apache-2.0 Python agent library built on one idea: the agent's actions are short Python code snippets that call tools and inspect results, executed step by step in a sandbox (local, Docker, E2B, or remote). A small set of classes (`CodeAgent`, tool decorators, model backends) replaces large orchestration frameworks.

## When to use
- Rapid agent prototypes and data-analysis assistants where code-as-action beats JSON tool-call loops.
- Teams already on Hugging Face inference/models wanting agents without a heavy framework.
- Workflows needing auditable, replayable step traces of exactly what code ran.

## When to avoid
- Long-running, durable, human-in-the-loop production agents needing checkpointed state graphs.
- Any setting where unsandboxed execution of model-written code is unacceptable.

## Installation and setup
Install the pinned library:

```bash
pip install smolagents==1.26.0
```

## Configuration and usage
Define a tool as a plain Python function and run a code-writing agent against a hosted model:

```python
from smolagents import CodeAgent, InferenceClientModel, tool


@tool
def get_weather(city: str) -> str:
    """Get a one-line weather summary for a city."""
    # call your weather API here
    return f"sunny in {city}"


model = InferenceClientModel()
agent = CodeAgent(tools=[get_weather], model=model)
agent.run("What is the weather in Paris? Use the get_weather tool.")
```
Inspect the run trace afterwards; every step's generated code is recorded for review:
```python
result = agent.run("Summarize the CSV at data/sales.csv by region.")
print(result.output)
# agent.memory / logs contain each step's code and observations for audit
```

## Limitations and trade-offs
- Code execution is the product and the risk: local execution must never see production credentials or untrusted tasks.
- Model quality dominates outcomes; weak code-generation models loop or write broken snippets.
- Memory, planning, and multi-agent features are intentionally minimal compared with LangGraph/AutoGen.

## Security and trust
- Prefer sandboxed executors (Docker/E2B/remote) for anything beyond toy local experiments, with network egress restricted.
- Treat every registered tool as remotely callable code: validate arguments inside tools, not just in prompts.

## Version notes
- `v1.26.0` is the latest verified stable release as of 2026-12-11 (published 2026-05-29).
- Pin `smolagents` and your model-backend extras together; tool-calling behavior varies sharply by provider.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | smolagents v1.26.0 is published on GitHub by Hugging Face under the Apache-2.0 License. | https://github.com/huggingface/smolagents/releases/tag/v1.26.0 | 2026-12-11 |
| `ev-002` | Hugging Face smolagents documentation describes minimal agents that write and execute Python code as actions. | https://huggingface.co/docs/smolagents | 2026-12-11 |
| `ev-003` | The LICENSE file in the huggingface/smolagents repository is the Apache License 2.0 text. | https://github.com/huggingface/smolagents/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** Which languages beyond Python the code-agent sandboxes support in 1.26.0 should be confirmed in the release notes before relying on non-Python tool execution.
