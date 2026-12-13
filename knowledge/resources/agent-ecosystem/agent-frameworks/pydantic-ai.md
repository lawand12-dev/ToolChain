---
schema_version: "2.0.0"
id: "tech:pydantic-ai"
record_revision: 1
kind: "framework"
name: "PydanticAI"
aliases:
  - "pydantic-ai"
  - "Pydantic AI"
summary: "MIT-licensed Python agent framework from the Pydantic team bringing strict type safety, validated structured outputs, dependency injection, and OpenTelemetry tracing."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags:
  - "open-source"
  - "agent-framework"
  - "python"
  - "typed"
  - "llm-sdk"
  - "observability"
  - "mcp-client"
maintainer:
  name: "Pydantic Services Inc."
  type: "company"
  url: "https://pydantic.dev"
external_ids:
  purl: "pkg:pypi/pydantic-ai"
  github_repo: "pydantic/pydantic-ai"
  pypi_package: "pydantic-ai"
  context7_id: "/pydantic/pydantic-ai"
links:
  official_site: "https://ai.pydantic.dev"
  documentation: https://pydantic.dev/pydantic-ai
  repository: "https://github.com/pydantic/pydantic-ai"
  changelog: "https://github.com/pydantic/pydantic-ai/releases"
  security_advisories: "https://github.com/pydantic/pydantic-ai/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed Python library free for commercial and open-source use; optional Pydantic Logfire cloud observability is billed separately."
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
  note: "v2.66.0 is the verified stable release with broad model provider adapters, MCP client toolsets, and OpenTelemetry GenAI instrumentation."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.66.0"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are building production Python AI agents with FastAPI, Pydantic v2, and mypy/pyright and want strict compile-time typing across dependencies, tools, and outputs."
      evidence_ids:
        - "ev-002"
    - statement: "You want model-agnostic structured output validation with automatic retry feedback, easy unit testing via TestModel, and native OpenTelemetry instrumentation."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your application stack is TypeScript/Node.js (evaluate Vercel AI SDK or LangGraph.js)."
      evidence_ids:
        - "ev-002"
    - statement: "You require out-of-the-box visual graph studio tooling or distributed cross-process durable workflow queues without adding a workflow engine like Temporal."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Python-only scope keeps the API idiomatic and strongly typed, but teams sharing agent code with browser or Node.js services cannot reuse it directly."
      evidence_ids:
        - "ev-002"
    - statement: "Frequent minor releases in the v2.x line ship rapid provider and MCP updates, so production services should pin versions and test upgrades."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:langgraph"
    relation: "alternative_to"
    source_version_range: ">=1.0"
    target_version_range: ">=1.0"
    conditions: "PydanticAI favors idiomatic typed Python agents with DI; LangGraph favors explicit cyclic StateGraphs with built-in checkpointing."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=3.10"
    conditions: "Built for modern typed asyncio Python with Pydantic v2 models."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=0.110"
    conditions: "Shares Pydantic v2 models, asyncio lifecycle, and dependency injection idioms with FastAPI services."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Emits standard OpenTelemetry GenAI spans compatible with Logfire, Langfuse, and any OTLP collector."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "llm_provider_api_keys"
    - "outbound_https"
  trust_notes: "Enforce UsageLimits (request_limit, total_tokens_limit) on every agent.run() call, pass scoped tenant credentials via RunContext deps rather than globals, and vet connected MCP servers."
