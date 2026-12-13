---
schema_version: "2.0.0"
id: "tech:langgraph"
record_revision: 1
kind: "framework"
name: "LangGraph"
aliases:
  - "LangGraph.js"
  - "langgraph-python"
summary: "MIT-licensed low-level orchestration framework for building stateful, cyclic, multi-actor AI agents with durable checkpointing and human-in-the-loop interrupts."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags:
  - "open-source"
  - "agent-framework"
  - "workflows"
  - "python"
  - "typescript"
  - "extensible"
maintainer:
  name: "LangChain, Inc."
  type: "company"
  url: "https://www.langchain.com"
external_ids:
  context7_id: "/langchain-ai/langgraph"
  purl: "pkg:pypi/langgraph"
  github_repo: "langchain-ai/langgraph"
  pypi_package: "langgraph"
links:
  official_site: "https://www.langchain.com/langgraph"
  documentation: "https://langchain-ai.github.io/langgraph/"
  repository: "https://github.com/langchain-ai/langgraph"
  changelog: "https://github.com/langchain-ai/langgraph/releases"
  security_advisories: "https://github.com/langchain-ai/langgraph/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed Python and TypeScript libraries free to self-host; commercial LangSmith/LangGraph Platform hosting is billed separately."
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
  note: "v1.x stable major series with explicit StateGraph API, Functional API, checkpointer adapters, and LangGraph.js parity."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.2.22"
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
    - statement: "You are building stateful multi-step or multi-agent workflows with cycles, conditional branching, durable checkpoints, and human-in-the-loop approval pauses."
      evidence_ids:
        - "ev-002"
    - statement: "You want explicit state-machine control over token streaming, memory threads, and time-travel replay from persisted checkpoints."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You only need single-shot structured LLM extraction or lightweight typed Python agent loops where PydanticAI introduces fewer graph abstractions."
      evidence_ids:
        - "ev-002"
    - statement: "You need general non-LLM distributed business workflow orchestration across polyglot services (evaluate Temporal)."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Modeling state schemas, reducers, edges, and interrupt resumption adds boilerplate compared to plain async functions for simple linear chains."
      evidence_ids:
        - "ev-002"
    - statement: "Production durability requires provisioning and migrating an external checkpointer database (such as PostgreSQL) rather than using the default in-memory saver."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:pydantic-ai"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: ">=1.0"
    conditions: "LangGraph focuses on explicit cyclic state graphs and checkpoint replay; PydanticAI focuses on typed Python dependency injection and structured outputs."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=3.10"
    conditions: "Primary LangGraph SDK is distributed on PyPI for sync and asyncio Python runtimes."
    status: "verified"
    evidence_ids:
      - "ev-001"
      - "ev-002"
  - target_id: "tech:langfuse"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=3.0"
    conditions: "Exports full graph node, edge, and LLM call traces to Langfuse via callbacks or OpenTelemetry."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:xxhash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "llm_provider_api_keys"
    - "optional_checkpoint_database"
  trust_notes: "Always configure recursion_limit on graph invocations to stop infinite agent loops, gate destructive tools with interrupt() human approvals, and isolate untrusted code execution inside a sandbox such as E2B."
evidence:
  - id: "ev-001"
    claim: "LangGraph is MIT licensed on GitHub with verified stable release 1.2.22."
    source_url: "https://github.com/langchain-ai/langgraph"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.22"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official LangGraph documentation covers StateGraph, Pregel execution, checkpointers, interrupt() human-in-the-loop flows, and streaming."
    source_url: "https://langchain-ai.github.io/langgraph/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Langfuse officially documents native trace integration with LangGraph execution graphs."
    source_url: "https://langfuse.com/docs/integrations/langchain/example-python-langgraph"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official LangGraph tutorial introduction walks through building a stateful agent workflow with graph nodes."
    source_url: "https://langchain-ai.github.io/langgraph/tutorials/introduction/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "langgraph@1.3.3 (official langchain-ai/langgraph libs/langgraph/pyproject.toml at tag 1.3.3) requires pydantic>=2.7.4."
    source_url: https://github.com/langchain-ai/langgraph/blob/1.3.3/libs/langgraph/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "langgraph@1.3.3 (official langchain-ai/langgraph libs/langgraph/pyproject.toml at tag 1.3.3) requires xxhash>=3.5.0."
    source_url: https://github.com/langchain-ai/langgraph/blob/1.3.3/libs/langgraph/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Managed LangGraph Platform pricing and enterprise deployment licensing are separate from the MIT open-source library and should be verified directly with LangChain."
spec:
  domain: "stateful_agent_graph_orchestration"
  primary_languages:
    - "Python"
    - "TypeScript"
  rendering_or_execution_model: "Stateful cyclic graph execution with durable checkpoints and human-in-the-loop interrupts"
  install_command: "pip install -U langgraph"
  routing_model: "conditional_state_graph_edges"
  deployment_targets:
    - "python_service"
    - "node_service"
    - "docker"
    - "langgraph_platform"
  built_in_capabilities:
    - "checkpoint_persistence"
    - "human_in_the_loop_interrupts"
    - "token_and_state_streaming"
    - "multi_agent_subgraphs"
    - "time_travel_replay"
  starter_cli: "langgraph"
