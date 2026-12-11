---
schema_version: 2.0.0
id: tech:autogen
record_revision: 1
kind: framework
name: AutoGen
aliases:
- autogen-agentchat
- Microsoft AutoGen
summary: Microsoft multi-agent framework for conversational agent systems, with message-passing agents, tools, and model clients in Python and .NET.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- multi-agent
- agent-framework
- python
maintainer:
  name: Microsoft
  type: company
  url: https://microsoft.github.io/autogen
external_ids:
  pypi_package: autogen-agentchat
  purl: pkg:pypi/autogen-agentchat
  github_repo: microsoft/autogen
  context7_id: /microsoft/autogen
links:
  official_site: https://microsoft.github.io/autogen
  documentation: https://microsoft.github.io/autogen/stable/
  repository: https://github.com/microsoft/autogen
  changelog: https://github.com/microsoft/autogen/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed code packages; model providers are billed separately. Root LICENSE is CC-BY-4.0 for documentation content.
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
- C#
software_status:
  state: archived
  replaced_by: null
  note: GitHub repository is archived and the 0.7 line is unmaintained upstream; python-v0.7.5 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.7.5
  lts: null
  tracked_majors:
  - major: '0'
    status: maintenance
    released_at: '2025-09-30'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You maintain an existing AutoGen 0.7 application and need its preserved behavior documented honestly, archived status included.
    evidence_ids:
    - ev-002
  - statement: You are evaluating multi-agent conversational patterns and want the reference implementation's semantics.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You are starting a new long-lived agent system; prefer an actively maintained framework such as LangGraph or the OpenAI Agents SDK.
    evidence_ids:
    - ev-002
  - statement: You need security patches and upstream support; the archived repository receives neither.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Historically influential multi-agent semantics, now traded against archived upstream status and an unmaintained release line.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=0.7.5'
  target_version_range: null
  conditions: The pinned record covers the Python autogen-agentchat/autogen-ext packages.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:openai-api
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: AutoGen model clients commonly call OpenAI/Azure OpenAI chat models through autogen-ext.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: LangGraph is the actively maintained alternative for durable state-graph agent systems.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:crewai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: CrewAI is the alternative when role-based crew metaphors fit better than message-passing teams.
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
  trust_notes: 'AutoGen code-execution agents run model-generated code: use sandboxed executors, never production credentials in the agent process, and note the upstream repository is archived so vulnerabilities here are yours to carry.'
evidence:
- id: ev-001
  claim: AutoGen python-v0.7.5 is the latest published Python release train in the microsoft/autogen repository (published 2025-09-30).
  source_url: https://github.com/microsoft/autogen/releases/tag/python-v0.7.5
  source_tier: tier1_official_primary
  version_scope: 0.7.5 (Python)
  observed_at: '2026-12-11'
- id: ev-002
  claim: AutoGen documentation describes a framework for building multi-agent conversational systems with agentchat and extensible tool/model components.
  source_url: https://microsoft.github.io/autogen/
  source_tier: tier1_official_primary
  version_scope: 0.7.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE-CODE file in microsoft/autogen is the MIT License for code, while the root LICENSE file is CC-BY-4.0 for non-code content.
  source_url: https://raw.githubusercontent.com/microsoft/autogen/main/LICENSE-CODE
  source_tier: tier1_official_primary
  version_scope: 0.7.5
  observed_at: '2026-12-11'
unknowns:
- The archived microsoft/autogen repository points users toward successor agent frameworks; confirm the supported migration path before adopting 0.7.5 for new systems.
spec:
  domain: multi_agent_conversational_orchestration
  primary_languages:
  - Python
  - C#
  rendering_or_execution_model: Asynchronous message-passing agents (AssistantAgent/Team workflows) with tool calls and streaming in agentchat
  install_command: pip install autogen-agentchat==0.7.5 autogen-ext==0.7.5
  routing_model: team_message_routing
  deployment_targets:
  - python_service
  - docker
  - cloud
  built_in_capabilities:
  - assistant_agents
  - team_orchestration
  - tool_calling
  - code_execution
  - streaming_messages
  - human_in_the_loop
  starter_cli: null
