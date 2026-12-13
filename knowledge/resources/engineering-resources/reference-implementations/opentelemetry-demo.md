---
schema_version: 2.0.0
id: resource:opentelemetry-demo
record_revision: 2
kind: engineering_resource
name: OpenTelemetry Astronomy Shop Demo
aliases:
  - OpenTelemetry Demo
  - OTel Demo
summary: Official CNCF polyglot microservices reference implementation demonstrating end-to-end OpenTelemetry traces, metrics, logs, baggage, and collector pipelines across 15+ languages.
primary_category: engineering-resources
subcategory: reference-implementations
tags:
  - open-source
  - reference
  - observability
  - containers
  - kubernetes
  - metrics
maintainer:
  name: OpenTelemetry / CNCF
  type: foundation
  url: https://opentelemetry.io/docs/demo/
external_ids:
  context7_id: /open-telemetry/opentelemetry-demo
  github_repo: open-telemetry/opentelemetry-demo
links:
  official_site: https://opentelemetry.io/docs/demo/
  documentation: https://opentelemetry.io/docs/demo/architecture/
  repository: https://github.com/open-telemetry/opentelemetry-demo
  changelog: https://github.com/open-telemetry/opentelemetry-demo/releases
  pricing: null
  security_advisories: https://github.com/open-telemetry/opentelemetry-demo/security
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: 100% free and open-source CNCF reference repository under Apache-2.0.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
languages:
  - Go
  - TypeScript
  - Python
  - Rust
  - Java
  - C#
  - C++
software_status:
  state: active
  replaced_by: null
  note: Canonical multi-service observability blueprint maintained directly by the OpenTelemetry community (v3.1.0).
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.1.0
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2022-10-24"
    - major: '2'
      status: unknown
      released_at: "2025-02-19"
    - major: '3'
      status: current
      released_at: "2026-07-24"
fit:
  use_when:
    - statement: You want a working, vendor-neutral reference architecture showing idiomatic OpenTelemetry Collector pipelines, trace propagation, Prometheus metrics, and Grafana dashboards.
      evidence_ids:
        - ev-001
    - statement: You need realistic synthetic traffic and chaos feature flags to evaluate observability backends (Grafana, Jaeger, Prometheus, Sentry) before production rollout.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You are looking for a minimal single-app starter template to fork for a new product (this is a learning and benchmarking reference system, not a boilerplate).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Running the full 20+ container Docker Compose stack locally requires at least 6-8 GB of available Docker RAM.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:opentelemetry
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Official reference implementation demonstrating OpenTelemetry SDKs and Collector.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:prometheus
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Ships pre-configured Prometheus scrape and OTLP metric ingestion pipelines.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:docker
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The OpenTelemetry demo stack is launched locally with Docker Compose services.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: 8.3
  permissions_required:
    - docker_daemon
  trust_notes: Intended strictly for local development, staging benchmarks, and education; do not expose the demo's default unauthenticated flagd/Grafana UIs to the public internet.
evidence:
  - id: ev-001
    claim: OpenTelemetry Demo 3.1.0 is an Apache-2.0 polyglot microservices reference implementation showing traces, metrics, logs, and Collector configuration.
    source_url: https://github.com/open-telemetry/opentelemetry-demo/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official documentation for OpenTelemetry Astronomy Shop Demo describes setup, features, and usage workflows.
    source_url: https://opentelemetry.io/docs/demo/architecture/
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for OpenTelemetry Astronomy Shop Demo describes the product, its features, and intended use.
    source_url: https://opentelemetry.io/docs/demo/
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for OpenTelemetry Astronomy Shop Demo contains source code, README, and project documentation.
    source_url: https://github.com/open-telemetry/opentelemetry-demo
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to resource:opentelemetry-demo: versions.tracked_majors (source: https://github.com/open-telemetry/opentelemetry-demo/releases).'
    source_url: https://github.com/open-telemetry/opentelemetry-demo/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Individual microservice SDK versions inside the polyglot demo update asynchronously across sub-releases.
spec:
  resource_subtype: reference_app
  format: Docker Compose & Kubernetes Helm reference architecture
  intended_audience: SREs, platform engineers, backend architects
  standard_body: OpenTelemetry / CNCF
---

# OpenTelemetry Astronomy Shop Demo

## Overview
The OpenTelemetry Astronomy Shop Demo is the official CNCF polyglot microservices reference application. It wires over a dozen services written in Go, TypeScript, Python, Rust, Java, C#, and C++ into an OpenTelemetry Collector pipeline feeding Prometheus, Jaeger, and Grafana so engineers can study real-world distributed tracing and instrumentation patterns.

## When to use
- Copying vetted OpenTelemetry Collector YAML pipelines, W3C traceparent propagation patterns, and semantic convention attributes into your own services.
- Benchmarking APM/observability vendors or testing alert rules using built-in chaos feature flags (memory leaks, latency spikes, payment failures).

## When to avoid
- Forking directly as a startup SaaS boilerplate; the architecture intentionally maximizes language diversity for observability demonstration rather than operational simplicity.

## Installation and setup
```bash
git clone https://github.com/open-telemetry/opentelemetry-demo.git
cd opentelemetry-demo
docker compose up --force-recreate --remove-orphans --detach
```

## Configuration and usage
Inspect `src/otel-collector/otelcol-config.yml` for canonical receiver/processor/exporter pipelines and `helm/` for Kubernetes deployment manifests.

## Limitations and trade-offs
- Full local stack consumes 6+ GB RAM and multiple CPU cores due to running load generators, Kafka, OpenSearch, Prometheus, and 15+ microservices concurrently.

## Security and trust
- Run strictly on localhost or isolated lab clusters; default demo credentials and unauthenticated admin dashboards are designed for learning, not public exposure.

## Version notes
- `3.1.0` (verified 2026-12-01 via GitHub Releases on `open-telemetry/opentelemetry-demo`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 CNCF OpenTelemetry reference implementation (`3.1.0`) | GitHub Releases / OTel docs | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Individual microservice SDK versions inside the polyglot demo update asynchronously across sub-releases.