---

# LangGraph

## Overview
LangGraph is an MIT-licensed orchestration framework for building stateful, cyclic AI agents in Python and TypeScript. Rather than hiding control flow behind opaque prompt chains, LangGraph models an agent as a directed graph (`StateGraph`) whose nodes read and update typed shared state, execute in Pregel-style super-steps, persist snapshots to pluggable checkpointers (SQLite, PostgreSQL, Redis/Valkey), and pause cleanly on `interrupt()` for human approval or external input.

## When to use
- Multi-step coding, research, or customer-operations agents that loop between reasoning, tool execution, verification, and self-correction.
- Production agents requiring durable thread state across HTTP requests, human-in-the-loop review gates before sensitive actions, and checkpoint replay for debugging.
- Multi-agent architectures composing isolated subgraphs with explicit handoff and state-reducer contracts.

## When to avoid
- Straightforward single-turn structured extraction or simple typed tool loops where PydanticAI or direct SDK calls produce cleaner code with less ceremony.
- Non-AI microservice sagas or multi-month enterprise workflow schedules where Temporal's deterministic replay and polyglot worker fleet are stronger fits.

## Installation and setup
```bash
# Core graph runtime (does not force full LangChain chains)
pip install -U langgraph langgraph-checkpoint-postgres

# TypeScript / Node.js equivalent
npm install @langchain/langgraph
```

## Configuration and usage
Define typed state with reducers, conditional routing, and an explicit human-in-the-loop interrupt:

```python
from typing import Annotated, Literal, TypedDict
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt


class ReviewState(TypedDict):
    draft: str
    approved: bool
    revisions: int


def generate_draft(state: ReviewState) -> dict:
    rev = state["revisions"] + 1
    return {"draft": f"Release note draft v{rev}", "revisions": rev}


def human_gate(state: ReviewState) -> dict:
    decision = interrupt({"draft": state["draft"], "action": "approve_or_reject"})
    return {"approved": bool(decision.get("approved", False))}


def route_after_gate(state: ReviewState) -> Literal["generate_draft", "__end__"]:
    if state["approved"] or state["revisions"] >= 3:
        return END
    return "generate_draft"


builder = StateGraph(ReviewState)
builder.add_node("generate_draft", generate_draft)
builder.add_node("human_gate", human_gate)
builder.add_edge(START, "generate_draft")
builder.add_edge("generate_draft", "human_gate")
builder.add_conditional_edges("human_gate", route_after_gate)

graph = builder.compile(checkpointer=InMemorySaver())

config = {"configurable": {"thread_id": "release-42"}, "recursion_limit": 10}
paused = graph.invoke({"draft": "", "approved": False, "revisions": 0}, config=config)
resumed = graph.invoke(Command(resume={"approved": True}), config=config)
```

Replace `InMemorySaver()` with `PostgresSaver` in production so paused threads survive process restarts.

## Limitations and trade-offs
- **Boilerplate for simple tasks:** Defining `TypedDict`/Pydantic state channels, reducer functions, and explicit graph edges is heavier than writing an ordinary `async def` loop for basic two-step tasks.
- **Checkpoint serialization:** Everything stored in graph state must serialize cleanly through the checkpointer (msgpack/JSON); non-serializable clients or DB pools belong in runtime context rather than state.
- **State schema evolution:** Modifying state keys while old checkpointed threads are still mid-flight requires backwards-compatible defaults.

## Security and trust
- Always set `recursion_limit` on `invoke`/`astream` calls to prevent runaway LLM loops from exhausting token budgets.
- Place high-impact actions (database writes, external emails, financial transfers) behind `interrupt()` gates and re-validate caller authorization on `Command(resume=...)`.
- Run any agent-generated code inside isolated sandboxes (such as E2B) rather than the LangGraph worker process.
- Track advisories at `https://github.com/langchain-ai/langgraph/security/advisories`.

## Version notes
- **v1.2.22 (verified 2026-12-01):** Part of the stable v1.x release series supporting both `StateGraph` and the decorator-based Functional API (`@entrypoint`, `@task`) with backward-compatible checkpointer contracts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `1.2.22` release | LangGraph GitHub | 2026-12-01 |
| `ev-002` | StateGraph, checkpointers, interrupts, streaming | LangGraph official docs | 2026-12-01 |
| `ev-003` | Langfuse LangGraph trace integration | Langfuse docs | 2026-12-01 |
| `ev-004` | Stateful agent workflow tutorial | LangGraph tutorial | 2026-12-11 |

**Unknowns:** Commercial LangGraph Platform hosted pricing and enterprise licensing terms are separate from the MIT library and should be verified directly with LangChain.
