---
schema_version: "2.0.0"
id: tech:mcp-agent
record_revision: 2
kind: framework
name: mcp-agent
aliases:
- lastmile-ai/mcp-agent
summary: Python framework for building MCP-powered agents by composing servers, tools, and LLM workflows over the Model Context Protocol.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- mcp
- agent-framework
- llm-sdk
maintainer:
  name: LastMile AI
  type: company
  url: https://github.com/lastmile-ai
external_ids:
  github_repo: lastmile-ai/mcp-agent
  pypi_package: mcp-agent
links:
  official_site: null
  documentation: https://lastmile-ai.github.io/mcp-agent/
  repository: https://github.com/lastmile-ai/mcp-agent
  changelog: https://github.com/lastmile-ai/mcp-agent/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed open-source framework is free to run locally with your own LLM provider keys.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Python MCP agent framework from LastMile AI; exact latest version was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.2.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-12-24"
fit:
  use_when:
  - statement: You are building Python agents whose tools and context come from MCP servers.
    evidence_ids:
    - ev-002
  - statement: You need a framework that composes MCP clients and servers into LLM workflows in code.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your stack is Java or Go first, where a JVM or Go framework avoids a Python service boundary.
    evidence_ids:
    - ev-002
  - statement: You only need to call one hosted MCP server, with no agent loop or server composition to build.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: MCP-centred design simplifies tool reuse across clients, at the cost of adopting its server and workflow abstractions.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build tool-using LLM agents; mcp-agent centres MCP servers and clients, while the OpenAI Agents SDK centres provider agent loops.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:mcp"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "mcp-agent builds agents over MCP and fully implements MCP per its README; tech:mcp is the MCP Python SDK it builds on."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "mcp-agent requires Python >=3.10 per its pyproject.toml."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - mcp_server_credentials
  trust_notes: MCP servers your agent connects to can act with their credentials; allowlist servers, scope their tokens, and review tool calls before writes.
evidence:
- id: ev-001
  claim: lastmile-ai/mcp-agent is licensed under Apache-2.0 and provides the mcp-agent Python framework.
  source_url: https://github.com/lastmile-ai/mcp-agent/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official mcp-agent repository and documentation describe a framework for building agents over MCP servers and tools.
  source_url: https://github.com/lastmile-ai/mcp-agent
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official lastmile-ai/mcp-agent release v0.2.6 confirms latest stable version 0.2.6."
  source_url: "https://github.com/lastmile-ai/mcp-agent/releases/tag/v0.2.6"
  source_tier: "tier1_official_primary"
  version_scope: "0.2.6"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official mcp-agent README describes a framework to build effective agents using Model Context Protocol and fully implements MCP server connection lifecycle."
  source_url: "https://github.com/lastmile-ai/mcp-agent/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official mcp-agent pyproject.toml sets requires-python >=3.10."
  source_url: "https://github.com/lastmile-ai/mcp-agent/blob/main/pyproject.toml"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
unknowns:
- Hosted LastMile services, if any, and their pricing were not pinned here.
spec:
  domain: mcp_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: MCP servers and clients composed into LLM agent workflows executed in Python
  install_command: pip install mcp-agent
  routing_model: null
  deployment_targets:
  - local
  built_in_capabilities:
  - mcp_client
  - mcp_server
  - tool_use
  - workflow_orchestration
  starter_cli: null
---

# mcp-agent

## Overview
mcp-agent is a Python framework for building agents around the Model Context Protocol. Applications compose MCP servers that expose tools and resources, attach LLM workflows to them, and run the resulting agent locally or as a service.

It is a framework you program against, distinct from a single hosted MCP server or a general LLM chat SDK.

## When to use
- You are building Python agents whose tools and context come from MCP servers.
- You need a framework that composes MCP clients and servers into LLM workflows in code.

## When to avoid
- Your stack is Java or Go first, where a JVM or Go framework avoids a Python service boundary.
- You only need to call one hosted MCP server, with no agent loop or server composition to build.

## Installation and setup
Install the framework from PyPI into your Python project environment:

```bash
pip install mcp-agent
```

## Configuration and usage
Configure LLM provider keys and your MCP servers, then compose and run the agent workflow your application needs:

```text
mcp-agent  # configure providers and servers per the official docs, then run your application
```

## Limitations and trade-offs
- Python runtime and MCP abstractions must fit your deployment; other-language agents need a different framework.
- Tool and server credentials become part of your agent supply chain and need explicit allowlisting.

## Security and trust
- MCP servers your agent connects to can act with their credentials; allowlist servers, scope their tokens, and review tool calls before writes.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | lastmile-ai/mcp-agent is licensed under Apache-2.0 and provides the mcp- | Official primary source | 2026-12-11 |
| `ev-002` | Official mcp-agent repository and documentation describe a framework for | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check PyPI or repository releases.
