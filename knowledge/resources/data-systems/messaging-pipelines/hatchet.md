---
schema_version: "2.0.0"
id: "tech:hatchet"
record_revision: 2
kind: "cloud_service"
name: "Hatchet"
aliases: ["Hatchet Cloud"]
summary: "Durable task orchestration platform and MIT-licensed engine for background tasks, workflows, AI agents, retries, scheduling, and replayable execution history."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source", "self-hosted", "managed-saas", "free-tier", "workflows", "messaging", "y-combinator"]
maintainer:
  name: "Hatchet Technologies Inc."
  type: "company"
  url: "https://hatchet.run"
external_ids:
  github_repo: "hatchet-dev/hatchet"
links:
  official_site: "https://hatchet.run"
  documentation: "https://docs.hatchet.run/v1/quickstart"
  repository: "https://github.com/hatchet-dev/hatchet"
  changelog: "https://github.com/hatchet-dev/hatchet/releases"
  pricing: "https://hatchet.run/pricing"
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Pay-as-you-go cloud starts free with 1M runs/events monthly included, then per-run/event usage plus seats; fully MIT self-hosting is free."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Pay-as-you-go"
      price_usd_month: 0
      summary: "$0 to start: 1M task runs and 1M events free monthly, then $30 per million runs and $5 per million events; 50 users included, then $10/user."
    - name: "Custom"
      price_usd_month: null
      summary: "Custom pricing for 100M+ runs/month: volume discounts, dedicated capacity, multi-region, SSO/RBAC/audit logs/HIPAA, self-hosted or BYOC."
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT orchestration engine plus managed Hatchet Cloud; workers run on your infrastructure while the engine is hosted or self-hosted."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.123.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-02-26"
fit:
  use_when:
    - statement: "Background tasks, AI-agent runs, ingestion pipelines, or webhook workflows need durable execution, retries, scheduling, rate limits, and replay."
      evidence_ids: ["ev-001"]
    - statement: "You want TypeScript/Python/Go task functions composed into workflows/DAGs, routed to workers you run on containers, serverless, or sandboxes."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need high-throughput pub/sub streaming rather than durable task/workflow orchestration with history and replay."
      evidence_ids: ["ev-001"]
    - statement: "Your workflow semantics specifically require Temporal-style deterministic replay and you cannot map them to Hatchet tasks/DAGs."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Simple function tasks and flat per-run pricing, traded against count-based billing for runs/events even when tasks fail (retries are not billed)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:temporal"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both orchestrate durable long-running work; Hatchet uses SDK task functions/DAGs with a Postgres-backed engine, Temporal uses deterministic workflow replay."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hatchet Lite self-hosting stores task and workflow state in PostgreSQL."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:celery"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hatchet and Celery both run background tasks; Hatchet adds a Postgres-backed durable workflow engine and UI."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["hatchet_api_key", "worker_network_connection", "outbound_https"]
  trust_notes: "Workers execute your code and connect to the engine: scope tenant/API keys, protect payloads/logs as production data, and treat replayed runs as re-execution."
evidence:
  - id: "ev-001"
    claim: "Official Hatchet site describes durable orchestration for AI agents and distributed apps: SDK tasks, retries, cron/schedules, events/webhooks, DAGs, durable sleep/streams, routing, and monitoring."
    source_url: "https://hatchet.run"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Pay-as-you-go starting at $0 with 1M runs/events free monthly, then $30 per million runs, $5 per million events, and $10/user past 50 included."
    source_url: "https://hatchet.run/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Hatchet in Winter 2024 (W24) as an orchestration platform for AI agents, background tasks, and mission-critical workflows."
    source_url: "https://www.ycombinator.com/companies/hatchet-run"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "The hatchet-dev/hatchet GitHub LICENSE is MIT, the site states the engine is fully MIT-licensed and self-hostable, and releases latest resolves to v0.123.4."
    source_url: "https://raw.githubusercontent.com/hatchet-dev/hatchet/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "0.123.4"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official hatchet-dev/hatchet releases publish the 0.x release history used for tracked majors."
    source_url: https://github.com/hatchet-dev/hatchet/releases
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hatchet self-hosting documentation describes a PostgreSQL-backed Hatchet Lite deployment."
    source_url: https://docs.hatchet.run/self-hosting/hatchet-lite
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Hatchet documentation compares Hatchet with Celery and Temporal for durable task orchestration."
    source_url: https://docs.hatchet.run/home
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Exact SDK package names/versions per language, migration semantics from Temporal/Celery, and Custom-plan region/SLA terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["TypeScript SDK", "Python SDK", "Go SDK", "REST/API triggers", "webhooks/events", "CLI"]
  auth_methods: ["api_key", "sso/saml (Custom)"]
  regions_summary: "AWS Oregon, N. Virginia, Ireland, and Sydney data planes are live; Custom can add regions or dedicated capacity."
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: "Latency guarantees/SLAs on Custom only"
  free_tier_limits: "1M task runs and 1M events monthly included on Pay-as-you-go with a card on file; no-card tier is daily-capped."
  data_portability: "MIT engine is self-hostable on Kubernetes/Docker/etc.; run history retention is plan-bound in Hatchet Cloud."
