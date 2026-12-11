---
schema_version: "2.0.0"
id: "tech:crewai"
record_revision: 1
kind: "framework"
name: "CrewAI"
aliases: ["crewai", "CrewAI framework"]
summary: "Python multi-agent framework by CrewAI Inc. for orchestrating role-playing autonomous agents as crews and flows with tool calling and task delegation."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source", "python", "multi-agent", "agent-framework", "cli-first"]
maintainer:
  name: "CrewAI Inc."
  type: "company"
  url: "https://crewai.com"
external_ids:
  github_repo: "crewAIInc/crewAI"
  purl: "pkg:pypi/crewai"
  pypi_package: "crewai"
  context7_id: "/crewaiinc/crewai"
links:
  official_site: "https://crewai.com"
  documentation: "https://docs.crewai.com/"
  repository: "https://github.com/crewAIInc/crewAI"
  changelog: "https://github.com/crewAIInc/crewAI/releases"
  security_advisories: "https://github.com/crewAIInc/crewAI/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; CrewAI Enterprise platform and hosted tooling are separate paid offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with frequent patch releases; v1.15.51 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.15.51"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need role-based multi-agent collaboration with defined agents, tasks, tools, and sequential or hierarchical crews in Python."
      evidence_ids: ["ev-002"]
    - statement: "You want a batteries-included agent framework with a CLI scaffolding workflow (`crewai create crew`) instead of hand-rolling orchestration loops."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a durable, resumable state machine with checkpointed human-in-the-loop interrupts, which graph-based frameworks model more explicitly."
      evidence_ids: ["ev-002"]
    - statement: "Your application cannot install Python dependencies or requires strongly typed, contract-validated agent I/O as the primary guarantee."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "High-level Crew abstraction speeds prototyping of multi-agent workflows, at the cost of framework-managed execution semantics that are harder to inspect than explicit graph nodes."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:langgraph"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "CrewAI models role-based crews and flows; LangGraph models stateful graphs with durable checkpoints and interrupts."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openai-api"
    relation: "integrates_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "CrewAI agents call LLM providers such as OpenAI through LiteLLM-compatible model configuration and API keys."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "env_api_keys", "tool_execution"]
  trust_notes: "Agent tools can execute code, browse, and call APIs with your credentials; allowlist tools per agent, sandbox tool execution, and never expose agent shells to untrusted prompts."
evidence:
  - id: "ev-001"
    claim: "CrewAI 1.15.51 is published by CrewAI Inc. on GitHub under the MIT License."
    source_url: "https://github.com/crewAIInc/crewAI/releases/tag/1.15.51"
    source_tier: "tier1_official_primary"
    version_scope: "1.15.51"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CrewAI documentation describes building collaborative agents, crews, and flows with role-based Agent, Task, and Crew composition."
    source_url: "https://docs.crewai.com/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Enterprise platform pricing and hosted deployment limits are not captured here and change per vendor plan."
spec:
  domain: "multi_agent_orchestration"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Role-based agents composed into crews and flows with tool calling, task delegation, and sequential or hierarchical process execution"
  install_command: "pip install crewai==1.15.51"
  routing_model: null
  deployment_targets: ["local", "ci", "cloud"]
  built_in_capabilities: ["role_based_agents", "crews", "flows", "tool_calling", "task_delegation"]
  starter_cli: "crewai create crew"
---

# CrewAI

## Overview
CrewAI is CrewAI Inc.'s MIT-licensed Python framework for orchestrating multiple autonomous AI agents. Agents are defined by role, goal, and backstory, given tools, and assigned tasks; a `Crew` runs them sequentially or hierarchically, and Flows add event-driven process structure around crews. It targets teams that want multi-agent collaboration without hand-writing agent loops.

## When to use
- Multi-agent workflows where distinct roles (researcher, writer, reviewer) hand off structured tasks to each other.
- Rapid prototyping and production Python services that need tool calling, task delegation, and a CLI scaffolder.

## When to avoid
- Durable, checkpointed agent graphs requiring explicit node/edge state machines and human interrupts (consider LangGraph).
- Non-Python stacks or systems where typed I/O contracts must be compiler-enforced rather than prompt-enforced.

## Installation and setup
```bash
pip install crewai==1.15.51
crewai create crew my_crew
```

Set provider credentials in the environment CrewAI reads, for example `OPENAI_API_KEY` for OpenAI models.

## Configuration and usage
Compose agents, tasks, and a crew in Python:

```python
import os

from crewai import Agent, Crew, Task

os.environ["OPENAI_API_KEY"] = os.environ["OPENAI_API_KEY"]  # set in your shell/secret manager

researcher = Agent(
    role="Senior Researcher",
    goal="Find accurate, sourced facts about the topic",
    backstory="You are a meticulous researcher who cites sources.",
)

write_task = Task(
    description="Write a short summary about {topic}.",
    expected_output="A concise summary with sources.",
    agent=researcher,
)

crew = Crew(agents=[researcher], tasks=[write_task], verbose=True)
result = crew.kickoff(inputs={"topic": "CrewAI releases"})
```

## Limitations and trade-offs
- Fast-moving 1.x patch cadence: pin exact versions and re-run agent evals after upgrades, because prompts, tool defaults, and delegation behavior change between releases.
- Crew-level abstraction hides execution detail; complex error recovery is easier to express in explicit graph frameworks.
- Output quality depends heavily on model choice and tool permissions configured per agent.

## Security and trust
- Treat every tool an agent can call as remote code execution surface: grant least-privilege tools, sandbox shell/file tools, and keep API keys in env vars or a secret manager, never in source.
- Untrusted web/user content fed to agents can prompt-inject tool calls; validate task inputs and require confirmation for irreversible actions.

## Version notes
- `1.15.51` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-08).
- The GitHub tag has no `v` prefix (`1.15.51`); pin the PyPI package to the same version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `1.15.51` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Agents, crews, flows, and tool composition | docs.crewai.com | 2026-12-11 |

**Unknowns:** CrewAI Enterprise pricing, seat limits, and hosted runner quotas are vendor-plan dependent and not verified here.
