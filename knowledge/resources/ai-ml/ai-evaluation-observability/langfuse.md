---
schema_version: "2.0.0"
id: "tech:langfuse"
record_revision: 1
kind: "developer_tool"
name: "Langfuse"
aliases:
  - "Langfuse v3"
  - "langfuse-js"
summary: "Open-source LLM engineering and observability platform for tracing agent runs, versioning prompts, scoring evaluations, and tracking token latency and cost."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags:
  - "open-source"
  - "observability"
  - "self-hosted"
  - "free-tier"
  - "typescript"
  - "python"
  - "api-first"
maintainer:
  name: "Langfuse GmbH"
  type: "company"
  url: "https://langfuse.com"
external_ids:
  github_repo: "langfuse/langfuse"
  pypi_package: "langfuse"
links:
  official_site: "https://langfuse.com"
  documentation: "https://langfuse.com/docs"
  repository: "https://github.com/langfuse/langfuse"
  changelog: "https://github.com/langfuse/langfuse/releases"
  pricing: "https://langfuse.com/pricing"
  security_advisories: "https://github.com/langfuse/langfuse/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "freemium"
  summary: "Core self-hosted platform is MIT licensed; Langfuse Cloud offers a free Hobby tier with paid plans scaling by observation volume and enterprise features."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-004"
    - "ev-005"
  tiers:
    - name: "Hobby"
      price_usd_month: 0
      summary: "Free with 50k units per month included, 30-day data access, 2 users."
    - name: "Core"
      price_usd_month: 29
      summary: "$29 per month with 100k units per month included and 90-day data access."
    - name: "Pro"
      price_usd_month: 199
      summary: "$199 per month with 100k units per month included, 3-year data access and high rate limits."
    - name: "Enterprise"
      price_usd_month: 2499
      summary: "$2499 per month with audit logs, SCIM API, and custom rate limits."
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "browser"
  - "cloud"
languages:
  - "TypeScript"
  - "Python"
  - "HTTP/JSON"
software_status:
  state: "active"
  replaced_by: null
  note: "Langfuse v3 architecture pairs PostgreSQL metadata with ClickHouse analytical trace storage and async worker ingestion."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "major_minor"
  latest_stable: "3.x"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://langfuse.com/self-hosting/upgrade-guides/upgrade-v2-to-v3"
fit:
  use_when:
    - statement: "You need hierarchical traces of multi-step LLM and agent executions, prompt versioning, dataset experiments, and automated LLM-as-a-judge evaluations."
      evidence_ids:
        - "ev-002"
    - statement: "You want an MIT-licensed observability stack that accepts OpenTelemetry GenAI spans and can be self-hosted inside your own VPC."
      evidence_ids:
        - "ev-001"
        - "ev-003"
  avoid_when:
    - statement: "You only need general infrastructure APM, host metrics, and non-LLM distributed tracing (use OpenTelemetry with Grafana/Prometheus)."
      evidence_ids:
        - "ev-002"
    - statement: "You need a zero-dependency single-container local tool without running ClickHouse, Redis/Valkey, S3/MinIO, and PostgreSQL for v3 self-hosting."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "Langfuse v3 scales trace analytics cleanly using ClickHouse and async queues, but increases self-hosting infrastructure complexity compared to v2."
      evidence_ids:
        - "ev-003"
    - statement: "Enterprise RBAC, SSO, and audit logs live in the commercial Enterprise Edition layer beyond the MIT core."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:vercel-ai-sdk"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: ">=4.0"
    conditions: "Ingests spans emitted by Vercel AI SDK experimental_telemetry via OpenTelemetry exporters."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:langgraph"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: ">=0.2"
    conditions: "Captures LangGraph node transitions, tool invocations, and LLM calls through the Langfuse callback handler or OTel."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Exposes a native OTLP/HTTP trace ingestion endpoint compatible with OpenTelemetry GenAI semantic conventions."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:clickhouse"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Self-hosted Langfuse v3 uses ClickHouse as its high-throughput columnar OLAP store for traces, observations, and scores."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:backoff
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "api_keys"
    - "database_credentials"
    - "object_storage_credentials"
  trust_notes: "Prompts and completions often contain customer PII or secrets; configure client-side masking functions before exporting traces and enforce TLS on OTLP ingestion endpoints."
evidence:
  - id: "ev-001"
    claim: "Langfuse core repository is MIT licensed on GitHub with active v3.x releases."
    source_url: "https://github.com/langfuse/langfuse"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official documentation covers LLM tracing, prompt management, evaluation datasets, OpenTelemetry OTLP ingestion, Vercel AI SDK, and LangGraph integrations."
    source_url: "https://langfuse.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Self-hosting architecture docs confirm v3 uses PostgreSQL, ClickHouse, Redis/Valkey, S3-compatible blob storage, and worker containers."
    source_url: "https://langfuse.com/self-hosting/infrastructure/containers"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official Langfuse pricing page documents open-source self-hosting and paid cloud plans and usage limits."
    source_url: "https://langfuse.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Langfuse pricing page lists Hobby free, Core $29, Pro $199, and Enterprise $2499 per month with unit allowances."
    source_url: "https://langfuse.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-006
    claim: "langfuse@5.3.0 (official langfuse-python pyproject.toml at tag v5.3.0) requires httpx>=0.15.4,<1.0."
    source_url: https://github.com/langfuse/langfuse-python/blob/v5.3.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "langfuse@5.3.0 (official langfuse-python pyproject.toml at tag v5.3.0) requires pydantic>=2,<3."
    source_url: https://github.com/langfuse/langfuse-python/blob/v5.3.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "langfuse@5.3.0 (official langfuse-python pyproject.toml at tag v5.3.0) requires backoff>=1.10.0."
    source_url: https://github.com/langfuse/langfuse-python/blob/v5.3.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "langfuse@5.3.0 (official langfuse-python pyproject.toml at tag v5.3.0) requires packaging>=23.2,<27.0."
    source_url: https://github.com/langfuse/langfuse-python/blob/v5.3.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact Langfuse Cloud monthly observation quotas and enterprise licensing terms should be verified on langfuse.com/pricing."
