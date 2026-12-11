---
schema_version: "2.0.0"
id: "tech:opentelemetry"
record_revision: 1
kind: "library"
name: "OpenTelemetry"
aliases: ["otel", "open-telemetry", "otlp"]
summary: "CNCF vendor-neutral observability framework providing standard APIs, language SDKs, semantic conventions, and the OTLP wire protocol for traces, metrics, and logs."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "open-standard", "observability", "typescript", "go", "python", "api-first", "extensible"]
maintainer:
  name: "Cloud Native Computing Foundation (CNCF)"
  type: "foundation"
  url: "https://opentelemetry.io"
external_ids:
  context7_id: "/open-telemetry/opentelemetry-specification"
  npm_package: "@opentelemetry/sdk-node"
  purl: "pkg:npm/%40opentelemetry/sdk-node"
  github_repo: "open-telemetry/opentelemetry-specification"
links:
  official_site: "https://opentelemetry.io"
  documentation: "https://opentelemetry.io/docs/"
  repository: "https://github.com/open-telemetry/opentelemetry-specification"
  changelog: "https://github.com/open-telemetry/opentelemetry-specification/releases"
  security_advisories: "https://github.com/open-telemetry/opentelemetry-specification/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open specification, language SDKs, and Collector maintained under the CNCF."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "cloud", "edge", "cross-platform"]
