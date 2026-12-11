---
schema_version: 2.0.0
id: tech:openai-agents-sdk
record_revision: 1
kind: framework
name: OpenAI Agents SDK
aliases:
- openai-agents
summary: OpenAI's lightweight Python framework for building agentic workflows with agents, tools, handoffs, guardrails, sessions, and tracing.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- agent-framework
- python
maintainer:
  name: OpenAI
  type: company
  url: https://openai.github.io/openai-agents-python
external_ids:
  pypi_package: openai-agents
  purl: pkg:pypi/openai-agents
  github_repo: openai/openai-agents-python
  context7_id: /openai/openai-agents-python
links:
  official_site: https://openai.github.io/openai-agents-python
  documentation: https://openai.github.io/openai-agents-python/quickstart/
  repository: https://github.com/openai/openai-agents-python
  changelog: https://github.com/openai/openai-agents-python/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source SDK; OpenAI API usage (or configured providers) is billed separately.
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
  note: Actively maintained by OpenAI; v0.27.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.27.0
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: '2026-12-09'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build Python agents on OpenAI models and want a small official loop with tools, handoffs, and guardrails instead of a large framework.
    evidence_ids:
    - ev-002
  - statement: You need tracing and structured agent definitions without graph-framework ceremony.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need durable, checkpointed long-running graphs with time-travel debugging; LangGraph fits better.
    evidence_ids:
    - ev-002
  - statement: Your stack is TypeScript-first; use the JS counterpart or Vercel AI SDK patterns instead.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Small, official, and fast to adopt, traded against Python-only scope, 0.x API churn, and OpenAI-centric defaults.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=0.27'
  target_version_range: null
  conditions: The OpenAI Agents SDK (Python) is installed from PyPI and used from Python code.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:openai-api
  relation: works_with
  source_version_range: '>=0.27'
  target_version_range: null
  conditions: Agents run against OpenAI models by default through the OpenAI API client.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:pydantic-ai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: PydanticAI is the alternative when typed dependency injection and validation-first design matter more.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: LangGraph is the alternative when durable graph state and checkpointing are requirements.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: 'Agents invoke tools and may execute function tools in-process: validate tool inputs, scope API keys, enable guardrails/tracing deliberately, and pin SDK and model versions together.'
evidence:
- id: ev-001
  claim: OpenAI Agents SDK v0.27.0 is published on GitHub by OpenAI under the MIT License.
  source_url: https://github.com/openai/openai-agents-python/releases/tag/v0.27.0
  source_tier: tier1_official_primary
  version_scope: 0.27.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: OpenAI Agents SDK documentation describes a lightweight multi-agent workflow framework with Agents, handoffs, guardrails, and tracing.
  source_url: https://openai.github.io/openai-agents-python/
  source_tier: tier1_official_primary
  version_scope: 0.27.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the openai/openai-agents-python repository is the MIT License text.
  source_url: https://github.com/openai/openai-agents-python/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 0.27.0
  observed_at: '2026-12-11'
unknowns:
- Default model selection when Agent.model is omitted can change across SDK releases; pin an explicit model for reproducible behavior.
spec:
  domain: agentic_workflow_orchestration
  primary_languages:
  - Python
  rendering_or_execution_model: Agent loop over model responses with tools, handoffs, guardrails, and optional tracing/sessions
  install_command: pip install openai-agents==0.27.0
  routing_model: handoffs_and_tool_dispatch
  deployment_targets:
  - python_service
  - docker
  - cloud
  built_in_capabilities:
  - agents_and_handoffs
  - function_tools
  - guardrails
  - sessions
  - tracing
  - realtime_voice_agents
  starter_cli: null
---


# OpenAI Agents SDK

## Overview
The OpenAI Agents SDK is OpenAI's MIT-licensed Python framework for agentic workflows. You define `Agent` objects with instructions and tools, run them with `Runner`, and compose multi-agent behavior through handoffs while guardrails, sessions, and built-in tracing handle safety and observability around the loop.

## When to use
- Python agent features shipped on OpenAI models today: support copilots, research assistants, and tool-using automation.
- Teams wanting an official, minimal agent loop (tools + handoffs + guardrails) rather than a drawn graph.
- Workflows benefiting from structured tracing of every model call and tool invocation.

## When to avoid
- Durable multi-day agent processes needing checkpoint persistence, interrupts, and replay.
- Non-Python or heavily provider-agnostic stacks where a different framework's abstraction fits better.

## Installation and setup
Install the pinned SDK:

```bash
pip install openai-agents==0.27.0
```

## Configuration and usage
Define an agent with a function tool and run it synchronously; pin an explicit model for reproducibility:

```python
import os

from agents import Agent, Runner, function_tool


@function_tool
def get_exchange_rate(currency: str) -> str:
    """Return a placeholder USD rate for a currency code."""
    rates = {"EUR": "1.08", "GBP": "1.27"}
    return rates.get(currency.upper(), "unknown")


agent = Agent(
    name="FX Assistant",
    instructions="Answer currency questions using the lookup tool.",
    tools=[get_exchange_rate],
)

result = Runner.run_sync(agent, "What is the USD/EUR rate right now?", )
print(result.final_output)
```
Hand off between specialized agents instead of mega-prompts:
```python
from agents import Agent

billing = Agent(name="Billing", instructions="Handle billing questions only.")
triage = Agent(
    name="Triage",
    instructions="Route billing questions to the Billing agent.",
    handoffs=[billing],
)
```

## Limitations and trade-offs
- 0.x releases evolve quickly; pin the SDK and regression-test tool schemas on every upgrade.
- Opinionated OpenAI defaults (model, tracing endpoints) need review when routing to other providers.
- Guardrails reduce risk but are not a sandbox: function tools still execute in your process.

## Security and trust
- Scope OpenAI API keys per environment, disable or review tracing payloads containing sensitive user data, and validate every function-tool argument server-side.
- Treat handoff targets and tool lists as privileged configuration changes.

## Version notes
- `v0.27.0` is the latest verified stable release as of 2026-12-11 (published 2026-12-09).
- Set `OPENAI_API_KEY` in the environment; never hard-code keys in agent definitions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenAI Agents SDK v0.27.0 is published on GitHub by OpenAI under the MIT License. | https://github.com/openai/openai-agents-python/releases/tag/v0.27.0 | 2026-12-11 |
| `ev-002` | OpenAI Agents SDK documentation describes a lightweight multi-agent workflow framework with Agents, handoffs, guardrails, and tracing. | https://openai.github.io/openai-agents-python/ | 2026-12-11 |
| `ev-003` | The LICENSE file in the openai/openai-agents-python repository is the MIT License text. | https://github.com/openai/openai-agents-python/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** Default model selection when Agent.model is omitted can change across SDK releases; pin an explicit model for reproducible behavior.