spec:
  interface: "browser"
  install_methods:
    - "docker_compose"
    - "helm"
    - "langfuse_cloud"
    - "npm_sdk"
    - "pip_sdk"
  primary_workflows:
    - "llm_tracing"
    - "prompt_management"
    - "evaluation_scoring"
    - "dataset_experimentation"
    - "cost_latency_analytics"
  config_files:
    - "docker-compose.yml"
    - ".env"
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Langfuse

## Overview
Langfuse is an open-source LLM observability and evaluation platform designed to debug, measure, and iterate on production AI applications and multi-step agents. It captures nested execution traces (prompts, model parameters, tool calls, token counts, latency, and cost), manages versioned prompt templates with client-side caching, and runs offline or online evaluation suites against curated datasets.

## When to use
- Debugging multi-turn agent loops (LangGraph, PydanticAI, Vercel AI SDK) where inspecting nested tool calls, retries, and exact prompt inputs is critical.
- Running repeatable dataset evaluations in CI before promoting new prompts or switching underlying model versions.
- Organizations needing data residency and VPC self-hosting under an MIT-licensed core with OpenTelemetry OTLP interoperability.

## When to avoid
- Pure non-AI microservices observability where standard Prometheus, Grafana, Jaeger, or Sentry already covers metrics and traces.
- Tiny single-developer prototypes where standing up Langfuse v3's multi-service self-hosted stack (Postgres + ClickHouse + Redis/Valkey + MinIO/S3) is excessive (use Langfuse Cloud Hobby tier instead).

## Installation and setup
Self-host locally with the official Docker Compose stack:

```bash
git clone https://github.com/langfuse/langfuse.git
cd langfuse
docker compose up -d
```

Install the Python or TypeScript SDKs:

```bash
pip install langfuse
# or
npm install @langfuse/client @langfuse/otel
```

## Configuration and usage
Instrument Python agent functions with `@observe` and flush spans asynchronously:

```python
import os
from langfuse import observe, get_client

# Requires LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST
langfuse = get_client()


@observe()
def summarize_ticket(ticket_text: str) -> str:
    langfuse.update_current_trace(tags=["support", "prod"])
    # Nested LLM call instrumented via OpenAI wrapper or OTel
    return f"Summary ({len(ticket_text)} chars)"


if __name__ == "__main__":
    summarize_ticket("Customer cannot reset SSO password.")
    langfuse.flush()
```

Export OpenTelemetry spans directly to Langfuse's OTLP endpoint (`/api/public/otel`):

```bash
export OTEL_EXPORTER_OTLP_ENDPOINT="https://cloud.langfuse.com/api/public/otel"
export OTEL_EXPORTER_OTLP_HEADERS="Authorization=Basic $(printf '%s:%s' "$LANGFUSE_PUBLIC_KEY" "$LANGFUSE_SECRET_KEY" | base64 -w0)"
```

## Limitations and trade-offs
- **v3 infrastructure footprint:** Self-hosting v3 requires operating web, worker, PostgreSQL, ClickHouse, Redis/Valkey, and S3-compatible object storage containers together.
- **Data volume management:** Logging full raw prompt/document payloads for RAG pipelines grows ClickHouse and S3 storage rapidly unless retention TTLs and payload sampling/truncation are configured.
- **Enterprise boundary:** Core tracing, prompts, datasets, and evals are MIT licensed; advanced governance (SSO/SCIM, fine-grained RBAC, audit logs) requires a commercial license.

## Security and trust
- Scrub PII, API tokens, and sensitive customer fields using SDK `mask` callbacks before traces leave the application host.
- Rotate `SALT`, `ENCRYPTION_KEY`, `NEXTAUTH_SECRET`, and project API keys in self-hosted deployments; never commit keys to `.env` in Git.
- Track security advisories at `https://github.com/langfuse/langfuse/security/advisories`.

## Version notes
- **v3.x (verified 2026-12-01):** Replaced the v2 PostgreSQL-only trace store with ClickHouse, async worker ingestion, and native OpenTelemetry OTLP ingestion. Upgrading from v2 requires following the official migration guide.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `3.x` release line | Langfuse GitHub | 2026-12-01 |
| `ev-002` | Tracing, prompts, evals, OTLP, SDK integrations | Langfuse official docs | 2026-12-01 |
| `ev-003` | v3 ClickHouse, Postgres, queue, S3 self-hosted stack | Langfuse self-hosting docs | 2026-12-01 |
| `ev-004` | Self-hosting and cloud plans | Langfuse pricing page | 2026-12-11 |

**Unknowns:** Current Langfuse Cloud free-tier observation caps and paid tier overage rates should be checked on `https://langfuse.com/pricing`.