languages: ["TypeScript", "JavaScript", "Go", "Python", "Rust", "Java", "C#", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "CNCF standard for distributed tracing, metrics, and structured logs; SDK versions vary per language ecosystem on the 1.x specification."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.x"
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
    - statement: "You want vendor-neutral distributed tracing, metrics, and log correlation across polyglot microservices without rewriting instrumentation when switching backends."
      evidence_ids: ["ev-002"]
    - statement: "You need W3C Trace Context propagation across HTTP, gRPC, message queues, and LLM evaluation pipelines."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run a single simple script or low-traffic static site where structured JSON stdout logs already answer every operational question."
      evidence_ids: ["ev-002"]
    - statement: "You expect OpenTelemetry itself to provide a storage database, dashboard UI, or alerting portal without pairing a backend."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Decouples application instrumentation from observability vendors via OTLP, while introducing multi-package SDK setup and Collector pipeline tuning."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=18"
    conditions: "Official @opentelemetry/sdk-node and auto-instrumentations trace Express, Fastify, HTTP, and DB drivers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=1.22"
    conditions: "Official go.opentelemetry.io/otel modules instrument context.Context-based Go services with OTLP exporters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=3.9"
    conditions: "Official opentelemetry-sdk and opentelemetry-instrument CLI auto-trace FastAPI, Django, and SQLAlchemy."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:langfuse"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Langfuse ingests OTLP traces and GenAI semantic convention spans directly for LLM observability."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Auto-instrumentation can capture URL query strings, HTTP headers, or SQL literals; scrub PII and auth tokens in SDK span processors or the OpenTelemetry Collector."
evidence:
  - id: "ev-001"
    claim: "OpenTelemetry specification and reference repositories are maintained by CNCF under Apache-2.0 on the 1.x line."
    source_url: "https://github.com/open-telemetry/opentelemetry-specification"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official OpenTelemetry docs define traces, metrics, logs, OTLP protocol, Collector pipelines, and language SDKs."
    source_url: "https://opentelemetry.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for OpenTelemetry lists versioned releases and changes."
    source_url: "https://github.com/open-telemetry/opentelemetry-specification/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for OpenTelemetry describes the product, its features, and intended use."
    source_url: "https://opentelemetry.io"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Signal maturity (especially profiling and newer GenAI semantic conventions) evolves independently across individual language SDK repositories."
spec:
  package_ecosystem: "multi_ecosystem"
  package_name: "@opentelemetry/sdk-node / opentelemetry-sdk / go.opentelemetry.io/otel"
  install_command: "npm install @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node @opentelemetry/exporter-trace-otlp-http"
  module_formats: ["esm", "cjs", "python_wheel", "go_module"]
  runtime_requirements: "Node.js >= 18, Python >= 3.9, Go >= 1.22, or supported JVM/Rust/.NET runtimes"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# OpenTelemetry

## Overview
OpenTelemetry (OTel) is a Cloud Native Computing Foundation specification, protocol (OTLP), collector, and multi-language SDK suite for generating and exporting distributed traces, metrics, and structured logs. OpenTelemetry standardizes telemetry collection and W3C Trace Context propagation while leaving storage, querying, and visualization to whichever backend you choose (Prometheus, Grafana Tempo, Jaeger, ClickHouse, Sentry, Langfuse, or commercial APM vendors).

## When to use
- Multi-service distributed systems requiring end-to-end trace context propagation across HTTP, gRPC, background queues, and databases.
- Organizations avoiding proprietary APM agent lock-in by emitting standard OTLP to an OpenTelemetry Collector that can fan out to multiple backends.
- AI and LLM backends adopting OpenTelemetry GenAI semantic conventions to trace prompts, tool calls, latency, and token usage alongside service spans.

## When to avoid
- Small single-process services where structured JSON logging and basic host health checks already cover debugging needs.
- Teams expecting an all-in-one hosted dashboard; OpenTelemetry generates and routes telemetry but does not include a UI or long-term storage engine.

## Installation and setup
Install the Node.js SDK and OTLP exporter:

```bash
npm install @opentelemetry/sdk-node \
  @opentelemetry/auto-instrumentations-node \
  @opentelemetry/exporter-trace-otlp-http
```

For Python services, install the distribution and zero-code CLI wrapper:

```bash
uv add opentelemetry-distro opentelemetry-exporter-otlp
uv run opentelemetry-bootstrap -a install
```

## Configuration and usage
Initialize tracing before importing application modules in `instrumentation.ts`:

```typescript
import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";

const sdk = new NodeSDK({
  serviceName: process.env.OTEL_SERVICE_NAME ?? "orders-api",
  traceExporter: new OTLPTraceExporter({
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT ?? "http://localhost:4318/v1/traces",
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
process.on("SIGTERM", () => void sdk.shutdown());
```

Standard environment variables control exporter endpoints, resource attributes, and sampling without code changes:

```bash
OTEL_SERVICE_NAME=orders-api \
OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4318 \
OTEL_TRACES_SAMPLER=parentbased_traceidratio \
OTEL_TRACES_SAMPLER_ARG=0.1 \
node --import ./dist/instrumentation.js ./dist/server.js
```

## Limitations and trade-offs
- ESM module loading in Node.js requires `--import` hooks or explicit loader registration before application imports for auto-instrumentation to patch libraries reliably.
- High-cardinality metric labels (such as raw user IDs or full request paths) can explode time-series storage costs if not bounded.
- Semantic conventions for emerging domains (such as GenAI and continuous profiling) iterate faster than core tracing APIs and may require opt-in flags.

## Security and trust
- Disable capturing raw SQL bind values, authorization headers, and request bodies unless explicitly scrubbed in a Collector `transform` or `attributes` processor.
- Authenticate OTLP endpoints with TLS and bearer tokens or mTLS when exporting across untrusted networks.
- Track advisories per language SDK package (`@opentelemetry/*`, `opentelemetry-*`, `go.opentelemetry.io/otel`) via OSV scanning.

## Version notes
- The core OpenTelemetry specification and tracing/metrics APIs follow stable `1.x` compatibility guarantees, while individual language SDKs and contrib instrumentation packages ship on independent release cadences.
- Verify per-language SDK stability matrices (traces, metrics, logs) before adopting experimental exporters in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CNCF `1.x` specification and Apache-2.0 license | GitHub repository | 2026-12-01 |
| `ev-002` | Multi-language SDKs, OTLP, Collector, and signals | opentelemetry.io/docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Individual language SDK patch versions and experimental signal stability (such as profiling and GenAI attributes) vary per repository and should be verified against each SDK changelog.