---


# AutoGen

## Overview
AutoGen is Microsoft's framework for multi-agent conversational systems. Agents exchange asynchronous messages, call tools and models through client components, and can execute code in sandboxes. Important status note: the microsoft/autogen GitHub repository is archived and the 0.7 Python line is the final published train verified here, so new systems should weigh actively maintained alternatives. Code packages are MIT-licensed (`LICENSE-CODE`), while the repository root `LICENSE` is CC-BY-4.0 for non-code content such as documentation.

## When to use
- Maintaining or understanding existing AutoGen 0.7 deployments, including their message and team semantics.
- Comparing multi-agent orchestration models before committing a new system to a maintained framework.
- Prototyping conversational agent decompositions where AutoGen's vocabulary (teams, handoff, termination) helps design.

## When to avoid
- New production agent systems expected to live for years; archived upstream means no fixes and no upgrades.
- Regulated workloads where unmaintained dependencies fail supply-chain policy.

## Installation and setup
Install the pinned final Python packages (code is MIT-licensed; see Version notes):

```bash
pip install autogen-agentchat==0.7.5 autogen-ext==0.7.5
```

## Configuration and usage
A single assistant agent with an OpenAI model client and streaming console output (agentchat API):

```python
import asyncio
import os

from autogen_agentchat.agents import AssistantAgent
from autogen_agentchat.ui import Console
from autogen_ext.models.openai import OpenAIChatCompletionClient


async def main() -> None:
    client = OpenAIChatCompletionClient(model="gpt-4.1", api_key=os.environ["OPENAI_API_KEY"])
    agent = AssistantAgent(name="assistant", model_client=client)
    await Console(agent.run_stream(task="Write a haiku about durable queues."))


if __name__ == "__main__":
    asyncio.run(main())
```
Compose agents into a team when the task decomposes across roles:
```python
from autogen_agentchat.teams import RoundRobinGroupChat

# team = RoundRobinGroupChat([researcher, writer], termination_condition=...)
# await Console(team.run_stream(task="Research and draft a one-page brief."))
```

## Limitations and trade-offs
- Archived upstream: no security fixes, dependency updates, or migration support from Microsoft in this repository.
- The 0.7 agentchat architecture differs sharply from pre-0.4 AutoGen; old tutorials and snippets often do not run.
- Code execution and tool use expand the trusted-code surface of any host process.

## Security and trust
- Run code-execution tools only in sandboxed containers with no production credentials or network egress.
- License hygiene: code is MIT (`LICENSE-CODE`), but root `LICENSE` is CC-BY-4.0; do not redistribute documentation assets as if they were MIT code.

## Version notes
- `python-v0.7.5` is the latest published Python release train verified on 2026-12-11 (published 2025-09-30); the GitHub repository is archived.
- Model names above are examples from the 0.7 era; substitute your provider's current model identifier.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AutoGen python-v0.7.5 is the latest published Python release train in the microsoft/autogen repository (published 2025-09-30). | https://github.com/microsoft/autogen/releases/tag/python-v0.7.5 | 2026-12-11 |
| `ev-002` | AutoGen documentation describes a framework for building multi-agent conversational systems with agentchat and extensible tool/model components. | https://microsoft.github.io/autogen/ | 2026-12-11 |
| `ev-003` | The LICENSE-CODE file in microsoft/autogen is the MIT License for code, while the root LICENSE file is CC-BY-4.0 for non-code content. | https://raw.githubusercontent.com/microsoft/autogen/main/LICENSE-CODE | 2026-12-11 |

**Unknowns:** The archived microsoft/autogen repository points users toward successor agent frameworks; confirm the supported migration path before adopting 0.7.5 for new systems.
