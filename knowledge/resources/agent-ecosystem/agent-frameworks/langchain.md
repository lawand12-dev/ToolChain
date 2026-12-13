---
schema_version: "2.0.0"
id: "tech:langchain"
record_revision: 2
kind: "framework"
name: "LangChain"
aliases:
  - "langchain"
  - "LangChain OSS"
summary: "Most widely deployed open-source agent framework: composable models, tools, middleware, and create_agent over LangGraph's runtime."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags:
  - "open-source"
  - "python"
  - "typescript"
  - "agent-framework"
  - "llm-sdk"
  - "rag"
maintainer:
  name: "LangChain, Inc."
  type: "company"
  url: "https://www.langchain.com"
external_ids:
  github_repo: "langchain-ai/langchain"
  pypi_package: "langchain"
  purl: "pkg:pypi/langchain"
  context7_id: "/langchain-ai/langchain"
links:
  official_site: "https://www.langchain.com"
  documentation: "https://docs.langchain.com"
  repository: "https://github.com/langchain-ai/langchain"
  changelog: "https://docs.langchain.com/oss/python/releases/changelog"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source packages; LangSmith observability and hosted deployment are separate paid LangChain offerings."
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
  - "TypeScript"
software_status:
  state: "active"
  replaced_by: null
  note: "1.x line current (create_agent, in-tree langchain.mcp); LangGraph provides the stateful runtime beneath agents."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.6.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://docs.langchain.com/oss/python/releases/changelog"
fit:
  use_when:
    - statement: "You need provider-agnostic models, tools, and middleware with the largest integration ecosystem."
      evidence_ids:
        - "ev-002"
    - statement: "You want create_agent built-ins (provider strategies, tool search) instead of hand-rolled loops."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need minimal dependencies and full control of the agent loop (use a raw provider SDK)."
      evidence_ids:
        - "ev-002"
    - statement: "Your workload is durable graph execution first; start from LangGraph directly."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "Breadth brings abstraction churn between majors (0.x to 1.x); pin minor versions in production."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:langgraph"
    relation: "integrates_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "LangChain agents run on LangGraph's stateful graph runtime with checkpointing."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:llama-index"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "LlamaIndex leads data/RAG workflows; LangChain leads general agent/tool composition."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:pydantic-ai"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PydanticAI offers a smaller typed Python agent surface without LangChain abstractions."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:langgraph
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:fastmcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "mixed"
  osv_ecosystem: "PyPI"
  openssf_scorecard: 5.9
  permissions_required:
    - "llm_provider_api_keys"
    - "tool_execution"
  trust_notes: "Tools execute with app permissions: allowlist tools, validate arguments with schemas, and sandbox code execution."
evidence:
  - id: "ev-001"
    claim: "PyPI langchain package latest is 1.6.0 under the MIT license."
    source_url: "https://pypi.org/project/langchain/"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official changelog documents langchain 1.x: create_agent, decision middleware, and in-tree langchain.mcp namespace."
    source_url: "https://docs.langchain.com/oss/python/releases/changelog"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "GitHub repository langchain-ai/langchain is the official monorepo for LangChain Python and JS packages."
    source_url: "https://github.com/langchain-ai/langchain"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "LangChain docs site is the official documentation hub for OSS Python packages and agents."
    source_url: "https://docs.langchain.com"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:langgraph for tech:langchain: PyPI requires_dist of langchain@1.6.0: langgraph<1.4.0,>=1.3.2 (source: https://pypi.org/pypi/langchain/json).'
    source_url: https://pypi.org/pypi/langchain/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:langchain: PyPI requires_dist of langchain@1.6.0: pydantic>=2.7.4 (source: https://pypi.org/pypi/langchain/json).'
    source_url: https://pypi.org/pypi/langchain/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:fastmcp for tech:langchain: PyPI requires_dist of langchain@1.6.0: fastmcp>=4.0.11; extra == "mcp" (source: https://pypi.org/pypi/langchain/json).'
    source_url: https://pypi.org/pypi/langchain/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Integration packages version independently; pin partner packages (e.g. langchain-openai) alongside langchain core."
spec:
  domain: "agent_orchestration"
  primary_languages:
    - "Python"
    - "TypeScript"
  rendering_or_execution_model: "Composable model/tool/middleware components; create_agent compiles agents onto the LangGraph stateful runtime"
  install_command: "pip install \"langchain==1.6.0\""
  routing_model: null
  deployment_targets:
    - "local_processes"
    - "cloud"
    - "containers"
  built_in_capabilities:
    - "tool_calling"
    - "structured_outputs"
    - "rag_components"
    - "mcp_support"
    - "middleware"
  starter_cli: null
---

# LangChain

## Overview
LangChain is the most widely deployed open-source framework for building LLM applications: provider-agnostic chat models, tools, prompts, retrievers, and middleware composed into agents. The 1.x line centers on `create_agent` (with provider strategies, tool search, and structured `response_format`) running on LangGraph's stateful runtime, plus in-tree MCP support (`langchain.mcp`, replacing the old adapters package). Companion packages (Deep Agents, LangSmith) cover long-running workflows and observability.

## When to use
- Prototyping to production agents across many model providers and hundreds of integrations.
- Teams that want built-in tool calling, streaming events, and middleware rather than hand-rolled loops.

## When to avoid
- Minimal-footprint agents where a provider SDK plus your own loop is clearer.
- Durable graph-first systems: model those in LangGraph directly and use LangChain components inside nodes.

## Installation and setup
```bash
pip install "langchain==1.6.0"
pip install "langchain-openai==1.6.0"
```

Install only the partner packages for providers you use; versions move independently within the 1.x train.

## Configuration and usage
```python
from langchain.agents import create_agent


def search_release_notes(query: str) -> str:
    """Look up LangChain release notes for a query."""
    return f"No notes found for: {query}"


agent = create_agent(model="openai:gpt-5", tools=[search_release_notes])
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Summarize the 1.6.0 release notes."}]}
)
print(result["messages"][-1].content)
```

Connect MCP servers with the `mcp` extra (`pip install "langchain[mcp]"`) to expose their tools to `create_agent`.

## Limitations and trade-offs
- Abstraction surface is large and churns between majors; pin langchain and partner packages together.
- Many integrations are community-maintained; check maintenance status per partner package.
- Debugging deep middleware stacks can obscure which layer mutated a message.

## Security and trust
- Allowlist tools and validate arguments; tool execution inherits your process permissions.
- Guardrails/middleware should enforce schemas before any tool runs.

## Version notes
- `1.6.0` is the latest verified stable release (verified 2026-12-11 via PyPI; docs changelog tracks the 1.x train).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI 1.6.0, MIT | PyPI project page | 2026-12-11 |
| `ev-002` | create_agent and langchain.mcp in 1.x | LangChain changelog | 2026-12-11 |
| `ev-003` | Official monorepo | GitHub langchain-ai/langchain | 2026-12-11 |
| `ev-004` | Official documentation hub | docs.langchain.com | 2026-12-11 |

**Unknowns:** Integration packages version independently; pin partner packages (e.g. langchain-openai) alongside langchain core.