---

# Hatchet

## Overview
Hatchet is a durable task orchestration platform: you define tasks and workflows as functions in TypeScript, Python, or Go SDKs, and Hatchet's engine durably stores history and state transitions, handles retries, scheduling, events, and routing, and dispatches work to workers running on your own infrastructure (containers, serverless, or sandboxes). The engine is MIT-licensed and can be self-hosted or used as Hatchet Cloud.

## When to use
- AI agents, background jobs, data-ingestion pipelines, and webhook/event workflows need durable execution with retries, timeouts, and replayable history.
- You need cron/scheduled runs, event triggers, durable waits/sleep, DAGs, priorities, rate limits, and fair concurrency out of the box.
- You want centralized monitoring, logging, OpenTelemetry/Prometheus export, alerting, and manual replay from one UI/API.

## When to avoid
- Raw high-throughput pub/sub streaming, where a broker/streaming system fits better than task orchestration.
- Workflow logic that depends on Temporal-style deterministic replay semantics rather than Hatchet's task/DAG model.

## Installation and setup
Run the engine locally for OSS development, or start Hatchet Cloud free; workers then connect from your own infrastructure:

```bash
hatchet server start
# Cloud quickstart: https://docs.hatchet.run/v1/quickstart
```

## Configuration and usage
Write tasks as SDK functions, compose them into workflows/DAGs with steps and dependencies, trigger them from APIs/schedules/events/webhooks, run workers anywhere containers run, and monitor/replay from the dashboard:

```ts
// Idiomatic SDK task/workflow shape (see official quickstart for current package and API):
// export const dag = hatchet.workflow({ name: "simple" });
// workers poll/connect to the engine and execute tasks with retries, rate limits, and timeouts.
```

## Limitations and trade-offs
- Billing is per run/event (failed runs count; retries do not): the first 1M of each monthly are free, then $30/M runs and $5/M events, plus seats past 50 included.
- Cloud retention (7 days on Pay-as-you-go) and limits on workers, slots, backlog, storage, and webhooks scale by plan; Custom raises them.
- Durability is backed by Hatchet's persistence/Postgres engine, so self-hosting means operating that engine plus your workers.

## Security and trust
- Scope tenant/API keys and worker credentials; Hatchet workers execute your code, so treat worker hosts and payload secrets as production trust boundaries.
- Run history, logs, and traces are searchable operational data — set retention and export/redaction deliberately; replay re-executes work.
- Hatchet lists SOC 2 Type II on every plan with SSO/RBAC/audit logs/HIPAA on Custom; verify data-plane region before sending regulated payloads.

## Version notes
- `latest_stable: 0.123.4` is the latest GitHub release of `hatchet-dev/hatchet` observed 2026-12-12; Hatchet Cloud rolls separately from the OSS engine.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Durable tasks/workflows, retries, cron/events, DAGs, monitoring | hatchet.run | 2026-12-12 |
| `ev-002` | $0 start, 1M runs/events free, then $30/M runs, $5/M events, $10/user over 50 | hatchet.run/pricing | 2026-12-12 |
| `ev-003` | YC Winter 2024 company page | ycombinator.com/companies/hatchet-run | 2026-12-12 |
| `ev-004` | MIT LICENSE; latest release v0.123.4 | GitHub hatchet-dev/hatchet | 2026-12-12 |

**Unknowns:** Per-language SDK package names, Temporal/Celery migration semantics, and Custom SLA/region terms were not pinned here; check official docs/pricing.