evidence:
  - id: "ev-001"
    claim: "PydanticAI is MIT licensed on GitHub with verified stable release 2.66.0."
    source_url: "https://github.com/pydantic/pydantic-ai"
    source_tier: "tier1_official_primary"
    version_scope: "2.66.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official PydanticAI documentation confirms generic Agent typing, Pydantic v2 structured output validation, dependency injection, TestModel, MCP support, and OpenTelemetry tracing."
    source_url: "https://ai.pydantic.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Pydantic AI agent documentation explains Agent objects, model requests, and tool registration."
    source_url: "https://ai.pydantic.dev/agent"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Pydantic AI usage documentation explains retrieving token usage reported by agent runs."
    source_url: "https://ai.pydantic.dev/usage"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Official pydantic.dev Pydantic AI page (https://pydantic.dev/pydantic-ai) is the documentation page for the type-safe Pydantic AI Python framework."
    source_url: https://pydantic.dev/pydantic-ai
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact minor API additions across the rapid v2.x release cadence should be checked against the changelog before bumping minor versions."
spec:
  domain: "typed_python_agent_framework"
  primary_languages:
    - "Python"
  rendering_or_execution_model: "Async typed agent loop with Pydantic output validation, dependency injection, and OpenTelemetry instrumentation"
  install_command: "pip install pydantic-ai"
  routing_model: "tool_and_handoff_dispatch"
  deployment_targets:
    - "python_service"
    - "fastapi_asgi"
    - "docker"
    - "serverless"
  built_in_capabilities:
    - "pydantic_structured_outputs"
    - "typed_dependency_injection"
    - "streaming_validation"
    - "otel_tracing"
    - "mcp_client_toolsets"
  starter_cli: null
---

# PydanticAI

## Overview
PydanticAI is an MIT-licensed Python agent framework built by the Pydantic team to bring FastAPI-style ergonomics and static type safety to generative AI systems. An `Agent[DepsType, OutputType]` binds a model-agnostic provider interface, typed runtime dependency injection (`RunContext`), schema-validated tool functions, and Pydantic v2 structured outputs that automatically feed validation errors back to the model for bounded self-correction.

## When to use
- Python backends (especially FastAPI services) where mypy/pyright static checking and Pydantic v2 data contracts are already core standards.
- Teams wanting deterministic unit tests (`TestModel`, `FunctionModel`, `agent.override()`) that exercise tools, prompts, and output validators in CI without spending live LLM tokens.
- Applications connecting to external MCP servers and exporting standard OpenTelemetry GenAI traces to Langfuse, Logfire, or Jaeger.

## When to avoid
- JavaScript or TypeScript monorepos where Vercel AI SDK or LangGraph.js avoids running a separate Python service.
- Teams wanting a low-code visual graph designer or built-in durable thread checkpoint database out of the box without pairing an external orchestrator like Temporal.

## Installation and setup
Install the slim package with only the model providers you need to minimize dependency bloat:

```bash
pip install "pydantic-ai-slim[openai,anthropic,mcp]"
# Or install the full bundle with all supported provider extras
pip install pydantic-ai
```

## Configuration and usage
Define typed dependencies, a Pydantic output schema, a tool, and strict usage caps:

```python
from dataclasses import dataclass
from pydantic import BaseModel, Field
from pydantic_ai import Agent, RunContext, UsageLimits


@dataclass
class SupportDeps:
    tenant_id: str
    db_dsn: str


class TriageResult(BaseModel):
    severity: str = Field(pattern="^(low|medium|high|critical)$")
    summary: str
    requires_escalation: bool


triage_agent = Agent(
    "openai:gpt-4.1-mini",
    deps_type=SupportDeps,
    output_type=TriageResult,
    instructions="Classify incoming support tickets accurately using available account data.",
)


@triage_agent.tool
async def get_plan_tier(ctx: RunContext[SupportDeps]) -> str:
    """Return the active billing plan tier for the current tenant."""
    return f"enterprise:{ctx.deps.tenant_id}"


async def triage_ticket(text: str, deps: SupportDeps) -> TriageResult:
    result = await triage_agent.run(
        text,
        deps=deps,
        usage_limits=UsageLimits(request_limit=5, total_tokens_limit=8000),
    )
    return result.output
```

Enable standard OpenTelemetry tracing across all agent runs:

```python
Agent.instrument_all()
```

## Limitations and trade-offs
- **Python-only ecosystem:** Unlike LangGraph (Python + TypeScript), PydanticAI targets Python exclusively.
- **Persistence is bring-your-own:** Message histories (`result.all_messages_json()`) serialize cleanly to JSON, leaving storage, thread locking, and multi-day durable replay to your database or workflow engine.
- **Validation retries consume tokens:** Complex Pydantic output schemas with tight validators can trigger extra model retries if instructions or field descriptions are ambiguous.

## Security and trust
- Always supply `UsageLimits(request_limit=..., total_tokens_limit=...)` on untrusted user requests to prevent prompt-induced retry loops.
- Scope tenant permissions strictly through `deps` injected into `RunContext` rather than module-level globals or model-supplied tenant IDs.
- Audit third-party MCP servers before attaching them as agent toolsets, and sanitize sensitive prompts before emitting OpenTelemetry span payloads.
- Track advisories at `https://github.com/pydantic/pydantic-ai/security/advisories`.

## Version notes
- **v2.66.0 (verified 2026-12-01):** Current stable v2.x release series supporting broad commercial and OpenAI-compatible providers, MCP toolsets, durable execution integrations (such as Temporal), and OpenTelemetry GenAI semantic conventions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `2.66.0` release | PydanticAI GitHub | 2026-12-01 |
| `ev-002` | Typed Agent API, Pydantic v2 validation, DI, OTel, MCP | PydanticAI official docs | 2026-12-01 |
| `ev-003` | Agent objects and tool registration | Pydantic AI agent docs | 2026-12-11 |
| `ev-004` | Token usage from agent runs | Pydantic AI usage docs | 2026-12-11 |

**Unknowns:** Breaking or additive changes between individual v2.x minor releases should be checked in the GitHub changelog prior to upgrading.
